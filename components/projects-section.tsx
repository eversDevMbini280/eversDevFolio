"use client"

import { useMemo, useState } from "react"
import { ProjectCard } from "@/components/project-card"
import { allTechs, projects } from "@/lib/projects"
import { cn } from "@/lib/utils"

export function ProjectsSection() {
  const [filter, setFilter] = useState<string>("Tous")

  const visible = useMemo(
    () =>
      filter === "Tous"
        ? projects
        : projects.filter((project) => project.techs.includes(filter)),
    [filter]
  )

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2">
        {["Tous", ...allTechs].map((tech) => (
          <button
            key={tech}
            type="button"
            onClick={() => setFilter(tech)}
            aria-pressed={filter === tech}
            className={cn(
              "font-pixel rounded-full border px-3.5 py-1.5 text-sm transition-all duration-300",
              filter === tech
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-secondary text-secondary-foreground hover:border-foreground/40"
            )}
          >
            {tech}
          </button>
        ))}
      </div>

      <p className="mb-6 text-center text-sm text-muted-foreground tabular">
        {visible.length} projet{visible.length > 1 ? "s" : ""}
        {filter !== "Tous" ? ` avec ${filter}` : ""}
      </p>

      {/* clé = filtre : les cartes rejouent leur apparition à chaque changement */}
      <div key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visible.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  )
}
