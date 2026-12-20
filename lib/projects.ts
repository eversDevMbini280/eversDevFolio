export type ProjectLink = {
  href: string
  label: string
  kind: "github" | "render" | "railway"
}

export type Project = {
  slug: string
  name: string
  alt: string
  image: string
  description: string
  techs: string[]
  link: ProjectLink
  /** Couleur propre au projet : dégradé vif utilisé partout (barre, lueur, boutons). */
  color: {
    from: string
    to: string
    /** Couleur unie pour les petits éléments (texte, bordure au survol). */
    solid: string
    /** Couleur de la ligne arc-en-ciel du profil (celle de canirun.ai). */
    rainbow: string
  }
}

export const projects: Project[] = [
  {
    slug: "myappbirthday",
    name: "MyAppBirthday",
    alt: "MyAppBirthday",
    image: "/myappibirthday.png",
    description:
      "Une application web qui simplifie la gestion des invités et des invitations pour les fêtes d'anniversaire. Dispose d'une interface intuitive avec système de notifications et gestion des RSVP.",
    techs: ["Next.js", "Django", "Git", "Figma"],
    link: {
      href: "https://github.com/eversDevMbini280/appiBirthday.git",
      label: "Voir sur GitHub",
      kind: "github",
    },
    color: { from: "#e830c8", to: "#b060d0", solid: "#e830c8", rainbow: "#62d64a" },
  },
  {
    slug: "gestploided",
    name: "gestPloided",
    alt: "Gest ploided",
    image: "/gestPloided.png",
    description:
      "Une plateforme complète de gestion des employés avec des fonctionnalités avancées de tri et de filtrage. Interface moderne avec tableaux de bord personnalisables entièrement réaliser en monolitique.",
    techs: ["Django", "Git", "Figma"],
    link: {
      href: "https://gestploided.onrender.com/",
      label: "Visiter la plateforme",
      kind: "render",
    },
    color: { from: "#b060d0", to: "#7090e0", solid: "#b060d0", rainbow: "#ccc220" },
  },
  {
    slug: "icefripshop",
    name: "IceFripShop",
    alt: "IceFripShop",
    image: "/icefripshop.png",
    description:
      "Boutique en ligne dédiée à la friperie avec une expérience d'achat fluide et rapide.",
    techs: ["FastApi", "Next.js", "Git"],
    link: {
      href: "https://icefripshop-1.onrender.com/",
      label: "Visiter la boutique",
      kind: "render",
    },
    color: { from: "#7090e0", to: "#20d0e0", solid: "#5b8def", rainbow: "#f88312" },
  },
  {
    slug: "gabon-culture-urbaine",
    name: "Gabon Culture Urbaine",
    alt: "Gabon Culture Urbaine",
    image: "/gabonculture.png",
    description:
      "Plateforme dédiée à la mise en avant de la culture urbaine gabonaise et de ses événements.",
    techs: ["Next.js", "FastApi", "Git"],
    link: {
      href: "https://gaboncultureurbaine.com/",
      label: "Visiter la plateforme",
      kind: "railway",
    },
    color: { from: "#20d0e0", to: "#10e0b0", solid: "#22d3ee", rainbow: "#f35831" },
  },
]

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug)

export const projectGradient = (project: Project) =>
  `linear-gradient(90deg, ${project.color.from}, ${project.color.to})`

export const allTechs = Array.from(
  new Set(projects.flatMap((project) => project.techs))
)
