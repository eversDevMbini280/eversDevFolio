"use client"

import { useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, Pause, Play, Repeat, Repeat1, SkipBack, SkipForward } from "lucide-react"
import { tracks } from "@/lib/tracks"
import { Cover, GLASS, N, useMusic } from "@/components/music-provider"

/* Interface du lecteur (page d'accueil). La lecture elle-même est gérée par MusicProvider, dans le layout. */

const GRADIENT = "linear-gradient(90deg, #22c55e 0%, #a3e635 25%, #f59e0b 50%, #f76b1e 75%, #ef4444 100%)"

const fmt = (s: number) => {
  const v = Math.max(0, Math.floor(s))
  return `${Math.floor(v / 60)}:${String(v % 60).padStart(2, "0")}`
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

export function MusicPlayer() {
  const { covers, index, started, playing, elapsed, duration, repeat, switching, select, togglePlay, prev, cycleRepeat, seekFraction, seekBy, requestLoad, setHomeInView } =
    useMusic()

  const sectionRef = useRef<HTMLDivElement>(null)
  const pointerX = useRef<number | null>(null)
  const swipedRef = useRef(false)

  /* Prépare le lecteur YouTube quand la section approche ; indique si elle est à l'écran (pour la bulle). */
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const near = new IntersectionObserver(([e]) => e.isIntersecting && requestLoad(), { rootMargin: "600px" })
    const vis = new IntersectionObserver(([e]) => setHomeInView(e.isIntersecting), { threshold: 0.15 })
    near.observe(el)
    vis.observe(el)
    return () => {
      near.disconnect()
      vis.disconnect()
      setHomeInView(false)
    }
  }, [requestLoad, setHomeInView])

  /** Distance circulaire la plus courte entre une carte et la carte active. */
  const offsetOf = (i: number) => {
    let o = i - index
    if (o > N / 2) o -= N
    if (o < -N / 2) o += N
    return o
  }

  const progress = duration ? Math.min((elapsed / duration) * 100, 100) : 0
  const repeatLabel = { off: "Répétition désactivée", all: "Tout répéter", one: "Répéter ce morceau" }[repeat]

  return (
    <div ref={sectionRef} id="lecteur-musique" className="mx-auto mt-10 max-w-3xl scroll-mt-24">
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
          onClick={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            seekFraction((e.clientX - r.left) / r.width)
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") seekBy(5)
            if (e.key === "ArrowLeft") seekBy(-5)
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
      </div>
    </div>
  )
}
