import Image from "next/image"
import Link from "next/link"
import {
  BadgeCheck,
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
import { YearsSince } from "@/components/years-since"
import { Typewriter } from "@/components/typewriter"
import { DesignGallery } from "@/components/design-gallery"
import { FolderTile } from "@/components/folder-tile"
import { Glows } from "@/components/glows"
import { SingleTile } from "@/components/skill-cards"
import { projectGradient, projects } from "@/lib/projects"

/* ------------------------------------------------------------------ */
/* Petits blocs réutilisables                                          */
/* ------------------------------------------------------------------ */

function SectionTitle({ children, sub }: { children: React.ReactNode; sub?: string }) {
  return (
    <Reveal className="mb-12 text-center">
      <h2 className="text-balance text-4xl tracking-tight md:text-5xl">{children}</h2>
      {sub && <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">{sub}</p>}
    </Reveal>
  )
}

/** Grille de tuiles centrée : les lignes incomplètes restent équilibrées. */
function TileGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap justify-start gap-3 [&>*]:w-full md:[&>*]:w-[calc(50%-0.375rem)] lg:[&>*]:w-[calc(33.333%-0.5rem)]">
      {children}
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
        {/* Accueil + À propos partagent le même fond coloré, sans coupure entre les deux */}
        <div className="relative overflow-hidden">
          <Glows variant="tall" />
          <section id="home" className="relative scroll-mt-16 overflow-hidden px-5 pb-20 pt-16 sm:px-8 md:pt-24">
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
              <Typewriter text="Développeur BACKEND" startDelay={700} />
            </h1>
            <p
              className="anim-fade-up mt-5 font-pixel text-3xl text-foreground md:text-5xl"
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
                className="font-pixel group inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-3 text-base text-background transition-transform duration-300 hover:scale-[1.03]"
              >
                Voir les Projets
                
              </a>
              <a
                href="#contact"
                className="btn-brand font-pixel inline-flex items-center rounded-full border border-border bg-background px-7 py-3 text-base"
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
                <span className="text-sm">MUPUNU InformatiX</span>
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

            {/* Ligne arc-en-ciel unique : la couleur sous chaque nom est celle du projet */}
            <div className="mx-auto mt-8 max-w-xl">
              <div
                className="grade-bar"
                style={{
                  backgroundImage: "linear-gradient(90deg, #22c55e 0%, #a3e635 25%, #f59e0b 50%, #f76b1e 75%, #ef4444 100%)",
                  transitionDelay: "400ms",
                }}
              />
              <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-center text-xs sm:text-sm">
                {projects.map((project) => (
                  <a
                    key={project.slug}
                    href={`/projets/${project.slug}`}
                    className="transition-opacity hover:opacity-70"
                    style={{ color: project.color.rainbow }}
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
            <Reveal className="space-y-6 text-lg leading-relaxed text-foreground/85">
              <p>
                Je suis un développeur backend passionné qui a commencé son parcours il y a <YearsSince date="2024-11-27" />. Bien que nouveau dans le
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
                  className="btn-brand font-pixel group inline-flex items-center gap-2 rounded-full border border-transparent bg-foreground px-6 py-2.5 text-sm text-background"
                >
                  <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  Télécharger mon CV complet
                </a>
              </div>
            </Reveal>
          </div>
        </section>
        </div>

        {/* ---------------------------------------------------------- */}
        {/* Compétences                                                 */}
        {/* ---------------------------------------------------------- */}
        <section id="skills" className="scroll-mt-16 border-y border-border bg-card/50 px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-5xl">
            <SectionTitle>Compétences &amp; Technologies</SectionTitle>

            {/* ---------------- Backend ---------------- */}
            <Reveal>
              <h3 className="mb-6 text-2xl tracking-tight">Expertise Backend</h3>
              <TileGrid>
                <FolderTile title="Gestion de bases de données avec SQL" items={["postgresql", "mysql", "sqlite"]} />
                <FolderTile title="Création d'APIs RESTful" items={["django", "drf", "fastapi"]} />
                <SingleTile logo="gmail" title="Intégration de services tiers (Gmail...)" withLevel={false} />
                <FolderTile title="Gestion de tokens et sessions (JWT, OAuth, session)" items={["jwt", "oauth", "session"]} />
                <FolderTile title="Déploiement cloud et hébergement" items={["vercel", "render", "neon"]} description="Vercel et Render pour déployer, Neon pour héberger les bases de données." />
                <FolderTile title="Contrôle de version et collaboration" items={["git", "github", "gitlab"]} />
              </TileGrid>
            </Reveal>

            <Reveal className="mt-16">
              <h4 className="mb-6 text-2xl tracking-tight">Technologies Utilisées</h4>
              <TileGrid>
                <SingleTile logo="python" title="Langage : Python" />
                <FolderTile title="Frameworks" items={["django", "drf", "fastapi"]} />
                <FolderTile title="Bases de Données" items={["postgresql", "mysql", "sqlite"]} />
                <FolderTile title="Contrôle de Version" items={["git", "github", "gitlab"]} />
                <FolderTile title="Déploiement et hébergement" items={["vercel", "render", "neon"]} />
              </TileGrid>
            </Reveal>

            {/* ---------------- Frontend ---------------- */}
            <Reveal className="mt-24">
              <p className="mb-10 text-center text-lg text-muted-foreground">
                En plus des technologies backend, j&apos;ai quelques compétences dans les langages et outils frontend:
              </p>
              <h3 className="mb-6 text-2xl tracking-tight">Compétences Frontend</h3>
              <TileGrid>
                <FolderTile title="Création d'interfaces" items={["html", "css", "nextjs"]} />
                <FolderTile title="Conception de maquettes" items={["figma", "canva", "pinterest"]} />
              </TileGrid>
              <h4 className="mb-6 mt-16 text-2xl tracking-tight">Technologies Utilisées</h4>
              <TileGrid>
                <FolderTile title="Langages" items={["html", "css"]} />
                <SingleTile logo="nextjs" title="Framework : Next.js" />
                <FolderTile title="Outils de Design" items={["figma", "canva", "pinterest"]} />
              </TileGrid>
            </Reveal>

            {/* ---------------- IA (compétence à part) ---------------- */}
            <Reveal className="mt-24">
              <p className="mb-10 text-center text-lg text-muted-foreground">
                J&apos;utilise l&apos;intelligence artificielle au quotidien pour optimiser mon efficacité et ma productivité:
              </p>
              <h3 className="mb-6 text-2xl tracking-tight">Compétences IA</h3>
              <TileGrid>
                <SingleTile logo="prompt" />
              </TileGrid>
              <h4 className="mb-6 mt-16 text-2xl tracking-tight">Technologies et outils utilisés</h4>
              <TileGrid>
                <SingleTile logo="claude" />
                <SingleTile logo="gemini" />
                <SingleTile logo="codex" />
                <SingleTile logo="qwen" />
              </TileGrid>
            </Reveal>

            {/* ---------------- Design ---------------- */}
            <Reveal className="mt-24">
              <p className="mb-10 text-center text-lg text-muted-foreground">
                J&apos;ai aussi un intérêt particulier pour le design, la beauté et le visuel. C&apos;est ce qui m&apos;a permis de développer des compétences en graphic design:
              </p>
              <h3 className="mb-6 text-2xl tracking-tight">Graphic Design</h3>
              <DesignGallery />
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------------- */}
        {/* Projets                                                     */}
        {/* ---------------------------------------------------------- */}
        <section id="projects" className="relative scroll-mt-16 overflow-hidden px-5 py-24 sm:px-8">
          <Glows variant="a" />
          <div className="mx-auto max-w-7xl">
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
                    className="group card-tint w-full overflow-hidden rounded-2xl border border-border bg-card text-left shadow-soft transition-transform duration-500 hover:-translate-y-1 sm:w-80 lg:w-96"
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
        <section id="contact" className="relative scroll-mt-16 overflow-hidden px-5 py-24 sm:px-8">
          <Glows variant="b" />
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
                className="font-pixel inline-flex items-center rounded-full bg-foreground px-8 py-3 text-lg text-background transition-transform duration-300 hover:scale-[1.03]"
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
