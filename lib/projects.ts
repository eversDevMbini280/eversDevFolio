export type ProjectLink = {
  href: string
  label: string
  kind: "github" | "render" | "railway"
}

export type ProjectDownload = {
  system: "Ubuntu" | "Windows" | "Mac"
  href: string
  /** Version, poids, ce qu'il faut savoir. */
  note: string
  /** Mac : le fichier pour les puces Intel, `href` étant celui des puces Apple. */
  intel?: string
  intelNote?: string
  /** Vrai tant que de vraies personnes ne l'ont pas essayé. */
  beta?: boolean
  /** Étapes après le téléchargement ; une commande s'affiche avec un bouton Copier. */
  install: { intro: string; steps: { title: string; text?: string; command?: string }[] }
}

export type Project = {
  slug: string
  name: string
  alt: string
  image: string
  description: string
  techs: string[]
  /** Absent quand le projet n'a pas de page publique (outil privé). */
  link?: ProjectLink
  /** Logiciel à installer : un fichier par système. */
  downloads?: ProjectDownload[]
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
    color: { from: "#e830c8", to: "#b060d0", solid: "#e830c8", rainbow: "#22c55e" },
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
    color: { from: "#b060d0", to: "#7090e0", solid: "#b060d0", rainbow: "#78db43" },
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
    color: { from: "#7090e0", to: "#20d0e0", solid: "#5b8def", rainbow: "#bece27" },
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
    color: { from: "#20d0e0", to: "#10e0b0", solid: "#22d3ee", rainbow: "#f59e0b" },
  },
  {
    slug: "wedding241",
    name: "Wedding241",
    alt: "Wedding241, plateforme de gestion de mariage",
    image: "/wedding241.jpg",
    description:
      "Plateforme de gestion de mariage : invités, billets avec QR code, programme et site public pour les mariés. Elle est en cours d'évolution vers Diwel, une offre pour plusieurs organisateurs.",
    techs: ["Next.js", "FastApi", "PostgreSQL", "Git"],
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
    color: { from: "#5b7cff", to: "#1f2f9c", solid: "#4a68f0", rainbow: "#f67c18" },
  },
  {
    slug: "veriforma",
    name: "veriForma",
    alt: "veriForma, page des statistiques",
    image: "/veriforma.jpg",
    description:
      "Outil sur mesure, développé pour une seule entreprise, qui gère les apprenants, émet des certificats et des attestations de formation et permet de les vérifier publiquement par QR code.",
    techs: ["Next.js", "FastApi", "PostgreSQL", "Git"],
    kind: "Outil sur mesure pour une entreprise (Next.js + FastAPI)",
    purpose:
      "veriForma est un outil développé spécialement pour une seule entreprise. Il lui permet d'émettre ses certificats et attestations de formation, chacun avec un QR code, puis de les faire vérifier par n'importe qui : en scannant le QR code, on voit tout de suite si le document est valide, bientôt expiré, expiré ou retiré. L'équipe suit son activité depuis un tableau de bord avec des statistiques.",
    features: [
      { title: "Tableau de bord et statistiques", text: "Nombre de personnes formées, activité du mois, répartition des documents valides, bientôt expirés et expirés, et courbe des six derniers mois, avec un filtre par période." },
      { title: "Certificats et attestations", text: "Création des documents avec la photo de l'apprenant, la formation, les dates et le formateur, puis téléchargement du QR code de chacun." },
      { title: "Vérification publique", text: "Une page publique, ouverte en scannant le QR code, qui affiche l'état du document. Un document retiré affiche « Document retiré »." },
      { title: "Entreprises, centres et utilisateurs", text: "Gestion des entreprises, des centres de formation et des utilisateurs, avec trois rôles (super administrateur, administrateur, utilisateur) et un périmètre d'accès pour chacun." },
      { title: "Import CSV et Excel", text: "Ajout de nombreux apprenants en une seule fois à partir d'un fichier." },
      { title: "Archivage sans risque", text: "Une suppression place d'abord l'élément dans les archives, où il reste restaurable pendant 30 jours. Passé ce délai, il est purgé automatiquement." },
      { title: "Confort d'utilisation", text: "Mode clair et sombre, réinitialisation du mot de passe par e-mail, pages d'erreur dédiées, et messages clairs en cas de coupure ou de connexion lente." },
    ],
    howTo: [
      { title: "Pour l'équipe", steps: ["Se connecter à la plateforme.", "Créer un certificat ou une attestation, ou importer une liste d'apprenants.", "Télécharger le QR code et l'ajouter au document.", "Suivre l'activité depuis la page des statistiques."] },
      { title: "Pour une personne qui vérifie", steps: ["Scanner le QR code du document avec son téléphone.", "Lire l'état affiché : valide, bientôt expiré, expiré ou retiré."] },
    ],
    stack: [
      { label: "Interface", value: "Next.js 16, React 19, TypeScript et Tailwind CSS, avec des graphiques Recharts" },
      { label: "API", value: "FastAPI (Python) avec SQLAlchemy asynchrone et migrations Alembic" },
      { label: "Base de données", value: "PostgreSQL, hébergée sur Neon" },
      { label: "Connexion", value: "JWT dans un cookie HttpOnly, avec rôles et périmètres d'accès" },
      { label: "Fichiers et e-mails", value: "Cloudinary pour les photos et logos, Resend pour les e-mails" },
      { label: "Déploiement", value: "Render : un service pour l'API, un pour le site et une tâche planifiée pour la purge quotidienne" },
    ],
    color: { from: "#a3e635", to: "#4d9a12", solid: "#84cc16", rainbow: "#f45e2b" },
  },
  {
    slug: "paig",
    name: "PAIG",
    alt: "PAIG, orchestrateur d'IA en mode vocal",
    image: "/paig.jpg",
    description:
      "Orchestrateur d'IA : une assistante qui répond seule, ou qui s'appuie sur une équipe d'IA hiérarchisée pour les travaux précis, avec connexions à des outils externes et mode vocal.",
    techs: ["Next.js", "FastApi", "PostgreSQL", "Git"],
    kind: "Orchestrateur d'IA (Next.js + FastAPI)",
    purpose:
      "PAIG (Personal AI Guide) est une assistante d'IA personnelle. Par défaut, elle répond seule et en direct. Pour un travail précis, elle confie les tâches à une équipe d'IA organisée en départements, avec des managers et des workers, que l'on construit soi-même. Elle peut aussi utiliser des outils externes, mais demande l'accord de l'utilisateur avant toute action sensible.",
    features: [
      { title: "Conversation", text: "Discussion avec PAIG, historique des conversations rangé par date et recherche dans la barre latérale." },
      { title: "Équipe d'IA hiérarchisée", text: "Création de l'équipe sous forme d'arbre : départements, managers et workers, chacun avec son rôle, ses compétences, ses instructions et son modèle d'IA." },
      { title: "Vue « système solaire »", text: "Une vue animée où PAIG est le soleil, les départements sont en orbite, et chaque demande fait réagir les IA au travail en direct." },
      { title: "Connexions à des outils (MCP)", text: "Branchement d'outils externes. Chaque IA n'a accès qu'aux outils autorisés, et les actions qui modifient quelque chose demandent l'accord de l'utilisateur." },
      { title: "Mode vocal", text: "On parle à PAIG avec un mot d'éveil, « PAIG », détecté directement sur l'ordinateur, et elle répond à voix haute." },
      { title: "Compétences importées", text: "Ajout de documents (Word, PDF, texte, code) aux compétences d'une IA de l'équipe." },
      { title: "Fournisseurs d'IA au choix", text: "Chaque IA peut utiliser un fournisseur et un modèle différents. Les clés sont stockées chiffrées." },
    ],
    howTo: [
      { title: "Au quotidien", steps: ["Créer son compte et se connecter.", "Écrire ou parler à PAIG dans la conversation.", "Autoriser ou refuser les actions sensibles quand elle le demande."] },
      { title: "Pour configurer son équipe", steps: ["Ouvrir la page Équipe dans les paramètres.", "Ajouter des départements, des managers et des workers.", "Choisir pour chacun un fournisseur d'IA et un modèle, puis ajouter des compétences.", "Connecter des outils et choisir ceux que chaque IA peut utiliser."] },
    ],
    stack: [
      { label: "Interface", value: "Next.js et React, avec un fond animé et une vue d'équipe interactive" },
      { label: "API", value: "FastAPI (Python) avec SQLAlchemy asynchrone et migrations Alembic" },
      { label: "Base de données", value: "PostgreSQL" },
      { label: "Connexion", value: "JWT avec renouvellement des jetons, clés d'API personnelles et chiffrement AES-256-GCM des clés enregistrées" },
      { label: "Outils", value: "Protocole MCP en HTTP ou SSE, avec OAuth, validation DNS et limitation du nombre de requêtes" },
      { label: "Voix", value: "Détection du mot d'éveil avec Vosk, sur l'ordinateur et sans Internet" },
      { label: "Déploiement", value: "Docker, avec une intégration continue prévue" },
    ],
    color: { from: "#a855f7", to: "#f43f5e", solid: "#a855f7", rainbow: "#ef4444" },
  },
  {
    slug: "screenric",
    name: "ScreenRic",
    alt: "ScreenRic, l'éditeur vidéo avec un bandeau d'interview",
    image: "/screenric.png",
    description:
      "Logiciel de bureau léger qui enregistre l'écran avec la voix et le son du PC, puis permet de monter la vidéo au même endroit : coupes, textes, transitions et export.",
    techs: ["Python", "Qt", "FFmpeg", "Git"],
    link: {
      href: "https://github.com/eversDevMbini280/ScreenRic",
      label: "Voir sur GitHub",
      kind: "github",
    },
    downloads: [
      {
        system: "Ubuntu",
        href: "https://github.com/eversDevMbini280/ScreenRic/releases/latest/download/ScreenRic-Ubuntu.deb",
        note: "Gratuit et open source. Pour Ubuntu 26.04, environ 6 Mo.",
        install: {
          intro: "Une fois le fichier téléchargé, ouvre un terminal (Ctrl + Alt + T) et tape ces commandes, une par une.",
          steps: [
            { title: "Aller dans le dossier Téléchargements", command: 'cd "$(xdg-user-dir DOWNLOAD)"' },
            { title: "Installer ScreenRic", text: "Ubuntu demande le mot de passe de l'ordinateur, puis ajoute tout seul ce qui manque.", command: "sudo apt install ./ScreenRic-Ubuntu.deb" },
            { title: "Lancer ScreenRic", text: "Il se trouve aussi dans la liste des applications. Les nouvelles versions arrivent ensuite avec les mises à jour d'Ubuntu.", command: "screenric" },
            { title: "Le désinstaller, si besoin", text: "Les vidéos enregistrées ne sont pas supprimées.", command: "sudo apt remove screenric" },
          ],
        },
      },
      {
        system: "Windows",
        href: "https://github.com/eversDevMbini280/ScreenRic/releases/latest/download/ScreenRic-Windows.exe",
        note: "Gratuit et open source. Version de test pour Windows 10 et 11, environ 85 Mo.",
        beta: true,
        install: {
          intro: "Rien à taper : tout se fait à la souris.",
          steps: [
            { title: "Ouvrir le fichier ScreenRic-Windows.exe" },
            { title: "Passer l'avertissement bleu de Windows", text: "Il apparaît parce que l'application est nouvelle : elle est signée MUPUNU InformatiX, mais Microsoft ne connaît pas encore cette signature. Cliquer sur « Informations complémentaires », puis « Exécuter quand même »." },
            { title: "Suivre l'installation", text: "ScreenRic apparaît ensuite dans le menu Démarrer. Quand une nouvelle version sort, un bouton « Mettre à jour » s'affiche dans l'application." },
            { title: "Le désinstaller, si besoin", text: "Paramètres, Applications, ScreenRic, Désinstaller. Les vidéos enregistrées ne sont pas supprimées." },
          ],
        },
      },
      {
        system: "Mac",
        href: "https://github.com/eversDevMbini280/ScreenRic/releases/latest/download/ScreenRic-Mac-Apple.dmg",
        intel: "https://github.com/eversDevMbini280/ScreenRic/releases/latest/download/ScreenRic-Mac-Intel.dmg",
        note: "Gratuit et open source. Version de test pour les Mac à puce Apple (M1 et plus récents), environ 92 Mo.",
        intelNote: "Gratuit et open source. Version de test pour les Mac à puce Intel, environ 105 Mo.",
        beta: true,
        install: {
          intro: "Rien à taper : tout se fait à la souris. Pour connaître la puce du Mac : menu Pomme, puis « À propos de ce Mac ».",
          steps: [
            { title: "Ouvrir le fichier .dmg et glisser ScreenRic dans Applications" },
            { title: "Ouvrir ScreenRic une première fois", text: "Le Mac refuse, car Apple ne connaît pas la signature MUPUNU InformatiX. Aller dans Réglages Système, Confidentialité et sécurité, puis cliquer sur « Ouvrir quand même »." },
            { title: "Autoriser l'enregistrement de l'écran", text: "Le Mac le demande au premier enregistrement. Accepter, puis fermer et rouvrir ScreenRic." },
            { title: "À savoir", text: "Sur Mac, le micro s'enregistre, mais pas le son de l'ordinateur : le système ne le permet pas." },
          ],
        },
      },
    ],
    kind: "Logiciel de bureau (Python + Qt)",
    purpose:
      "ScreenRic est né d'une frustration : sur Ubuntu, le son se perdait pendant l'enregistrement de l'écran. Il garde la voix et le son du PC sur deux pistes séparées, pour baisser la musique sans toucher à la voix. Il sert à faire des démonstrations, des tutoriels, des cours ou des vidéos pour les réseaux sociaux, sans compte, sans filigrane et sans rien envoyer sur Internet.",
    features: [
      { title: "Écran, fenêtre ou zone", text: "On filme tout l'écran, une seule fenêtre ou la zone que l'on trace, en 16:9, 9:16 ou carré. La webcam peut s'afficher dans une bulle." },
      { title: "Deux pistes de son", text: "Le micro et le son du PC sont enregistrés à part. Chacun a son volume et ses fondus, et la voix se nettoie en un clic." },
      { title: "Montage intégré", text: "Couper, supprimer, déplacer, annuler, ajouter de la musique, des photos ou d'autres vidéos. L'enregistrement d'origine n'est jamais modifié." },
      { title: "Textes et étiquettes", text: "44 styles de texte, 31 étiquettes prêtes, 27 animations et 110 polices. On clique sur un texte dans la vidéo pour le déplacer ou l'agrandir." },
      { title: "Bandeaux d'interview", text: "14 modèles animés pour présenter une personne avec son nom et sa fonction, comme à la télévision." },
      { title: "66 transitions", text: "Chaque transition s'anime dans sa vignette : on voit l'effet avant de le choisir, et l'export est identique à l'aperçu." },
      { title: "Montage sur le rythme", text: "ScreenRic repère les battements de la musique et cale les coupes dessus." },
      { title: "Export", text: "Vidéo MP4 en taille d'origine, en Full HD ou en vertical 9:16 pour les réseaux sociaux." },
    ],
    howTo: [
      { title: "Installer", steps: ["Télécharger le fichier : le site reconnaît le système de l'ordinateur.", "Suivre les étapes de la section Installation.", "Chercher « ScreenRic » dans les applications."] },
      { title: "Enregistrer et monter", steps: ["Choisir l'écran, une fenêtre ou une zone, puis le micro et le son du PC.", "Cliquer sur Enregistrer, puis arrêter depuis la petite barre flottante.", "Ouvrir la vidéo, couper, ajouter textes et transitions.", "Cliquer sur Exporter pour obtenir le fichier MP4."] },
    ],
    stack: [
      { label: "Langage et interface", value: "Python et Qt (PySide6)" },
      { label: "Capture", value: "PipeWire et GStreamer sur Ubuntu (Wayland), FFmpeg sur Windows et Mac" },
      { label: "Montage et export", value: "FFmpeg ; l'aperçu et l'export partagent le même code de dessin" },
      { label: "Son", value: "NumPy pour repérer le rythme de la musique" },
      { label: "Qualité", value: "Tests automatiques sur GitHub, et paquet Ubuntu vérifié sur un système neuf" },
      { label: "Systèmes", value: "Ubuntu 26.04 ; Windows et Mac en version de test" },
      { label: "Licence", value: "MIT, code ouvert aux contributions" },
    ],
    color: { from: "#ff7a45", to: "#f0338f", solid: "#ff5a5f", rainbow: "#ec4899" },
  },
]

export const getProject = (slug: string) =>
  projects.find((project) => project.slug === slug)

export const projectGradient = (project: Project) =>
  `linear-gradient(90deg, ${project.color.from}, ${project.color.to})`

export const allTechs = Array.from(
  new Set(projects.flatMap((project) => project.techs))
)
