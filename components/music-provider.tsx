"use client"

/**
 * Lecteur de musique global.
 * Il vit dans le layout (app/layout.tsx), qui reste en place quand on change de page :
 * la musique et la bulle flottante continuent donc sur les pages de projets.
 * La page d'accueil n'affiche que l'interface (components/music-player.tsx) et pilote ce lecteur.
 */

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react"
import { usePathname, useRouter } from "next/navigation"
import { Pause, Play } from "lucide-react"
import { coverUrl, tracks } from "@/lib/tracks"

/* ------------------------------------------------------------------ */
/* API YouTube (chargée une seule fois)                                */
/* ------------------------------------------------------------------ */

type YTPlayer = {
  playVideo: () => void
  pauseVideo: () => void
  seekTo: (s: number, allowSeekAhead: boolean) => void
  getCurrentTime: () => number
  getDuration: () => number
  loadVideoById: (o: { videoId: string; startSeconds?: number }) => void
  cueVideoById: (o: { videoId: string; startSeconds?: number }) => void
  destroy: () => void
}

declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer }
    onYouTubeIframeAPIReady?: () => void
  }
}

let apiPromise: Promise<void> | null = null
function loadYouTubeApi() {
  if (apiPromise) return apiPromise
  apiPromise = new Promise((resolve) => {
    if (window.YT?.Player) return resolve()
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      previous?.()
      resolve()
    }
    const s = document.createElement("script")
    s.src = "https://www.youtube.com/iframe_api"
    s.async = true
    document.head.appendChild(s)
  })
  return apiPromise
}

/* ------------------------------------------------------------------ */
/* Éléments partagés                                                   */
/* ------------------------------------------------------------------ */

export const GLASS = "border border-white/20 bg-card/40 shadow-soft backdrop-blur-xl dark:border-white/10"
export const N = tracks.length
export type RepeatMode = "off" | "all" | "one"

/** Pochette : vraie pochette d'album si trouvée, sinon miniature YouTube (HD, puis standard sans bandes noires). */
export function Cover({ videoId, src, alt, className = "" }: { videoId: string; src?: string | null; alt: string; className?: string }) {
  const [step, setStep] = useState<0 | 1 | 2>(src ? 0 : 1)
  const url = step === 0 && src ? src : coverUrl(videoId, step === 1)
  const fallback = () => setStep((s) => (s < 2 ? ((s + 1) as 1 | 2) : s))
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={url}
      alt={alt}
      draggable={false}
      loading="lazy"
      onError={fallback}
      onLoad={(e) => {
        // YouTube renvoie une image grise de 120 px quand la version HD n'existe pas.
        if (step === 1 && e.currentTarget.naturalWidth <= 120) fallback()
      }}
      className={`h-full w-full select-none object-cover text-[0px] ${step === 2 ? "scale-[1.34]" : ""} ${className}`}
    />
  )
}

/* ------------------------------------------------------------------ */
/* Contexte                                                            */
/* ------------------------------------------------------------------ */

type MusicContext = {
  covers: (string | null)[]
  index: number
  started: boolean
  playing: boolean
  elapsed: number
  duration: number
  repeat: RepeatMode
  switching: boolean
  select: (i: number) => void
  togglePlay: () => void
  prev: () => void
  cycleRepeat: () => void
  seekFraction: (f: number) => void
  seekBy: (seconds: number) => void
  requestLoad: () => void
  setHomeInView: (v: boolean) => void
}

const Ctx = createContext<MusicContext | null>(null)

export function useMusic() {
  const c = useContext(Ctx)
  if (!c) throw new Error("useMusic doit être utilisé dans <MusicProvider>")
  return c
}

const startOf = (i: number) => tracks[i].debut

export function MusicProvider({ covers, children }: { covers: (string | null)[]; children: ReactNode }) {
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false) // vrai après le tout premier Play
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [repeat, setRepeat] = useState<RepeatMode>("off")
  const [switching, setSwitching] = useState(false)
  const [loadPlayer, setLoadPlayer] = useState(false)
  const [homeInView, setHomeInView] = useState(false)

  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const readyRef = useRef(false)
  const pendingPlayRef = useRef(false)
  const indexRef = useRef(0)
  const startedRef = useRef(false)
  const repeatRef = useRef<RepeatMode>("off")
  const endingRef = useRef(0)

  indexRef.current = index
  repeatRef.current = repeat

  const pathname = usePathname()
  const router = useRouter()

  /** Change de morceau : animation du disque, puis lecture auto si la musique a déjà été lancée. */
  const select = useCallback((i: number) => {
    const next = ((i % N) + N) % N
    setIndex(next)
    indexRef.current = next
    setElapsed(0)
    setDuration(0)
    setSwitching(true)
    window.setTimeout(() => setSwitching(false), 450)
    const p = playerRef.current
    if (!p || !readyRef.current) return
    if (startedRef.current) p.loadVideoById({ videoId: tracks[next].videoId, startSeconds: startOf(next) })
    else p.cueVideoById({ videoId: tracks[next].videoId, startSeconds: startOf(next) })
  }, [])

  /** Fin du morceau : applique le mode de répétition. */
  const handleEnd = useCallback(() => {
    const now = Date.now()
    if (now - endingRef.current < 1000) return
    endingRef.current = now
    const p = playerRef.current
    const i = indexRef.current
    if (!p) return
    if (repeatRef.current === "one") {
      p.seekTo(startOf(i), true)
      p.playVideo()
      setElapsed(0)
    } else if (i < N - 1 || repeatRef.current === "all") {
      select(i + 1)
    } else {
      p.pauseVideo()
      p.seekTo(startOf(i), true)
      setPlaying(false)
      setElapsed(0)
    }
  }, [select])

  /* Création du lecteur YouTube (vidéo préparée, jamais lancée sans clic). */
  useEffect(() => {
    if (!loadPlayer || !hostRef.current) return
    let cancelled = false
    loadYouTubeApi().then(() => {
      if (cancelled || !hostRef.current || !window.YT || playerRef.current) return
      const i = indexRef.current
      playerRef.current = new window.YT.Player(hostRef.current, {
        width: 200,
        height: 200,
        videoId: tracks[i].videoId,
        playerVars: { start: startOf(i), playsinline: 1, rel: 0, controls: 1 },
        events: {
          onReady: () => {
            readyRef.current = true
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false
              playerRef.current?.playVideo()
            }
          },
          onStateChange: (e: { data: number }) => {
            if (e.data === 1) {
              setPlaying(true)
              if (!startedRef.current) {
                startedRef.current = true
                setStarted(true)
              }
            } else if (e.data === 2) setPlaying(false)
            else if (e.data === 0) handleEnd()
          },
        },
      })
    })
    return () => {
      cancelled = true
    }
  }, [loadPlayer, handleEnd])

  /* Avancement de la barre. */
  useEffect(() => {
    if (!playing) return
    const id = window.setInterval(() => {
      const p = playerRef.current
      if (!p) return
      const start = startOf(indexRef.current)
      const total = Math.max(p.getDuration() - start, 0)
      if (total) setDuration(total)
      setElapsed(Math.min(Math.max(p.getCurrentTime() - start, 0), total || Infinity))
    }, 250)
    return () => window.clearInterval(id)
  }, [playing])

  const togglePlay = useCallback(() => {
    const p = playerRef.current
    if (!startedRef.current) {
      startedRef.current = true
      setStarted(true)
    }
    if (!p || !readyRef.current) {
      pendingPlayRef.current = true
      setLoadPlayer(true)
      return
    }
    if (playing) p.pauseVideo()
    else p.playVideo()
  }, [playing])

  const prev = useCallback(() => {
    if (startedRef.current && elapsed > 3) {
      playerRef.current?.seekTo(startOf(indexRef.current), true)
      setElapsed(0)
    } else select(indexRef.current - 1)
  }, [elapsed, select])

  const cycleRepeat = useCallback(() => setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off")), [])

  const seekFraction = useCallback(
    (f: number) => {
      const p = playerRef.current
      if (!startedRef.current || !p || !duration) return
      const v = Math.min(Math.max(f, 0), 1) * duration
      p.seekTo(startOf(indexRef.current) + v, true)
      setElapsed(v)
    },
    [duration],
  )

  const seekBy = useCallback(
    (s: number) => {
      const p = playerRef.current
      if (!startedRef.current || !p || !duration) return
      const v = Math.min(Math.max(elapsed + s, 0), duration)
      p.seekTo(startOf(indexRef.current) + v, true)
      setElapsed(v)
    },
    [duration, elapsed],
  )

  const requestLoad = useCallback(() => setLoadPlayer(true), [])

  const track = tracks[index]
  const showBubble = started && !(pathname === "/" && homeInView)

  const goToPlayer = () => {
    const el = document.getElementById("lecteur-musique")
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" })
    else router.push("/#lecteur-musique")
  }

  return (
    <Ctx.Provider
      value={{
        covers,
        index,
        started,
        playing,
        elapsed,
        duration,
        repeat,
        switching,
        select,
        togglePlay,
        prev,
        cycleRepeat,
        seekFraction,
        seekBy,
        requestLoad,
        setHomeInView,
      }}
    >
      {/* Fond plein, sous tout le site, qui recouvre le lecteur YouTube */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-40 bg-background" />
      <div className="fixed bottom-0 left-0 -z-50 h-[200px] w-[200px] overflow-hidden">
        <div ref={hostRef} className="h-full w-full" />
      </div>

      {children}

      {/* Bulle flottante : visible dès que la musique a démarré, sauf quand le lecteur de l'accueil est à l'écran */}
      <div
        className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-2 transition-all duration-300 ${GLASS} ${
          showBubble ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <button type="button" onClick={goToPlayer} className="flex items-center gap-2.5 text-left" aria-label="Revenir au lecteur">
          <span className="vinyl-spin block h-9 w-9 overflow-hidden rounded-full" style={{ animationPlayState: playing ? "running" : "paused" }}>
            <Cover key={track.videoId} videoId={track.videoId} src={covers[index]} alt="" />
          </span>
          <span className="max-w-[9rem] truncate text-sm">{track.titre}</span>
        </button>
        <button
          type="button"
          aria-label={playing ? "Pause" : "Lecture"}
          onClick={togglePlay}
          className="rounded-full bg-foreground p-2 text-background dark:text-black"
        >
          {playing ? <Pause className="h-4 w-4 fill-current" /> : <Play className="h-4 w-4 fill-current" />}
        </button>
      </div>
    </Ctx.Provider>
  )
}
