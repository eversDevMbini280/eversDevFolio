"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { projectGradient, type Project } from "@/lib/projects"

/** Commandes d'installation, chacune avec son bouton Copier. */
export function InstallSteps({ project }: { project: Project }) {
  const [copied, setCopied] = useState<string | null>(null)
  if (!project.install) return null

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
      <p className="mb-6 text-lg leading-relaxed text-muted-foreground">{project.install.intro}</p>
      <ol className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
        {project.install.steps.map((step, i) => (
          <li key={step.command} className="flex gap-4 p-4 sm:p-5">
            <span
              className="font-pixel mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs text-white"
              style={{ backgroundImage: projectGradient(project) }}
            >
              {i + 1}
            </span>
            <div className="min-w-0 flex-1">
              <p>{step.title}</p>
              {step.text && <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>}
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-secondary py-1.5 pl-4 pr-1.5">
                <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap py-1 font-mono text-sm">
                  {step.command}
                </code>
                <button
                  type="button"
                  onClick={() => copy(step.command)}
                  aria-label={`Copier la commande : ${step.command}`}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                >
                  {copied === step.command ? <Check aria-hidden className="h-4 w-4" /> : <Copy aria-hidden className="h-4 w-4" />}
                  <span aria-live="polite">{copied === step.command ? "Copié" : "Copier"}</span>
                </button>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
