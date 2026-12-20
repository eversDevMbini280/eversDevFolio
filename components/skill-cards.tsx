import { BrandIcon, brandLabels } from "@/components/brand-icon"

/** Carte de compétence : logos réels à gauche, texte à droite. */
export function SkillCard({ logos, children }: { logos: string[]; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-300 hover:border-foreground/30">
      <div className="flex shrink-0 items-center gap-2.5">
        {logos.map((logo) => (
          <BrandIcon key={logo} name={logo} className="h-7 w-7 text-foreground" />
        ))}
      </div>
      <span className="text-[0.98rem]">{children}</span>
    </div>
  )
}

export type Level = "Débutant" | "Intermédiaire" | "Avancé"
const LEVEL_WIDTH: Record<Level, number> = { Débutant: 35, Intermédiaire: 65, Avancé: 100 }

/** Carte technologie : logo + nom à gauche, niveau à droite, barre de progression rouge → vert. */
export function TechCard({ logo, level }: { logo: string; level: Level }) {
  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-300 hover:border-foreground/30">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrandIcon name={logo} className="h-6 w-6 text-foreground" />
          <span className="font-pixel text-[0.95rem]">{brandLabels[logo] ?? logo}</span>
        </div>
        <span className="text-sm text-muted-foreground">{level}</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div className="grade-bar h-full" style={{ width: `${LEVEL_WIDTH[level]}%`, transitionDelay: "300ms" }}>
          <div
            className="h-full rounded-full"
            style={{
              width: `${(100 / LEVEL_WIDTH[level]) * 100}%`,
              backgroundImage: "linear-gradient(90deg,#ef4444 0%,#f97316 20%,#eab308 40%,#22c55e 65%)",
            }}
          />
        </div>
      </div>
    </div>
  )
}

export function TechGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 last:mb-0">
      <h5 className="font-pixel mb-3 text-left text-lg text-muted-foreground">{title}</h5>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </div>
  )
}
