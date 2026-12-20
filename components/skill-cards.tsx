import { BrandIcon, brandLabels } from "@/components/brand-icon"
import { cn } from "@/lib/utils"

export type Level = "Débutant" | "Intermédiaire" | "Avancé"
export const LEVEL_WIDTH: Record<Level, number> = { Débutant: 35, Intermédiaire: 65, Avancé: 100 }

/** Niveau de chaque technologie (à ajuster). */
export const LEVELS: Record<string, Level> = {
  python: "Intermédiaire",
  django: "Intermédiaire",
  drf: "Intermédiaire",
  fastapi: "Débutant",
  postgresql: "Intermédiaire",
  mysql: "Intermédiaire",
  sqlite: "Intermédiaire",
  git: "Intermédiaire",
  github: "Intermédiaire",
  gitlab: "Intermédiaire",
  vercel: "Débutant",
  render: "Intermédiaire",
  neon: "Intermédiaire",
  gmail: "Intermédiaire",
  jwt: "Intermédiaire",
  oauth: "Débutant",
  session: "Intermédiaire",
  html: "Intermédiaire",
  css: "Intermédiaire",
  nextjs: "Intermédiaire",
  figma: "Débutant",
  canva: "Débutant",
  pinterest: "Débutant",
  claude: "Intermédiaire",
  gemini: "Intermédiaire",
  codex: "Intermédiaire",
  qwen: "Intermédiaire",
  prompt: "Intermédiaire",
}

/** Barre de progression rouge → vert. */
function LevelBar({ level, instant }: { level: Level; instant?: boolean }) {
  const width = LEVEL_WIDTH[level]
  return (
    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
      <div className={cn("grade-bar h-full overflow-hidden", instant && "is-visible")} style={{ width: `${width}%`, transitionDelay: "300ms" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${(100 / width) * 100}%`,
            backgroundImage: "linear-gradient(90deg,#ef4444 0%,#f97316 20%,#eab308 40%,#22c55e 65%)",
          }}
        />
      </div>
    </div>
  )
}

/** Technologie : logo + nom à gauche, niveau à droite, barre de progression. */
export function TechCard({ logo, level, instant, className }: { logo: string; level?: Level; instant?: boolean; className?: string }) {
  const lv = level ?? LEVELS[logo] ?? "Intermédiaire"
  return (
    <div className={cn("rounded-xl border border-border bg-card px-4 py-3.5", className)}>
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrandIcon name={logo} className="h-6 w-6 text-foreground" />
          <span className="font-pixel text-[0.95rem]">{brandLabels[logo] ?? logo}</span>
        </div>
        <span className="text-sm text-muted-foreground">{lv}</span>
      </div>
      <LevelBar level={lv} instant={instant} />
    </div>
  )
}

/** Carte compacte pour un élément seul : logo à gauche, texte à droite (même format que les dossiers). */
export function SingleTile({ logo, title, withLevel = true }: { logo: string; title?: string; withLevel?: boolean }) {
  const lv = LEVELS[logo] ?? "Intermédiaire"
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-300 hover:border-foreground/30">
      <span className="flex h-[3.4rem] w-[3.4rem] shrink-0 items-center justify-center">
        <BrandIcon name={logo} className="h-9 w-9 text-foreground" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[0.98rem] leading-snug">{title ?? brandLabels[logo]}</p>
        {withLevel && (
          <div className="mt-1">
            <p className="text-xs text-muted-foreground">{lv}</p>
            <LevelBar level={lv} />
          </div>
        )}
      </div>
    </div>
  )
}
