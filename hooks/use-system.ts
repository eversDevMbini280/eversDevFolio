"use client"

import { useEffect, useState } from "react"
import type { ProjectDownload } from "@/lib/projects"

type System = ProjectDownload["system"]

/** Système du visiteur, ou null sur un téléphone ou un système inconnu. */
function detect(): System | null {
  const agent = navigator.userAgent
  if (/android|iphone|ipad|mobile/i.test(agent)) return null
  if (/windows/i.test(agent)) return "Windows"
  // Un iPad récent se présente comme un Mac : seul l'écran tactile le trahit.
  if (/macintosh|mac os/i.test(agent)) return navigator.maxTouchPoints > 1 ? null : "Mac"
  return /linux/i.test(agent) ? "Ubuntu" : null
}

/** `intel` : vrai si le navigateur dit que le Mac a une puce Intel (Chrome et Edge le disent, pas Safari). */
export function useSystem() {
  const [found, setFound] = useState<{ system: System | null; intel: boolean }>({ system: null, intel: false })
  useEffect(() => {
    const system = detect()
    setFound({ system, intel: false })
    if (system !== "Mac") return
    const hints = (navigator as any).userAgentData?.getHighEntropyValues?.(["architecture"])
    hints
      ?.then((h: { architecture?: string }) => h.architecture === "x86" && setFound({ system, intel: true }))
      .catch(() => {})
  }, [])
  return found
}
