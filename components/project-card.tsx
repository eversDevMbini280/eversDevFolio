"use client"

import Image from "next/image"
import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { projectGradient, type Project } from "@/lib/projects"

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1">
        {/* halo de couleur au survol */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `0 0 0 1px ${project.color.solid}66, 0 18px 50px -18px ${project.color.solid}88` }}
        />

        <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
            className="object-cover opacity-95 transition-all duration-700 group-hover:scale-[1.045] group-hover:opacity-100"
          />
          {/* bouton « Visiter » : apparaît au survol */}
          <div className="absolute inset-x-0 bottom-0 z-20 flex justify-center bg-gradient-to-t from-black/60 to-transparent p-4 opacity-100 transition-opacity duration-300 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-within:opacity-100">
            <a
              href={project.link.href}
              target="_blank"
              rel="noreferrer"
              className="font-pixel rounded-full px-5 py-2 text-sm text-white shadow-lg transition-transform duration-300 hover:scale-[1.05]"
              style={{ backgroundImage: projectGradient(project) }}
            >
              Visiter
            </a>
          </div>
        </div>

        {/* barre dégradée propre au projet */}
        <div className="px-5 pt-4">
          <div
            className="grade-bar"
            style={{ backgroundImage: projectGradient(project), transitionDelay: `${index * 90 + 250}ms` }}
          />
        </div>

        <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
          <h3 className="text-xl leading-snug tracking-tight">
            <Link
              href={`/projets/${project.slug}`}
              className="after:absolute after:inset-0 after:z-0 after:content-['']"
              style={{ color: project.color.solid }}
            >
              {project.name}
            </Link>
          </h3>

          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.techs.map((tech) => (
              <li
                key={tech}
                className="font-pixel rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs text-secondary-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}
