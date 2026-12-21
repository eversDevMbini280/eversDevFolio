/**
 * Playlist du lecteur de la page d'accueil.
 * Le son est joué par le lecteur YouTube intégré (visible, comme l'exigent les règles de YouTube).
 * `debut` : seconde de la vidéo où commence l'extrait de 59 s (0 = début de la vidéo).
 */
export type Track = {
  titre: string
  artiste: string
  videoId: string
  debut: number
  /** URL d'une pochette choisie à la main (facultatif) : prioritaire sur la recherche automatique. */
  pochette?: string
}

/** Durée de chaque extrait, en secondes. */
export const CLIP_SECONDS = 59

export const tracks: Track[] = [
  { titre: "The Rumbling", artiste: "SiM", videoId: "OBqw818mQ1E", debut: 0 },
  { titre: "Make Believe", artiste: "Juice WRLD", videoId: "nHyE_nm4d3o", debut: 0 },
  { titre: "Comme Brother", artiste: "David Okit", videoId: "696u233YhX8", debut: 0 },
  { titre: "A Good Man with a Broken Heart", artiste: "LoVibe.", videoId: "I5LKHEq2Nh8", debut: 0 },
  { titre: "IKOKU DRILL", artiste: "Mareless", videoId: "KSLoEeP7otQ", debut: 0 },
  { titre: "Headlock", artiste: "Imogen Heap", videoId: "Gb31AKjmKos", debut: 0 },
]

/** Pochette : miniature haute définition de la vidéo YouTube. */
export const coverUrl = (videoId: string, hd = true) =>
  `https://i.ytimg.com/vi/${videoId}/${hd ? "maxresdefault" : "hqdefault"}.jpg`
