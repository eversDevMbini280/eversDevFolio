import { siApple, siLinux } from "simple-icons"
import type { ProjectDownload } from "@/lib/projects"

const PATHS: Record<ProjectDownload["system"], string> = {
  Ubuntu: siLinux.path,
  Mac: siApple.path,
  // Simple Icons n'a plus le logo de Windows : ses quatre carreaux.
  Windows: "M0 0h11.4v11.4H0zM12.6 0H24v11.4H12.6zM0 12.6h11.4V24H0zM12.6 12.6H24V24H12.6z",
}

/** Logo du système : pingouin, fenêtre ou pomme. Il prend la couleur du texte. */
export function SystemIcon({ system, className = "h-5 w-5" }: { system: ProjectDownload["system"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d={PATHS[system]} fill="currentColor" />
    </svg>
  )
}
