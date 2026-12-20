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
  /** Nature du projet (affichée dans la fiche). */
  kind: string
  /** À quoi sert le projet, pour qui. */
  purpose: string
  /** Principales fonctionnalités. */
  features: { title: string; text: string }[]
  /** Comment l'utiliser, étape par étape. */
  howTo: { title: string; steps: string[] }[]
  /** Ce qu'il y a sous le capot. */
  stack: { label: string; value: string }[]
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
    kind: "API back-end (Django REST)",
    purpose:
      "MyAppBirthday sert à organiser une fête d'anniversaire sans tableur ni messages dispersés. Chaque invité s'inscrit lui-même, reçoit automatiquement un billet numéroté et un e-mail de confirmation. L'organisateur retrouve tous les inscrits au même endroit, et lui seul peut les gérer.",
    features: [
      { title: "Inscription ouverte aux invités", text: "N'importe quel invité peut s'inscrire sans compte : nom, prénom, âge, adresse, téléphone et e-mail. Le téléphone et l'e-mail sont uniques, donc pas de doublon." },
      { title: "Billet généré automatiquement", text: "À chaque inscription, un billet est créé et rattaché à l'invité, avec son numéro. Tout se fait dans une seule transaction : si le billet échoue, l'inscription est annulée." },
      { title: "E-mail de confirmation", text: "L'invité reçoit un message avec ses informations et son numéro de billet, envoyé depuis un compte Gmail via l'API Gmail." },
      { title: "Espace organisateur protégé", text: "Seul un administrateur authentifié peut consulter, modifier ou supprimer les invités et les billets. L'accès se fait par jeton JWT." },
    ],
    howTo: [
      { title: "Pour un invité", steps: ["Remplir le formulaire d'inscription à la fête.", "Recevoir l'e-mail de confirmation avec son numéro de billet.", "Présenter ce numéro le jour de la fête."] },
      { title: "Pour l'organisateur", steps: ["Se connecter pour obtenir un jeton d'accès.", "Consulter la liste des invités et des billets.", "Corriger une inscription ou retirer un invité si besoin."] },
    ],
    stack: [
      { label: "Langage et framework", value: "Python, Django 5 et Django REST Framework" },
      { label: "Authentification", value: "JWT (SimpleJWT) avec permissions d'administrateur sur mesure" },
      { label: "E-mails", value: "API Gmail avec OAuth 2.0" },
      { label: "Architecture", value: "API REST : invités, billets et administrateurs (routes /invites, /billets, /admin)" },
    ],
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
    kind: "Application web monolithique (Django)",
    purpose:
      "gestPloided aide une entreprise à organiser ses équipes : on crée l'entreprise, ses services et ses employés au même endroit. Le directeur des ressources humaines (DRH) s'inscrit, déclare son entreprise et gère ensuite le personnel de chaque service.",
    features: [
      { title: "Inscription d'un DRH", text: "Le DRH crée son compte et il est connecté tout de suite. Son rôle et son poste sont renseignés automatiquement." },
      { title: "Fiche entreprise complète", text: "Nom, adresse, forme juridique (SARL, SA, SAS…), secteur d'activité, effectif, coordonnées. Elle se modifie ou se supprime depuis le profil." },
      { title: "Services créés d'office", text: "Selon le secteur choisi (industrie, services, commerce, agriculture, BTP), les services habituels sont créés automatiquement, avec RH, comptabilité, direction et juridique pour tous." },
      { title: "Budget et objectifs par service", text: "Chaque service a son numéro, son e-mail, son budget annuel et ses objectifs, modifiables à tout moment." },
      { title: "Gestion des employés", text: "Ajout, modification et suppression d'un employé avec son poste, son service, son contact et son salaire, depuis une liste unique." },
    ],
    howTo: [
      { title: "Premiers pas", steps: ["Ouvrir la plateforme et créer un compte DRH.", "Renseigner l'entreprise : le secteur d'activité fait apparaître les services adaptés.", "Compléter chaque service avec son budget et ses objectifs."] },
      { title: "Au quotidien", steps: ["Ajouter les employés et les rattacher à un service.", "Retrouver et mettre à jour leurs informations depuis la liste du personnel.", "Se déconnecter en fin de session."] },
    ],
    stack: [
      { label: "Langage et framework", value: "Python et Django 5 (pages générées côté serveur)" },
      { label: "Base de données", value: "PostgreSQL en production, configurée par variable d'environnement" },
      { label: "Déploiement", value: "Render, avec Gunicorn et WhiteNoise pour les fichiers statiques" },
      { label: "Architecture", value: "Monolithe à deux applications, employés et entreprise, qui se déclenchent entre elles" },
    ],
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
    kind: "Boutique en ligne (Next.js + FastAPI)",
    purpose:
      "IceFripShop est une boutique de friperie en ligne pensée pour le Gabon. Le client choisit ses articles, remplit son panier et règle sa commande avec Mobile Money, sans quitter le site. Le gérant dispose de son propre tableau de bord pour tenir la boutique.",
    features: [
      { title: "Catalogue par univers", text: "Les articles sont classés en trois univers : Tendance, Essentiel et Exclusivité. Chacun a sa page." },
      { title: "Panier et favoris", text: "Le client garde ses coups de cœur et prépare sa commande à son rythme." },
      { title: "Paiement Mobile Money", text: "Au moment de finaliser, le client paie avec Airtel Money ou Moov Money. La commande se met à jour toute seule dès que le paiement est confirmé." },
      { title: "Tableau de bord du gérant", text: "Produits (avec envoi des photos), commandes, clients, messages reçus, statistiques et analyses des ventes, et réglages de la boutique." },
      { title: "Contact et aide", text: "Un formulaire de contact, une page d'aide et une page À propos pour rassurer le client." },
    ],
    howTo: [
      { title: "Pour un client", steps: ["Parcourir les articles Tendance, Essentiel et Exclusivité.", "Ajouter ses choix au panier ou aux favoris.", "Se connecter, finaliser la commande et payer par Mobile Money."] },
      { title: "Pour le gérant", steps: ["Se connecter à l'espace d'administration.", "Publier un article avec ses photos et son prix.", "Suivre les commandes, répondre aux messages et lire les statistiques."] },
    ],
    stack: [
      { label: "Interface", value: "Next.js 15, React 19, Tailwind CSS 4 et Framer Motion" },
      { label: "API", value: "FastAPI avec SQLAlchemy et migrations Alembic" },
      { label: "Données", value: "Utilisateurs, produits, commandes, paiements, messages et réglages" },
      { label: "Paiement", value: "Intégration d'un prestataire Mobile Money avec retour automatique (callback) vers la commande" },
      { label: "Déploiement", value: "Render" },
    ],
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
    kind: "Média en ligne (Next.js + FastAPI)",
    purpose:
      "Gabon Culture Urbaine est un média en ligne qui met en avant la culture urbaine gabonaise : ses artistes, ses événements et ses histoires. Les lecteurs y trouvent actualités, musique, cinéma et télévision en direct. L'équipe publie et gère tout le contenu depuis un espace d'administration.",
    features: [
      { title: "Culture urbaine", text: "Buzz, rap, Afrotcham, stories, cinéma et comédie, avec des pages dédiées aux artistes." },
      { title: "Actualités, sciences et traditions", text: "Rubriques d'actualité, de sciences et technologies, d'arts et traditions (les ethnies du Gabon) et d'entrepreneuriat avec des histoires de réussite." },
      { title: "Événements", text: "Agenda des événements à venir, avec leur page de détail." },
      { title: "Télévision en ligne", text: "Direct TV, grille des programmes de la semaine (consultable aussi en PDF) et présentateurs." },
      { title: "Recommandations croisées", text: "À la fin d'un article, le site propose des contenus proches des autres rubriques pour inviter à continuer la lecture." },
      { title: "Publicité et boutique", text: "Bannières publicitaires qui restent visibles au défilement et une boutique intégrée." },
      { title: "Espace d'administration", text: "Articles, catégories, sections, artistes, événements, vidéos, publicités et page À propos, avec un éditeur de texte riche et des statistiques." },
    ],
    howTo: [
      { title: "Pour un lecteur", steps: ["Choisir une rubrique dans la barre de navigation.", "Ouvrir un article, un artiste ou un événement.", "Suivre la Direct TV ou consulter la grille des programmes."] },
      { title: "Pour l'équipe", steps: ["Se connecter à l'espace d'administration.", "Rédiger ou modifier un article avec l'éditeur de texte riche.", "Ajouter les images et vidéos, puis publier."] },
    ],
    stack: [
      { label: "Interface", value: "Next.js, React 19 et Tailwind CSS, animations avec GSAP et Framer Motion" },
      { label: "Connexion", value: "NextAuth pour l'espace d'administration" },
      { label: "Édition", value: "Éditeurs de texte riche CKEditor et TinyMCE, avec nettoyage du HTML" },
      { label: "API", value: "FastAPI avec SQLAlchemy et migrations Alembic" },
      { label: "Déploiement", value: "Railway, avec un fichier de déploiement prévu pour Render" },
    ],
    color: { from: "#20d0e0", to: "#10e0b0", solid: "#22d3ee", rainbow: "#f35831" },
  },
  {
    slug: "wedding241",
    name: "Wedding241",
    alt: "Wedding241, plateforme de gestion de mariage",
    image: "/wedding241.jpg",
    description:
      "Plateforme de gestion de mariage : invités, billets avec QR code, programme et site public pour les mariés. Elle est en cours d'évolution vers Diwel, une offre pour plusieurs organisateurs.",
    techs: ["Next.js", "FastAPI", "PostgreSQL", "Git"],
    link: {
      href: "https://wedding241.site",
      label: "Visiter la plateforme",
      kind: "render",
    },
    kind: "Plateforme web (Next.js + FastAPI)",
    purpose:
      "Wedding241 aide un couple à organiser son mariage au même endroit : liste d'invités, billets personnalisés avec QR code, programme de la journée et petit site public pour les invités. Le jour J, l'équipe scanne les billets à l'entrée. Elle a d'abord été construite pour un couple réel, puis a évolué vers Diwel, une version pensée pour plusieurs organisateurs.",
    features: [
      { title: "Invités et billets", text: "Ajout des invités un par un ou en liste, tables, et un billet personnel par invité avec un lien unique et un QR code." },
      { title: "Envoi des billets par e-mail", text: "Envoi à un invité ou à tous en une fois, avec un modèle d'e-mail élégant aux couleurs du mariage." },
      { title: "Site public du mariage", text: "Une page d'accueil, un programme, des infos pratiques et une galerie, accessibles depuis le lien de l'invitation." },
      { title: "Scan à l'entrée", text: "Le jour J, la personne à l'accueil scanne le QR code du billet et l'arrivée est enregistrée, avec un journal des passages." },
      { title: "Espace organisateur", text: "Tableau de bord avec les statistiques des invités, édition du site public et gestion de l'équipe qui aide à organiser." },
      { title: "Forfaits et portail d'administration", text: "Trois forfaits (Essentiel, Confort, Prestige) et un portail réservé à l'équipe pour suivre les espaces, les utilisateurs et les statistiques de visites." },
    ],
    howTo: [
      { title: "Pour les mariés", steps: ["Créer son espace de mariage et choisir un forfait.", "Ajouter les invités, puis personnaliser le site public et le programme.", "Envoyer les billets par e-mail à tous les invités."] },
      { title: "Pour un invité", steps: ["Ouvrir le lien reçu dans l'invitation.", "Consulter le programme et les informations pratiques.", "Présenter le QR code du billet à l'entrée le jour J."] },
      { title: "Pour l'accueil", steps: ["Se connecter à la page de scan.", "Scanner le QR code de chaque billet.", "Voir tout de suite si l'invité est attendu."] },
    ],
    stack: [
      { label: "Interface", value: "Next.js 16, React 19 et Tailwind CSS, avec génération de billets en PDF et de QR codes" },
      { label: "API", value: "FastAPI avec SQLAlchemy et migrations Alembic, limitation du nombre de requêtes sur les routes sensibles" },
      { label: "Base de données", value: "PostgreSQL" },
      { label: "Connexion", value: "Cookies sécurisés avec jeton JWT, et double authentification (TOTP) pour le portail d'administration" },
      { label: "E-mails", value: "Resend" },
      { label: "Déploiement", value: "Render : un service pour l'API, un pour le site et un pour le portail d'administration" },
    ],
    color: { from: "#5b7cff", to: "#1f2f9c", solid: "#4a68f0", rainbow: "#e5262b" },
  },
]

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug)

export const projectGradient = (project: Project) =>
  `linear-gradient(90deg, ${project.color.from}, ${project.color.to})`

export const allTechs = Array.from(
  new Set(projects.flatMap((project) => project.techs))
)
