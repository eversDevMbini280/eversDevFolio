"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { SystemIcon } from "@/components/system-icon"
import { useSystem } from "@/hooks/use-system"
import { projectGradient, type Project, type ProjectDownload } from "@/lib/projects"
import { cn } from "@/lib/utils"

/** Étapes d'installation du système du visiteur ; il peut en choisir un autre. */
export function InstallSteps({ project }: { project: Project }) {
  const [copied, setCopied] = useState<string | null>(null)
  const { system } = useSystem()
  const [chosen, setChosen] = useState<ProjectDownload["system"] | null>(null)
  const downloads = project.downloads ?? []
  const shown = downloads.find((d) => d.system === (chosen ?? system)) ?? downloads[0]
  if (!shown) return null

  const copy = async (command: string) => {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(command)
      setTimeout(() => setCopied((now) => (now === command ? null : now)), 2000)
    } catch {
      // Presse-papiers refusé par le navigateur : la commande reste sélectionnable à la main.
    }
  }

  return (
    <section id="installation" className="mt-14 scroll-mt-24">
      <h2 className="mb-2 text-2xl tracking-tight">Installation</h2>
      <div className="mb-5 mt-4 flex flex-wrap gap-2">
        {downloads.map((d) => (
          <button
            key={d.system}
            type="button"
            onClick={() => setChosen(d.system)}
            aria-pressed={d === shown}
            className={cn(
              "font-pixel inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm transition-colors",
              d === shown
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-secondary text-secondary-foreground hover:border-foreground/40"
            )}
          >
            <SystemIcon system={d.system} className="h-4 w-4" />
            {d.system}
          </button>
        ))}
      </div>
      <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{shown.install.intro}</p>
      <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {shown.install.steps.map((step, i) => (
          <li key={step.title} className="flex gap-4 p-4 sm:p-5">
            <span
              className="font-pixel mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs text-white"
              style={{ backgroundImage: projectGradient(project) }}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p>{step.title}</p>
              {step.text && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>}
              {step.command && <CommandLine command={step.command} copied={copied === step.command} onCopy={copy} />}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function CommandLine({ command, copied, onCopy }: { command: string; copied: boolean; onCopy: (command: string) => void }) {
  return (
    <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-secondary py-1.5 pl-4 pr-1.5">
      <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1 font-mono text-sm">
        {command}
      </code>
      <button
        type="button"
        onClick={() => onCopy(command)}
        aria-label={`Copier la commande : ${command}`}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
      >
        {copied ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
        <span aria-live="polite">{copied ? "Copié" : "Copier"}</span>
      </button>
    </div>
  )
}
