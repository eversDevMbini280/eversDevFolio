"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

type Design = { src: string; title: string; description: string; w: number; h: number }

const DESIGNS: Design[] = [
  {
    src: "/designs/mupunu-logo.jpg",
    title: "Logo MUPUNU InformatiX",
    description: "Le logo de ma future entreprise, que j'utilise déjà pour ma page et mes projets.",
    w: 1300,
    h: 1300,
  },
  {
    src: "/designs/banniere-mupunu.jpg",
    title: "Bannière LinkedIn et Facebook",
    description: "Bannière créée pour mon profil LinkedIn et ma page Facebook, aux couleurs de MUPUNU InformatiX.",
    w: 940,
    h: 348,
  },
  {
    src: "/designs/omias-logo.jpg",
    title: "Proposition de logo, OMIAS Leadership Group",
    description: "Proposition de logo réalisée pour l'entreprise OMIAS Group.",
    w: 1300,
    h: 1300,
  },
  {
    src: "/designs/fibec-seminaire.jpg",
    title: "Affiche de séminaire, FIBEC",
    description: "Affiche du séminaire de formation sur l'organisation d'une mission d'audit interne.",
    w: 1300,
    h: 1625,
  },
  {
    src: "/designs/cours-domicile.jpg",
    title: "Affiche de cours à domicile",
    description:
      "J'ai toujours été bon en maths, j'ai donc donné des cours. J'ai créé cette affiche pour faire ma promotion.",
    w: 1273,
    h: 1800,
  },
  {
    src: "/designs/affiche-djenno.jpg",
    title: "Visuel de campagne, Dr. Radegonde Djenno",
    description:
      "Proposition de visuel pour la candidate au deuxième siège du 2e arrondissement de Libreville, aux élections législatives d'août 2025.",
    w: 1272,
    h: 1800,
  },
]

/** Galerie en colonnes : chaque création garde ses proportions, un clic l'agrandit. */
export function DesignGallery() {
  const [open, setOpen] = useState<Design | null>(null)
  return (
    <>
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {DESIGNS.map((d) => (
          <figure
            key={d.src}
            className="break-inside-avoid card-tint overflow-hidden rounded-xl border border-border bg-card transition-colors duration-300 hover:border-foreground/30"
          >
            <button
              type="button"
              onClick={() => setOpen(d)}
              className="group block w-full overflow-hidden bg-black text-left outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Agrandir : ${d.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={d.src}
                alt={d.title}
                width={d.w}
                height={d.h}
                loading="lazy"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="px-4 py-3.5">
              <p className="font-pixel text-[0.95rem] leading-snug">{d.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{d.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog open={!!open} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent className="max-h-[92vh] max-w-3xl overflow-y-auto">
          {open && (
            <>
              <DialogHeader>
                <DialogTitle className="font-pixel">{open.title}</DialogTitle>
                <DialogDescription>{open.description}</DialogDescription>
              </DialogHeader>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={open.src} alt={open.title} className="h-auto w-full rounded-lg" />
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
