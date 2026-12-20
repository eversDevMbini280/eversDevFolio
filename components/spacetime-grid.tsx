"use client"

import { useEffect, useRef } from "react"

/**
 * Tissu d'espace-temps vu de dessus : une grille qui ondule comme de l'eau (houle).
 * - la hauteur de la vague éclaircit / assombrit les lignes (crête = clair, creux = sombre) ;
 * - les nœuds glissent latéralement (vagues de type Gerstner) ;
 * - la grille n'est visible que sous les taches colorées (éléments [data-glow] du parent).
 */
const WAVES = [
  // direction (rad), longueur d'onde (px), amplitude, vitesse
  { a: 0.35, l: 340, amp: 1.0, s: 0.00095 },
  { a: 1.9, l: 230, amp: 0.7, s: 0.0012 },
  { a: 3.4, l: 520, amp: 0.8, s: 0.0007 },
  { a: 5.0, l: 170, amp: 0.4, s: 0.0015 },
]
const LEVELS = 9

export function SpacetimeGrid() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const host = canvas?.parentElement
    const ctx = canvas?.getContext("2d")
    if (!canvas || !host || !ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let dpr = 1
    let raf = 0
    let visible = true
    let last = 0
    // appareils modestes (vieux iPhone, 2 cœurs) : 15 images/s pour rester fluide
    const minFrame = (navigator.hardwareConcurrency ?? 4) <= 2 ? 66 : 33
    const mask = document.createElement("canvas")
    const mctx = mask.getContext("2d")!

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      mask.width = canvas.width
      mask.height = canvas.height
    }

    const draw = (t: number) => {
      const dark = document.documentElement.classList.contains("dark")
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalCompositeOperation = "source-over"
      ctx.clearRect(0, 0, w, h)

      const step = 22
      const cols = Math.ceil(w / step) + 3
      const rows = Math.ceil(h / step) + 3
      const n = cols * rows
      const px = new Float32Array(n)
      const py = new Float32Array(n)
      const ph = new Float32Array(n) // hauteur normalisée 0..1

      let maxAmp = 0
      for (const wv of WAVES) maxAmp += wv.amp
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const x = (i - 1) * step
          const y = (j - 1) * step
          let hh = 0
          let dx = 0
          let dy = 0
          for (const wv of WAVES) {
            const k = (2 * Math.PI) / wv.l
            const ux = Math.cos(wv.a)
            const uy = Math.sin(wv.a)
            const phase = k * (x * ux + y * uy) - t * wv.s * 0.55
            hh += wv.amp * Math.sin(phase)
            // glissement horizontal : les nœuds se rapprochent sur les crêtes
            const g = wv.amp * Math.cos(phase) * 9
            dx += g * ux
            dy += g * uy
          }
          const idx = j * cols + i
          px[idx] = x + dx
          py[idx] = y + dy
          ph[idx] = (hh / maxAmp + 1) / 2
        }
      }

      // segments regroupés par niveau de luminosité (peu de tracés, rendu rapide)
      const paths: Path2D[] = Array.from({ length: LEVELS }, () => new Path2D())
      const seg = (a: number, b: number) => {
        const lv = Math.min(LEVELS - 1, Math.max(0, Math.floor(((ph[a] + ph[b]) / 2) * LEVELS)))
        paths[lv].moveTo(px[a], py[a])
        paths[lv].lineTo(px[b], py[b])
      }
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
        const idx = j * cols + i
        if (i < cols - 1) seg(idx, idx + 1)
        if (j < rows - 1) seg(idx, idx + cols)
      }
      ctx.lineWidth = 1.15
      const rgb = dark ? "232,236,255" : "30,30,70"
      for (let lv = 0; lv < LEVELS; lv++) {
        const f = (lv + 0.5) / LEVELS
        const alpha = (dark ? 0.05 : 0.04) + Math.pow(f, 1.6) * (dark ? 0.72 : 0.5)
        ctx.strokeStyle = `rgba(${rgb},${alpha.toFixed(3)})`
        ctx.stroke(paths[lv])
      }

      // on ne garde la grille que sous les taches colorées (masque cumulé des taches)
      const base = canvas.getBoundingClientRect()
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      mctx.globalCompositeOperation = "source-over"
      mctx.clearRect(0, 0, w, h)
      host.querySelectorAll<HTMLElement>("[data-glow]").forEach((el) => {
        const r = el.getBoundingClientRect()
        const cx = r.left - base.left + r.width / 2
        const cy = r.top - base.top + r.height / 2
        const rx = r.width * 0.68
        const ry = r.height * 0.68
        mctx.save()
        mctx.translate(cx, cy)
        mctx.scale(1, ry / rx)
        const g = mctx.createRadialGradient(0, 0, 0, 0, 0, rx)
        g.addColorStop(0, "rgba(0,0,0,1)")
        g.addColorStop(0.45, "rgba(0,0,0,0.95)")
        g.addColorStop(1, "rgba(0,0,0,0)")
        mctx.fillStyle = g
        mctx.beginPath()
        mctx.arc(0, 0, rx, 0, Math.PI * 2)
        mctx.fill()
        mctx.restore()
      })
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.globalCompositeOperation = "destination-in"
      ctx.drawImage(mask, 0, 0)
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - last < minFrame) return
      last = now
      draw(now)
    }

    resize()
    draw(3000)
    const ro = new ResizeObserver(() => {
      resize()
      draw(3000)
    })
    ro.observe(host)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(host)
    if (!reduce) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [])

  return <canvas ref={ref} aria-hidden className="absolute inset-0 h-full w-full" />
}
