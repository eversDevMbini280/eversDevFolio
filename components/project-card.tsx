"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { projectGradient, type Project } from "@/lib/projects"

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 90} className="h-full">
      <Link
        href={`/projets/${project.slug}`}
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition-all duration-500 hover:-translate-y-1"
      >
        {/* halo de couleur au survol */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ boxShadow: `0 0 0 1px ${project.color.solid}66, 0 18px 50px -18px ${project.color.solid}88` }}
        />

        <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
          <Image
            src={project.image}
            alt={project.alt}
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover opacity-95 transition-all duration-700 group-hover:scale-[1.045] group-hover:opacity-100"
          />
        </div>

        {/* barre dégradée propre au projet, comme sur canirun.ai */}
        <div className="px-6 pt-5">
          <div
            className="grade-bar"
            style={{ backgroundImage: projectGradient(project), transitionDelay: `${index * 90 + 250}ms` }}
          />
        </div>

        <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
          <div className="flex items-start justify-between gap-4">
            <h3 className="text-2xl leading-snug tracking-tight" style={{ color: project.color.solid }}>{project.name}</h3>
            <span className="relative mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 group-hover:border-transparent group-hover:text-white">
              <span
                aria-hidden
                className="absolute h-8 w-8 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ backgroundImage: projectGradient(project) }}
              />
              <ArrowUpRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-2 text-[0.97rem] leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {project.techs.map((tech) => (
              <li
                key={tech}
                className="font-pixel rounded-full border border-border bg-secondary px-3 py-1 text-xs text-secondary-foreground"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </Reveal>
  )
}
