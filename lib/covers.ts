import type { Track } from "@/lib/tracks"

/**
 * Récupère la vraie pochette d'album de chaque morceau, côté serveur (au build, puis une fois par jour).
 * Ordre : pochette fixée à la main (`pochette`) → iTunes → Deezer → null (la miniature YouTube prend le relais).
 */

const DAY = 60 * 60 * 24
const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "")

/** Le résultat doit être du bon artiste, sinon on risque une pochette sans rapport. */
const sameArtist = (found: string, wanted: string) => {
  const a = norm(found)
  const b = norm(wanted)
  return a.includes(b) || b.includes(a)
}

async function getJson(url: string): Promise<any | null> {
  try {
    const res = await fetch(url, { next: { revalidate: DAY }, signal: AbortSignal.timeout(5000) })
    return res.ok ? await res.json() : null
  } catch {
    return null
  }
}

async function fromItunes(t: Track): Promise<string | null> {
  const term = encodeURIComponent(`${t.artiste} ${t.titre}`)
  const data = await getJson(`https://itunes.apple.com/search?term=${term}&entity=song&limit=10`)
  const hit = data?.results?.find((r: any) => sameArtist(r.artistName ?? "", t.artiste))
  // artworkUrl100 existe en grand format en changeant simplement la taille dans l'URL.
  return hit?.artworkUrl100 ? String(hit.artworkUrl100).replace(/\/\d+x\d+bb\./, "/600x600bb.") : null
}

async function fromDeezer(t: Track): Promise<string | null> {
  const q = encodeURIComponent(`artist:"${t.artiste}" track:"${t.titre}"`)
  const data = await getJson(`https://api.deezer.com/search?q=${q}&limit=10`)
  const hit = data?.data?.find((r: any) => sameArtist(r.artist?.name ?? "", t.artiste))
  return hit?.album?.cover_xl ?? null
}

export async function getCovers(list: Track[]): Promise<(string | null)[]> {
  return Promise.all(
    list.map(async (t) => t.pochette ?? (await fromItunes(t)) ?? (await fromDeezer(t))),
  )
}
