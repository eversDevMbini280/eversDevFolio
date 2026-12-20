"use client"

import { useState } from "react"
import { BrandIcon } from "@/components/brand-icon"
import { TechCard } from "@/components/skill-cards"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

/** Dossier animé : on voit les logos qui dépassent, un clic ouvre la liste (un élément sous l'autre). */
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
        className="folder-tile group flex min-h-[13rem] w-full flex-col items-center justify-center rounded-2xl border border-border bg-card px-5 py-6 text-center shadow-soft outline-none transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/30 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <span className="folder" aria-hidden>
          <span className="folder-back" />
          <span className="folder-icons">
            {items.slice(0, 4).map((logo, i) => (
              <span key={logo} className="folder-icon" style={{ ["--i" as string]: i }}>
                <BrandIcon name={logo} className="h-5 w-5 text-foreground" />
              </span>
            ))}
          </span>
          <span className="folder-front" />
        </span>
        <span className="mt-4 font-pixel text-base leading-snug">{title}</span>
        <span className="mt-1.5 text-xs text-muted-foreground">
          {items.length} éléments · <span className="brand-text">Ouvrir</span>
        </span>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-pixel">{title}</DialogTitle>
            <DialogDescription>{description ?? "Mon niveau sur chacune de ces technologies."}</DialogDescription>
          </DialogHeader>
          <div className="flex max-h-[60vh] flex-col gap-3 overflow-y-auto pr-1">
            {items.map((logo) => (
              <TechCard key={logo} logo={logo} instant />
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
