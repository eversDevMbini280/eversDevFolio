"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward } from "lucide-react"
import { coverUrl, tracks } from "@/lib/tracks"

/* ------------------------------------------------------------------ */
/* API YouTube (chargée une seule fois, à l'approche de la section)   */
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
/* Petits éléments visuels                                             */
/* ------------------------------------------------------------------ */

const GRADIENT = "linear-gradient(90deg, #22c55e 0%, #a3e635 25%, #f59e0b 50%, #f76b1e 75%, #ef4444 100%)"
const GLASS = "border border-white/20 bg-card/40 shadow-soft backdrop-blur-xl dark:border-white/10"
const N = tracks.length

type RepeatMode = "off" | "all" | "one"

const fmt = (s: number) => {
  const v = Math.max(0, Math.floor(s))
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`
}

/** Pochette : vraie pochette d'album si trouvée, sinon miniature YouTube (HD, puis standard sans bandes noires). */
function Cover({ videoId, src, alt, className = "" }: { videoId: string; src?: string | null; alt: string; className?: string }) {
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

/** Disque vinyle : sillons, reflet et étiquette centrale avec la pochette. */
function Vinyl({ videoId, src, out, spinning }: { videoId: string; src?: string | null; out: boolean; spinning: boolean }) {
  return (
    <div
      aria-hidden
      className="absolute inset-y-[4%] left-[3%] aspect-square transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{ transform: out ? "translateX(46%)" : "translateX(0)" }}
    >
      <div
        className="vinyl-spin relative h-full w-full rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
        style={{
          animationPlayState: spinning ? "running" : "paused",
          background:
            "repeating-radial-gradient(circle, #111 0 2px, #1c1c1c 2px 4px), radial-gradient(circle, #222, #000)",
        }}
      >
        <div
          className="absolute inset-0 rounded-full"
          style={{ background: "conic-gradient(from 30deg, transparent 0 20%, rgba(255,255,255,0.12) 25%, transparent 32% 70%, rgba(255,255,255,0.08) 75%, transparent 82%)" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[36%] w-[36%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-white/80">
          <Cover videoId={videoId} src={src} alt="" />
          <span className="absolute left-1/2 top-1/2 h-[14%] w-[14%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neutral-900" />
        </div>
      </div>
    </div>
  )
}

/** Ondes sonores animées de part et d'autre des boutons. */
function Waves({ playing, mirror = false }: { playing: boolean; mirror?: boolean }) {
  const bars = [0.35, 0.7, 0.5, 1, 0.6, 0.85, 0.4]
  return (
    <div aria-hidden className={`flex h-8 items-center gap-[3px] ${mirror ? "flex-row-reverse" : ""}`}>
      {bars.map((h, i) => (
        <span
          key={i}
          className="wave-bar w-[3px] rounded-full bg-foreground/60"
          style={{
            height: `${h * 100}%`,
            animationDelay: `${i * 110}ms`,
            animationPlayState: playing ? "running" : "paused",
            transform: playing ? undefined : "scaleY(0.25)",
          }}
        />
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Lecteur                                                             */
/* ------------------------------------------------------------------ */

export function MusicPlayer({ covers = [] }: { covers?: (string | null)[] }) {
  const [index, setIndex] = useState(0)
  const [started, setStarted] = useState(false) // vrai après le tout premier Play
  const [playing, setPlaying] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [duration, setDuration] = useState(0)
  const [repeat, setRepeat] = useState<RepeatMode>("off")
  const [switching, setSwitching] = useState(false)
  const [loadPlayer, setLoadPlayer] = useState(false)
  const [inView, setInView] = useState(true)

  const sectionRef = useRef<HTMLDivElement>(null)
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YTPlayer | null>(null)
  const readyRef = useRef(false)
  const pendingPlayRef = useRef(false)
  const indexRef = useRef(0)
  const startedRef = useRef(false)
  const repeatRef = useRef<RepeatMode>("off")
  const endingRef = useRef(0)
  const pointerX = useRef<number | null>(null)
  const swipedRef = useRef(false)

  indexRef.current = index
  repeatRef.current = repeat

  const startOf = (i: number) => tracks[i].debut

  /* Charge le lecteur YouTube quand la section approche de l'écran ; suit sa visibilité. */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setLoadPlayer(true), { rootMargin: "600px" })
    const vis = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    near.observe(el)
    vis.observe(el)
    return () => {
      near.disconnect()
      vis.disconnect()
    }
  }, [])

  const playTrack = useCallback((i: number) => {
    playerRef.current?.loadVideoById({ videoId: tracks[i].videoId, startSeconds: startOf(i) })
  }, [])

  /** Change de morceau : animation du disque, puis lecture auto si la musique a déjà été lancée. */
  const select = useCallback(
    (i: number) => {
      const next = ((i % N) + N) % N
      setIndex(next)
      indexRef.current = next
      setElapsed(0)
      setDuration(0)
      setSwitching(true)
      window.setTimeout(() => setSwitching(false), 450)
      const p = playerRef.current
      if (!p || !readyRef.current) return
      if (startedRef.current) playTrack(next)
      else p.cueVideoById({ videoId: tracks[next].videoId, startSeconds: startOf(next) })
    },
    [playTrack],
  )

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
      if (cancelled || !hostRef.current || !window.YT) return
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
      playerRef.current?.destroy()
      playerRef.current = null
      readyRef.current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadPlayer])

  /* Avancement de la barre (morceau complet ; la fin est signalée par YouTube). */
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

  const togglePlay = () => {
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
  }

  const prev = () => {
    if (started && elapsed > 3) {
      playerRef.current?.seekTo(startOf(index), true)
      setElapsed(0)
    } else select(index - 1)
  }

  const cycleRepeat = () => setRepeat((r) => (r === "off" ? "all" : r === "all" ? "one" : "off"))

  const seekTo = (clientX: number, rect: DOMRect) => {
    if (!startedRef.current || !playerRef.current) return
    const f = Math.min(Math.max((clientX - rect.left) / rect.width, 0), 1)
    if (!duration) return
    playerRef.current.seekTo(startOf(index) + f * duration, true)
    setElapsed(f * duration)
  }

  /** Distance circulaire la plus courte entre une carte et la carte active. */
  const offsetOf = (i: number) => {
    let o = i - index
    if (o > N / 2) o -= N
    if (o < -N / 2) o += N
    return o
  }

  const track = tracks[index]
  const progress = duration ? Math.min((elapsed / duration) * 100, 100) : 0
  const repeatLabel = { off: "Répétition désactivée", all: "Tout répéter", one: "Répéter ce morceau" }[repeat]

  return (
    <div ref={sectionRef} className="mx-auto mt-10 max-w-3xl">
      {/* Carrousel de pochettes */}
      <div
        role="region"
        aria-roledescription="carrousel"
        aria-label="Playlist"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") select(index - 1)
          if (e.key === "ArrowRight") select(index + 1)
        }}
        onPointerDown={(e) => {
          pointerX.current = e.clientX
          swipedRef.current = false
        }}
        onPointerUp={(e) => {
          if (pointerX.current === null) return
          const dx = e.clientX - pointerX.current
          pointerX.current = null
          if (Math.abs(dx) > 40) {
            swipedRef.current = true
            select(index + (dx < 0 ? 1 : -1))
          }
        }}
        className="relative mx-auto flex h-[300px] touch-pan-y items-center justify-center outline-none [perspective:1200px] sm:h-[340px]"
      >
        {tracks.map((t, i) => {
          const o = offsetOf(i)
          const a = Math.abs(o)
          const active = o === 0
          return (
            <button
              key={t.videoId}
              type="button"
              onClick={() => {
                if (swipedRef.current) return
                if (active) togglePlay()
                else select(i)
              }}
              aria-label={active ? `${playing ? "Pause" : "Lire"} ${t.titre}` : `Choisir ${t.titre}`}
              aria-current={active}
              className={`absolute w-44 rounded-2xl p-2.5 text-left transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-56 ${GLASS}`}
              style={{
                transform: `translateX(${o * 62}%) scale(${1 - a * 0.16}) rotateY(${o * -16}deg)`,
                zIndex: 10 - a,
                opacity: a > 2 ? 0 : a === 2 ? 0.45 : a === 1 ? 0.8 : 1,
                pointerEvents: a > 2 ? "none" : "auto",
                filter: active ? "none" : "saturate(0.7)",
              }}
            >
              <div className="relative aspect-square">
                {active && <Vinyl videoId={t.videoId} src={covers[i]} out={started && !switching} spinning={playing && !switching} />}
                <div className="relative h-full w-full overflow-hidden rounded-xl bg-neutral-800 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
                  <Cover videoId={t.videoId} src={covers[i]} alt={`Pochette de ${t.titre}`} />
                </div>
              </div>
              <div className="mt-2.5 px-1 text-center">
                <p className="truncate text-sm font-medium sm:text-base">{t.titre}</p>
                <p className="truncate text-xs text-muted-foreground sm:text-sm">{t.artiste}</p>
              </div>
            </button>
          )
        })}

        <button
          type="button"
          aria-label="Morceau précédent"
          onClick={() => select(index - 1)}
          className={`absolute left-0 z-20 rounded-full p-2 ${GLASS}`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Morceau suivant"
          onClick={() => select(index + 1)}
          className={`absolute right-0 z-20 rounded-full p-2 ${GLASS}`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Barre de progression : la ligne en dégradé vert → rouge */}
      <div className="mx-auto mt-6 max-w-xl">
        <div
          role="slider"
          aria-label="Position dans le morceau"
          aria-valuemin={0}
          aria-valuemax={Math.round(duration)}
          aria-valuenow={Math.round(elapsed)}
          tabIndex={0}
          onClick={(e) => seekTo(e.clientX, e.currentTarget.getBoundingClientRect())}
          onKeyDown={(e) => {
            const p = playerRef.current
            if (!p || !started) return
            const d = e.key === "ArrowRight" ? 5 : e.key === "ArrowLeft" ? -5 : 0
            if (!d) return
            if (!duration) return
            const v = Math.min(Math.max(elapsed + d, 0), duration)
            p.seekTo(startOf(index) + v, true)
            setElapsed(v)
          }}
          className="group relative h-4 cursor-pointer outline-none"
        >
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full opacity-25" style={{ backgroundImage: GRADIENT }} />
          <div
            className="absolute left-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full"
            style={{ width: `${progress}%` }}
          >
            <div className="h-full" style={{ backgroundImage: GRADIENT, width: `${(100 / Math.max(progress, 0.01)) * 100}%` }} />
          </div>
          <span
            className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow transition-transform group-hover:scale-125"
            style={{ left: `${progress}%` }}
          />
        </div>
        <div className="tabular mt-1 flex justify-between text-xs text-muted-foreground">
          <span>{fmt(elapsed)}</span>
          <span>{duration ? fmt(duration) : "--:--"}</span>
        </div>

        <p
          className="mx-auto mt-2 w-fit bg-clip-text text-center text-base font-medium tracking-wide text-transparent sm:text-lg"
          style={{ backgroundImage: GRADIENT, WebkitBackgroundClip: "text" }}
        >
          MUPUNU InformatiX
        </p>

        {/* Boutons de contrôle */}
        <div className="mt-3 flex items-center justify-center gap-3 sm:gap-5">
          <Waves playing={playing} />
          <span className="w-8" aria-hidden />
          <button type="button" aria-label="Précédent" onClick={prev} className="rounded-full p-2 transition hover:bg-foreground/10">
            <SkipBack className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={playing ? "Pause" : "Lecture"}
            onClick={togglePlay}
            className="rounded-full bg-foreground p-3.5 text-background dark:text-black transition-transform hover:scale-105"
          >
            {playing ? <Pause className="h-5 w-5 fill-current" /> : <Play className="h-5 w-5 translate-x-[1px] fill-current" />}
          </button>
          <button
            type="button"
            aria-label="Suivant"
            onClick={() => select(index + 1)}
            className="rounded-full p-2 transition hover:bg-foreground/10"
          >
            <SkipForward className="h-5 w-5" />
          </button>
          <button
            type="button"
            aria-label={repeatLabel}
            title={repeatLabel}
            aria-pressed={repeat !== "off"}
            onClick={cycleRepeat}
            className={`relative w-8 rounded-full p-1.5 transition hover:bg-foreground/10 ${repeat === "off" ? "text-muted-foreground" : "text-[#22c55e]"}`}
          >
            {repeat === "one" ? <Repeat1 className="h-5 w-5" /> : <Repeat className="h-5 w-5" />}
            {repeat !== "off" && <span className="absolute -bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current" />}
          </button>
          <Waves playing={playing} mirror />
        </div>

        <p className="mt-2 text-center text-xs text-muted-foreground">Lecture via YouTube</p>

        {/* Lecteur YouTube : visible, comme l'exigent les règles de YouTube */}
        <div className="relative h-0">
          <div className={`absolute left-1/2 top-0 -z-20 h-[200px] w-[200px] -translate-x-1/2 overflow-hidden rounded-2xl ${GLASS}`}>
            <div ref={hostRef} className="h-full w-full" />
          </div>
        </div>
      </div>

      {/* Mini lecteur flottant quand on fait défiler la page */}
      <div
        className={`relative -z-20 fixed bottom-4 right-4 z-50 flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-2 transition-all duration-300 ${GLASS} ${
          started && !inView ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "center" })}
          className="flex items-center gap-2.5 text-left"
          aria-label="Revenir au lecteur"
        >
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
    </div>
  )
}
