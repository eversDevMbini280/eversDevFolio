"use client"

import { useEffect, useState } from "react"

/** Nombre d'années complètes écoulées depuis une date (AAAA-MM-JJ). */
function fullYearsSince(iso: string, now = new Date()) {
  const [y, m, d] = iso.split("-").map(Number)
  let years = now.getFullYear() - y
  if (now.getMonth() + 1 < m || (now.getMonth() + 1 === m && now.getDate() < d)) years -= 1
  return Math.max(years, 0)
}

/** Affiche « moins d'un an », « 1 an », « 2 ans »… et se met à jour tout seul chaque année. */
export function YearsSince({ date }: { date: string }) {
  const [years, setYears] = useState(() => fullYearsSince(date))
  useEffect(() => setYears(fullYearsSince(date)), [date])
  if (years < 1) return <>moins d&apos;un an</>
  return (
    <>
      {years} {years === 1 ? "an" : "ans"}
    </>
  )
}
