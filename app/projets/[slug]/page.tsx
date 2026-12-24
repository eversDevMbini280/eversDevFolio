import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { DownloadButton } from "@/components/download-button"
import { InstallSteps } from "@/components/install-steps"
import { PlatformIcon, platformName } from "@/components/platform-icon"
import { SiteHeader } from "@/components/site-header"
import { getProject, projectGradient, projects } from "@/lib/projects"

type Props = { params: { slug: string } }

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export function generateMetadata({ params }: Props): Metadata {
  const project = getProject(params.slug)
  if (!project) return { title: "Projet introuvable" }
  return {
    title: `${project.name} | Evers Darrell MBINI`,
    description: project.description,
  }
}

const delay = (ms: number) => ({ ["--delay" as string]: `${ms}ms` })

export default function ProjectPage({ params }: Props) {
  const project = getProject(params.slug)
  if (!project) notFound()

  const index = projects.findIndex((item) => item.slug === project.slug)
  const previous = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  const gradient = projectGradient(project)

  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main className="relative overflow-hidden px-5 pb-24 pt-10 sm:px-8">
        {/* halo à la couleur du projet */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem]">
          <div
            className="anim-glow absolute left-1/2 top-[-6rem] h-80 w-[46rem] -translate-x-1/2 rounded-full opacity-[0.13] blur-3xl dark:opacity-[0.2]"
            style={{ backgroundImage: gradient }}
          />
        </div>

        <div className="mx-auto max-w-5xl">
          <Link
            href="/#projects"
            className="anim-fade-up group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Tous les projets
          </Link>

          {/* En-tête */}
          <div className="mt-8">
            <p className="anim-fade-up tabular text-sm uppercase tracking-[0.2em]" style={{ ...delay(60), color: project.color.solid }}>
              Projet {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </p>
            <h1 className="anim-fade-up mt-3 text-balance text-5xl leading-[1.05] tracking-tight md:text-7xl" style={delay(120)}>
              {project.name}
            </h1>

            {/* la barre dégradée se dessine */}
            <div className="anim-bar-draw mt-8 h-1 w-full rounded-full" style={{ backgroundImage: gradient, ...delay(260) }} />

            <ul className="mt-6 flex flex-wrap gap-2">
              {project.techs.map((tech, i) => (
                <li
                  key={tech}
                  className="anim-chip-pop font-pixel rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground"
                  style={delay(420 + i * 90)}
                >
                  {tech}
                </li>
              ))}
            </ul>

            {project.downloads && (
              <div className="anim-fade-up mt-8" style={delay(480)}>
                <DownloadButton project={project} />
              </div>
            )}
          </div>

          {/* Visuel */}
          <div
            className="anim-image-reveal relative mt-12 aspect-[16/9] overflow-hidden rounded-[1.25rem] border border-border bg-secondary"
            style={{
              ...delay(300),
              boxShadow: `0 30px 80px -30px ${project.color.solid}66`,
            }}
          >
            <Image
              src={project.image}
              alt={project.alt}
              fill
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
            />
          </div>

          <InstallSteps project={project} />

          {/* Informations */}
          <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_20rem]">
            <div className="anim-fade-up" style={delay(500)}>
              <h2 className="mb-4 text-2xl tracking-tight">Description</h2>
              <p className="text-xl leading-relaxed text-muted-foreground">{project.description}</p>

              <h2 className="mb-4 mt-12 text-2xl tracking-tight">À quoi sert le projet</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{project.purpose}</p>

              <h2 className="mb-5 mt-12 text-2xl tracking-tight">Fonctionnalités</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f.title} className="rounded-xl border border-border bg-card p-4">
                    <span className="mb-3 block h-1 w-8 rounded-full" style={{ backgroundImage: gradient }} />
                    <p className="font-pixel text-[0.95rem] leading-snug">{f.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{f.text}</p>
                  </li>
                ))}
              </ul>

              <h2 className="mb-5 mt-12 text-2xl tracking-tight">Comment l&apos;utiliser</h2>
              <div className="grid gap-5 sm:grid-cols-2">
                {project.howTo.map((g) => (
                  <div key={g.title} className="rounded-xl border border-border bg-card p-5">
                    <p className="font-pixel text-[0.95rem]" style={{ color: project.color.solid }}>
                      {g.title}
                    </p>
                    <ol className="mt-4 space-y-3">
                      {g.steps.map((step, i) => (
                        <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span
                            className="font-pixel mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs text-white"
                            style={{ backgroundImage: gradient }}
                          >
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>

              <h2 className="mb-5 mt-12 text-2xl tracking-tight">Sous le capot</h2>
              <dl className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                {project.stack.map((row) => (
                  <div key={row.label} className="grid gap-1 px-5 py-3.5 text-sm sm:grid-cols-[11rem_1fr] sm:gap-4">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>

              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="font-pixel group mt-10 inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-base text-white shadow-lg transition-transform duration-300 hover:scale-[1.03]"
                  style={{ backgroundImage: gradient, boxShadow: `0 14px 34px -12px ${project.color.solid}aa` }}
                >
                  <span className="inline-flex rounded-full bg-white p-1 text-black">
                    <PlatformIcon kind={project.link.kind} className="h-5 w-5" />
                  </span>
                  {project.link.label}
                </a>
              )}
            </div>

            <aside
              className="anim-fade-up self-start overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
              style={delay(620)}
            >
              <div className="border-b border-border px-5 py-3.5 text-[0.95rem]">Fiche du projet</div>
              <dl className="divide-y divide-border text-[0.95rem]">
                <div className="flex items-center justify-between gap-4 px-5 py-4">
                  <dt className="text-muted-foreground">Type</dt>
                  <dd className="text-right">{project.kind}</dd>
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <dt className="text-muted-foreground">Technologies</dt>
                  <dd className="tabular">{project.techs.length}</dd>
                </div>
                <div className="flex items-center justify-between px-5 py-4">
                  <dt className="text-muted-foreground">Plateforme</dt>
                  <dd className="flex items-center gap-2">
                    {project.link ? (
                      <>
                        <PlatformIcon kind={project.link.kind} className="h-4 w-4" />
                        {platformName(project.link.kind)}
                      </>
                    ) : (
                      "Dépôt privé"
                    )}
                  </dd>
                </div>
                {project.downloads?.map((d) => (
                  <div key={d.system} className="flex items-center justify-between px-5 py-4">
                    <dt className="text-muted-foreground">{d.system}</dt>
                    <dd>{d.beta ? "Version de test" : "Disponible"}</dd>
                  </div>
                ))}
                <div className="flex items-center justify-between px-5 py-4">
                  <dt className="text-muted-foreground">Projet</dt>
                  <dd className="tabular">
                    {index + 1} sur {projects.length}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>

          {/* Projet précédent / suivant */}
          <div className="anim-fade-up mt-20 grid gap-4 border-t border-border pt-10 sm:grid-cols-2" style={delay(720)}>
            {[
              { item: previous, label: "Projet précédent", icon: "left" as const },
              { item: next, label: "Projet suivant", icon: "right" as const },
            ].map(({ item, label, icon }) => (
              <Link
                key={label}
                href={`/projets/${item.slug}`}
                className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-0.5"
              >
                <span className="text-xs uppercase tracking-wider text-muted-foreground">{label}</span>
                <span className="mt-1 flex items-center justify-between gap-4 text-2xl tracking-tight">
                                    <span>{item.name}</span>
                                  </span>
                <span
                  className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  style={{ backgroundImage: projectGradient(item) }}
                />
              </Link>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
