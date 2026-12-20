"use client"

import { useEffect, useState } from "react"

/** Texte tapé lettre par lettre ; le curseur clignote ensuite en attente. */
export function Typewriter({ text, startDelay = 600, speed = 85 }: { text: string; startDelay?: number; speed?: number }) {
  const [n, setN] = useState(0)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length)
      return
    }
    let i = 0
    let iv: ReturnType<typeof setInterval>
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1
        setN(i)
        if (i >= text.length) clearInterval(iv)
      }, speed)
    }, startDelay)
    return () => {
      clearTimeout(t)
      clearInterval(iv)
    }
  }, [text, startDelay, speed])

  const done = n >= text.length
  return (
    <span aria-label={text}>
      <span aria-hidden>{text.slice(0, n)}</span>
      <span aria-hidden className={`type-caret ${done ? "is-blinking" : ""}`} />
      {/* réserve la hauteur pour éviter tout saut de mise en page */}
      <span className="sr-only">{text}</span>
    </span>
  )
}
