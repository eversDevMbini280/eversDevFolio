import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Download,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react"
import { ProjectsSection } from "@/components/projects-section"
import { Reveal } from "@/components/reveal"
import { SiteHeader } from "@/components/site-header"
import { projectGradient, projects } from "@/lib/projects"

/* ------------------------------------------------------------------ */
/* Petits blocs réutilisables                                          */
/* ------------------------------------------------------------------ */

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-block rounded-full border border-border bg-secondary px-3.5 py-1.5 text-sm text-secondary-foreground">
      {children}
    </span>
  )
}

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-12 text-center">
      <h2 className="text-balance text-4xl tracking-tight md:text-5xl">{children}</h2>
      {sub && <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  )
}

/** Tableau à lignes, comme la liste des modèles de canirun.ai. */
function RowTable({ rows }: { rows: { label: string; items: string[] }[] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      {rows.map((row) => (
        <div
          key={row.label}
          className="flex flex-col gap-3 border-b border-border px-6 py-5 transition-colors last:border-0 hover:bg-secondary/60 sm:flex-row sm:items-center sm:gap-8"
        >
          <p className="w-full text-[0.95rem] text-muted-foreground sm:w-56 sm:shrink-0">{row.label}</p>
          <div className="flex flex-wrap gap-2">
            {row.items.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  return (
    <div className="min-h-screen">
      <SiteHeader />

      <main>
        {/* ---------------------------------------------------------- */}
        {/* Accueil                                                     */}
        {/* ---------------------------------------------------------- */}
        <section id="home" className="relative scroll-mt-16 overflow-hidden px-5 pb-20 pt-16 sm:px-8 md:pt-24">
          {/* halos de couleur, très doux, aux teintes du logo */}
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
            <div className="anim-glow absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-[70%] rounded-full bg-[hsl(var(--brand-from))] opacity-[0.10] blur-3xl dark:opacity-[0.14]" />
            <div className="anim-glow absolute -top-16 left-1/2 h-72 w-[38rem] -translate-x-[10%] rounded-full bg-[hsl(var(--brand-to))] opacity-[0.10] blur-3xl [animation-delay:-6s] dark:opacity-[0.12]" />
          </div>

          <div className="mx-auto max-w-4xl text-center">
            <div className="anim-fade-up mx-auto mb-8 h-28 w-28 rounded-full p-[3px] brand-gradient shadow-soft">
              <Image
                src="/everdev-avatar.jpg"
                alt="Evers Darrell MBINI"
                width={224}
                height={224}
                priority
                className="h-full w-full rounded-full border-[3px] border-background object-cover object-top"
              />
            </div>

            <h1
              className="anim-fade-up text-balance text-5xl leading-[1.05] tracking-tight md:text-7xl"
              style={{ ["--delay" as string]: "80ms" }}
            >
              Développeur BACKEND
            </h1>
            <p
              className="anim-fade-up mt-4 text-2xl text-muted-foreground"
              style={{ ["--delay" as string]: "160ms" }}
            >
              Evers Darrell MBINI
            </p>

            <p
              className="anim-fade-up mx-auto mt-8 max-w-2xl text-balance text-xl italic leading-relaxed text-muted-foreground md:text-2xl"
              style={{ ["--delay" as string]: "240ms" }}
            >
              &ldquo;J&apos;apprend des bugs d&apos;hier pour faire de vos rêves d&apos;aujourd&apos;hui les innovations de demains&rdquo;.
            </p>

            <div
              className="anim-fade-up mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
              style={{ ["--delay" as string]: "320ms" }}
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-base text-background transition-transform duration-300 hover:scale-[1.03]"
              >
                Voir les Projets
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-border bg-background px-7 py-3 text-base transition-colors duration-300 hover:bg-secondary"
              >
                Me Contacter
              </a>
            </div>
          </div>

          {/* Carte « profil » : même mise en page que la carte Hardware de canirun.ai */}
          <Reveal delay={200} className="mx-auto mt-16 max-w-3xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
              <div className="flex items-center justify-between border-b border-border px-6 py-3.5 text-[0.95rem]">
                <span>Profil</span>
                <span className="brand-text text-sm">MUPUNU InformatiX</span>
              </div>
              <div className="grid grid-cols-1 divide-y divide-border sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  { value: "100%", label: "Autodidacte" },
                  { value: "7/7jrs", label: "Mode Apprentissage" },
                  { value: String(projects.length), label: "Projets réalisés" },
                ].map((stat) => (
                  <div key={stat.label} className="px-6 py-6 text-center">
                    <div className="tabular text-3xl tracking-tight">{stat.value}</div>
                    <div className="mt-1 text-sm uppercase tracking-wider text-muted-foreground">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ligne arc-en-ciel : un segment par projet, à la couleur du projet */}
            <div className="mx-auto mt-8 max-w-md">
              <div className="flex gap-1.5">
                {projects.map((project, index) => (
                  <div
                    key={project.slug}
                    className="grade-bar flex-1"
                    style={{
                      backgroundImage: projectGradient(project),
                      transitionDelay: `${400 + index * 140}ms`,
                    }}
                  />
                ))}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm">
                {projects.map((project) => (
                  <a
                    key={project.slug}
                    href={`/projets/${project.slug}`}
                    className="transition-opacity hover:opacity-70"
                    style={{ color: project.color.solid }}
                  >
                    {project.name}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </section>

        {/* ---------------------------------------------------------- */}
        {/* À propos                                                    */}
        {/* ---------------------------------------------------------- */}
        <section id="about" className="scroll-mt-16 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <SectionTitle>À Propos de Moi</SectionTitle>
            <Reveal className="space-y-6 text-lg leading-relaxed text-muted-foreground">
              <p>
                Je suis un développeur backend passionné qui a commencé son parcours il y a un an. Bien que nouveau dans le
                domaine, j&apos;ai rapidement acquis des bases solides en programmation grâce à la réflexion algorithmique et à
                la modélisation de bases de données en utilisant MCD/MLD.
                <br />
                Passionné par le développement back-end, je me spécialise dans la création d&apos;API REST et RESTful, la
                gestion de bases de données. Bien que débutant dans le domaine, ma motivation et ma capacité d&apos;apprentissage
                rapide me permettent de relever des défis techniques complexes.
              </p>
              <p>
                Mon objectif est de devenir un développeur full-stack senior, et j&apos;apprends constamment de nouvelles
                technologies et les meilleures pratiques pour améliorer mes compétences et livrer des solutions de haute
                qualité.
                <br />
                Mon parcours autodidacte m&apos;a permis de maîtriser les fondamentaux de la programmation et de développer une
                approche méthodique pour résoudre les problèmes. Je suis constamment à la recherche de nouvelles technologies à
                apprendre et de projets stimulants à réaliser.
              </p>
              <div className="pt-2">
                <a
                  href="/cv-evers-darrell-mbini.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-2.5 text-sm text-background transition-transform duration-300 hover:scale-[1.03]"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Télécharger mon CV complet
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/* Compétences                                                 */}
        {/* ---------------------------------------------------------- */}
        <section id="skills" className="scroll-mt-16 border-y border-border bg-card/50 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <SectionTitle>Compétences &amp; Technologies</SectionTitle>

            <Reveal>
              <h3 className="mb-6 text-2xl tracking-tight">Expertise Backend</h3>
              <div className="mb-14 grid gap-3 md:grid-cols-2">
                {[
                  "Gestion de bases de données avec SQL (PostgreSQL, MySQL, SQLite)",
                  "Création d'APIs RESTful avec Django",
                  "Intégration de services tiers (Gmail...)",
                  "Gestion de tokens (JWT, OAuth)",
                  "Déploiement cloud avec Vercel et Render",
                  "Contrôle de version et collaboration via Git et GitHub",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3.5 transition-colors duration-300 hover:border-foreground/30"
                  >
                    <span className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full brand-gradient text-white">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="text-[0.98rem]">{skill}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal>
              <h4 className="mb-6 text-2xl tracking-tight">Technologies Utilisées</h4>
              <RowTable
                rows={[
                  { label: "Langages", items: ["Python"] },
                  { label: "Frameworks", items: ["Django", "Django REST"] },
                  { label: "Bases de Données", items: ["PostgreSQL", "MySQL", "SQLite"] },
                  { label: "Contrôle de Version", items: ["Git", "GitHub"] },
                  { label: "Déploiement", items: ["Vercel", "Render"] },
                ]}
              />
            </Reveal>

            <Reveal className="mt-20">
              <p className="mb-10 text-center text-lg text-muted-foreground">
                En plus des technologies backend, j&apos;ai quelques compétences dans les langages et outils frontend:
              </p>
              <h3 className="mb-6 text-2xl tracking-tight">Compétences Frontend</h3>
              <div className="mb-10 grid gap-3 md:grid-cols-2">
                {["Création d'interfaces", "Conception de maquettes"].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-4 transition-colors duration-300 hover:border-foreground/30"
                  >
                    <span className="h-2 w-2 shrink-0 rounded-full brand-gradient" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
              <h4 className="mb-6 text-2xl tracking-tight">Technologies Utilisées</h4>
              <RowTable
                rows={[
                  { label: "Langages", items: ["HTML", "CSS"] },
                  { label: "Framework", items: ["Next.js"] },
                  { label: "Outils de Design", items: ["Figma", "Canvas", "Pinterest"] },
                ]}
              />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/* Projets                                                     */}
        {/* ---------------------------------------------------------- */}
        <section id="projects" className="scroll-mt-16 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-6xl">
            <SectionTitle>Projets</SectionTitle>
            <ProjectsSection />
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/* Expérience                                                  */}
        {/* ---------------------------------------------------------- */}
        <section id="experience" className="scroll-mt-16 border-y border-border bg-card/50 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-4xl">
            <SectionTitle>Expérience</SectionTitle>

            <Reveal>
              <div className="mb-20 rounded-2xl border border-border bg-card p-8 shadow-soft">
                <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-2xl tracking-tight">Développeur Backend</h3>
                    <p className="text-xl text-muted-foreground">Ogooue Labs</p>
                  </div>
                  <span className="w-fit rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-600 dark:text-emerald-400">
                    Recent
                  </span>
                </div>

                <div className="space-y-6">
                  <div>
                    <h4 className="mb-3 text-lg">Responsabilités Clés :</h4>
                    <ul className="space-y-2 text-muted-foreground">
                      {[
                        "Développement backend d'applications web",
                        "Conception de bases de données",
                        "Développement d'APIs RESTful",
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-3">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full brand-gradient" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-3 text-lg">Réalisation Notable :</h4>
                    <p className="text-muted-foreground">
                      Création d&apos;une plateforme complète de gestion d&apos;ordinateur.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal className="text-center">
              <h3 className="mb-10 text-3xl tracking-tight">Formation &amp; Certifications 🏆</h3>

              <div className="flex flex-wrap justify-center gap-6">
                {[
                  {
                    image: "/diplome_backend_241.jpg",
                    alt: "Certificat Développeur Back-end, École 241",
                    title: "Certificat Développeur Back-end",
                    lines: ["Établissement : École 241", "Focus : Logique serveur, API REST, Bases de données."],
                    icon: GraduationCap,
                    gradient: "linear-gradient(90deg,#7c3aed,#e11d9c)",
                  },
                  {
                    image: "/attestation_devweb_241.jpg",
                    alt: "Attestation de Réussite Développeur Web, École 241",
                    title: "Attestation Développeur Web",
                    lines: [
                      "Établissement : École 241 (Programme D-CLIC)",
                      "Focus : Intégration, Front-end (HTML/CSS/JS), UI/UX.",
                    ],
                    icon: BadgeCheck,
                    gradient: "linear-gradient(90deg,#2563eb,#06b6d4)",
                  },
                ].map((card) => (
                  <div
                    key={card.title}
                    className="group w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-soft transition-transform duration-500 hover:-translate-y-1 sm:w-80 lg:w-96"
                  >
                    <div className="relative overflow-hidden">
                      <span
                        className="absolute right-4 top-4 z-10 rounded-full p-2 text-white shadow-lg"
                        style={{ backgroundImage: card.gradient }}
                      >
                        <card.icon className="h-5 w-5" />
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        className="h-48 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                        src={card.image}
                        alt={card.alt}
                      />
                    </div>
                    <div className="px-6 pt-5">
                      <div className="grade-bar" style={{ backgroundImage: card.gradient }} />
                    </div>
                    <div className="p-6 pt-4">
                      <h4 className="mb-2 text-xl">{card.title}</h4>
                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {card.lines[0]}
                        <br />
                        {card.lines[1]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mx-auto mt-12 max-w-2xl border-t border-border p-6 text-center">
                <h4 className="mb-2 text-xl">Autodidacte &amp; Apprentissage Continu</h4>
                <p className="text-muted-foreground">
                  Mon apprentissage est continu grâce à l&apos;étude autonome, les projets personnels et les ressources
                  spécialisées en ligne pour rester à jour avec les dernières technologies.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/* Contact                                                     */}
        {/* ---------------------------------------------------------- */}
        <section id="contact" className="scroll-mt-16 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <h2 className="mb-6 text-4xl tracking-tight md:text-5xl">Travaillons Ensemble</h2>
              <p className="mx-auto mb-12 max-w-2xl text-xl text-muted-foreground">
                Je suis toujours ouvert aux nouvelles opportunités et collaborations. Discutons de vos projets ou simplement
                échangeons sur les technologies qui nous passionnent.
              </p>
            </Reveal>

            <div className="mb-12 grid gap-4 text-left md:grid-cols-2">
              {[
                { icon: Mail, label: "Email", text: "eversdevmbini@gmail.com", href: "mailto:eversdevmbini@gmail.com", external: false },
                { icon: Linkedin, label: "LinkedIn", text: "Evers Darrell MBINI", href: "https://www.linkedin.com/in/evers-darrell-mbini-066334318", external: true },
                { icon: Phone, label: "Téléphone", text: "+241 077259013", href: "tel:+241077259013", external: false },
                { icon: Github, label: "GitHub", text: "@eversDevMbini280", href: "https://github.com/eversDevMbini280", external: true },
              ].map((item, index) => (
                <Reveal key={item.label} delay={index * 80}>
                  <Link
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    className="group flex items-center gap-4 rounded-2xl border border-border bg-card p-5 shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-secondary text-muted-foreground transition-colors duration-300 group-hover:brand-gradient group-hover:text-white">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground">{item.label}</span>
                      <span className="block">{item.text}</span>
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>

            <Reveal>
              <a
                href="mailto:eversdevmbini@gmail.com"
                className="inline-flex items-center rounded-full bg-foreground px-8 py-3 text-lg text-background transition-transform duration-300 hover:scale-[1.03]"
              >
                Envoyer un Message
              </a>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Pied de page */}
      <footer className="border-t border-border px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-muted-foreground">© 2025 Evers Darrell MBINI. Tous droits réservés.</p>
          <div className="flex items-center gap-5 text-muted-foreground">
            <Link href="https://github.com/eversDevMbini280" target="_blank" aria-label="GitHub" className="transition-colors hover:text-foreground">
              <Github className="h-5 w-5" />
            </Link>
            <Link href="https://www.linkedin.com/in/evers-darrell-mbini-066334318" target="_blank" aria-label="LinkedIn" className="transition-colors hover:text-foreground">
              <Linkedin className="h-5 w-5" />
            </Link>
            <Link href="mailto:eversdevmbini@gmail.com" aria-label="Email" className="transition-colors hover:text-foreground">
              <Mail className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
