"use client"

import { useEffect, useRef } from "react"

/** Tissu d'espace-temps vu de dessus : une grille qui ondule, dessinée en canvas léger. */
export function SpacetimeGrid({ seed = 0, className = "" }: { seed?: number; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    let last = 0

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.max(1, Math.round(w * dpr))
      canvas.height = Math.max(1, Math.round(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const draw = (t: number) => {
      const dark = document.documentElement.classList.contains("dark")
      ctx.clearRect(0, 0, w, h)
      const step = 20
      const cols = Math.ceil(w / step) + 2
      const rows = Math.ceil(h / step) + 2
      const amp = step * 1.15
      const s = seed * 3.1
      const pt = (i: number, j: number): [number, number] => {
        const x = (i - 1) * step
        const y = (j - 1) * step
        const dx =
          amp * Math.sin(y * 0.021 + t * 0.00055 + s) +
          amp * 0.55 * Math.sin((x + y) * 0.013 - t * 0.0004 + s * 1.7)
        const dy =
          amp * Math.sin(x * 0.019 - t * 0.00048 + s * 0.6) +
          amp * 0.55 * Math.sin((x - y) * 0.015 + t * 0.00042 + s)
        return [x + dx, y + dy]
      }
      ctx.lineWidth = 1.1
      ctx.strokeStyle = dark ? "rgba(235,238,255,0.5)" : "rgba(30,30,60,0.36)"
      ctx.beginPath()
      for (let j = 0; j < rows; j++) {
        for (let i = 0; i < cols; i++) {
          const [x, y] = pt(i, j)
          i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
      }
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const [x, y] = pt(i, j)
          j === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
        }
      }
      ctx.stroke()
    }

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || now - last < 33) return
      last = now
      draw(now)
    }

    resize()
    draw(2000)
    const ro = new ResizeObserver(() => {
      resize()
      draw(2000)
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    if (!reduce) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [seed])

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={`absolute inset-[6%] h-[88%] w-[88%] ${className}`}
      style={{
        WebkitMaskImage: "radial-gradient(closest-side, #000 45%, transparent 100%)",
        maskImage: "radial-gradient(closest-side, #000 45%, transparent 100%)",
      }}
    />
  )
}
