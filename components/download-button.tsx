"use client"

import { SystemIcon } from "@/components/system-icon"
import { useSystem } from "@/hooks/use-system"
import { projectGradient, type Project } from "@/lib/projects"

/** Propose le fichier du système du visiteur, avec son logo ; les autres restent à portée de clic. */
export function DownloadButton({ project }: { project: Project }) {
  const { system, intel } = useSystem()
  const downloads = project.downloads ?? []
  const mine = downloads.find((d) => d.system === system) ?? downloads[0]
  if (!mine) return null

  const swap = intel && mine.intel
  const others = [
    ...(mine.intel
      ? [{ system: mine.system, href: swap ? mine.href : mine.intel, label: swap ? "Mac avec puce Apple" : "Mac avec puce Intel" }]
      : []),
    ...downloads.filter((d) => d !== mine).map((d) => ({ system: d.system, href: d.href, label: d.system as string })),
  ]

  return (
    <div className="flex flex-col items-start gap-3">
      <a
        href={swap ? mine.intel : mine.href}
        className="font-pixel inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-base text-white shadow-lg transition-transform duration-300 hover:scale-[1.03]"
        style={{ backgroundImage: projectGradient(project), boxShadow: `0 14px 34px -12px ${project.color.solid}aa` }}
      >
        <SystemIcon system={mine.system} className="h-6 w-6" />
        Télécharger pour {mine.system}
      </a>
      <p className="text-sm text-muted-foreground">{swap ? mine.intelNote : mine.note}</p>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="text-muted-foreground">Autre ordinateur ?</span>
        {others.map((o) => (
          <a
            key={o.label}
            href={o.href}
            className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1.5 transition-colors hover:border-foreground/40"
          >
            <SystemIcon system={o.system} className="h-4 w-4" />
            {o.label}
          </a>
        ))}
      </div>
    </div>
  )
}
