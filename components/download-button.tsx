"use client"

import { useEffect, useState } from "react"
import { Download } from "lucide-react"
import { projectGradient, type Project } from "@/lib/projects"

/** Système du visiteur, ou null quand on ne peut pas y installer un logiciel de bureau (téléphone, inconnu). */
function detectSystem(): string | null {
  const agent = navigator.userAgent
  if (/android|iphone|ipad|mobile/i.test(agent)) return null
  if (/windows/i.test(agent)) return "Windows"
  // Un iPad récent se présente comme un Mac : seul l'écran tactile le trahit.
  if (/macintosh|mac os/i.test(agent)) return navigator.maxTouchPoints > 1 ? null : "Mac"
  return /linux/i.test(agent) ? "Ubuntu" : null
}

/** Propose le fichier du système du visiteur, ou annonce qu'il arrive. */
export function DownloadButton({ project }: { project: Project }) {
  const downloads = project.downloads ?? []
  const [system, setSystem] = useState<string | null>(null)
  useEffect(() => setSystem(detectSystem()), [])

  const ready = downloads.find((d) => d.href)
  if (!ready) return null
  const mine = downloads.find((d) => d.system === system)
  const soon = mine && !mine.href
  const file = mine?.href ? mine : ready

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex flex-wrap items-center gap-3">
        {soon && (
          <span className="font-pixel inline-flex items-center rounded-full border border-border bg-secondary px-7 py-3.5 text-base text-muted-foreground">
            Bientôt disponible pour {system}
          </span>
        )}
        <a
          href={file.href}
          className={
            soon
              ? "font-pixel inline-flex items-center gap-2 rounded-full border border-border px-6 py-3.5 text-base transition-colors hover:border-foreground/40"
              : "font-pixel group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-base text-white shadow-lg transition-transform duration-300 hover:scale-[1.03]"
          }
          style={
            soon
              ? undefined
              : { backgroundImage: projectGradient(project), boxShadow: `0 14px 34px -12px ${project.color.solid}aa` }
          }
        >
          <Download aria-hidden className="h-5 w-5" />
          Télécharger pour {file.system}
        </a>
      </div>
      <p className="text-sm text-muted-foreground">{file.note}</p>
    </div>
  )
}
