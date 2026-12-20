"use client"

import { useEffect, useState } from "react"
import { BrandIcon, brandLabels } from "@/components/brand-icon"
import { LEVELS, LEVEL_WIDTH } from "@/components/skill-cards"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const BAR_MS = 1100

/** Ligne du pop-up : la barre s'allonge, puis le niveau apparaît quand elle arrive au bout. */
function TechRow({ logo, index }: { logo: string; index: number }) {
  const [go, setGo] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setGo(true), 150 + index * 200)
    return () => clearTimeout(t)
  }, [index])

  const level = LEVELS[logo] ?? "Intermédiaire"
  const width = LEVEL_WIDTH[level]

  return (
    <div className="rounded-xl border border-border bg-card px-4 py-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <BrandIcon name={logo} className="h-6 w-6 text-foreground" />
          <span className="font-pixel text-[0.95rem]">{brandLabels[logo] ?? logo}</span>
        </div>
        <span
          className="text-sm text-muted-foreground"
          style={{ opacity: go ? 1 : 0, transition: `opacity 400ms ease ${go ? BAR_MS : 0}ms` }}
        >
          {level}
        </span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
        <div
          className="h-full origin-left overflow-hidden rounded-full"
          style={{
            width: `${width}%`,
            transform: go ? "scaleX(1)" : "scaleX(0)",
            transition: `transform ${BAR_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
          }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width: `${(100 / width) * 100}%`,
              backgroundImage: "linear-gradient(90deg,#ef4444 0%,#f97316 20%,#eab308 40%,#22c55e 65%)",
            }}
          />
        </div>
      </div>
    </div>
  )
}

/** Carte rectangulaire : icône « dossier » (comme sur iPhone) à gauche, texte à droite. Un clic ouvre la liste. */
export function FolderTile({
  title,
  items,
  description,
}: {
  title: string
  items: string[]
  description?: string
}) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="folder-tile group flex w-full items-center gap-4 rounded-xl border border-border bg-card px-4 py-3.5 text-left outline-none transition-colors duration-300 hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="ios-folder" aria-hidden>
          {items.slice(0, 4).map((logo) => (
            <span key={logo} className="ios-mini">
              <BrandIcon name={logo} className="h-3.5 w-3.5 text-foreground" />
            </span>
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.98rem] leading-snug">{title}</span>
          <span className="mt-0.5 block text-xs text-muted-foreground">
            {items.length} éléments · <span className="brand-text">Ouvrir</span>
          </span>
        </span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-pixel">{title}</DialogTitle>
            <DialogDescription>{description ?? "Mon niveau sur chacune de ces technologies."}</DialogDescription>
          </DialogHeader>
          <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto pr-1">
            {items.map((logo, i) => (
              <TechRow key={logo} logo={logo} index={i} />
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
