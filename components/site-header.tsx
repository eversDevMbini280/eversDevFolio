"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { FileText, Github, Lock, Menu, X } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const NAV = [
  { id: "home", label: "Accueil" },
  { id: "about", label: "À Propos" },
  { id: "skills", label: "Compétences" },
  { id: "projects", label: "Projets" },
  { id: "experience", label: "Expérience" },
  { id: "contact", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const isHome = pathname === "/"
  const [active, setActive] = useState("home")
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!isHome) {
      setActive("projects")
      return
    }
    const onScroll = () => {
      const probe = window.scrollY + 140
      let current = "home"
      for (const item of NAV) {
        const el = document.getElementById(item.id)
        if (el && el.offsetTop <= probe) current = item.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [isHome])

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`)

  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Marque */}
        <Link href="/" className="group flex items-center gap-2.5" aria-label="MUPUNU InformatiX, accueil">
          <Image
            src="/mupunu-mark.png"
            alt="Logo MUPUNU InformatiX"
            width={32}
            height={32}
            className="h-8 w-8 rounded-lg object-cover transition-transform duration-500 group-hover:rotate-[8deg]"
          />
          <span className="text-[1.05rem] leading-none tracking-tight">
            MUPUNU<span className="brand-text">InformatiX</span>
          </span>
        </Link>

        {/* Navigation centrale */}
        <nav className="hidden items-center gap-6 md:flex" aria-label="Navigation principale">
          {NAV.map((item) => (
            <a
              key={item.id}
              href={href(item.id)}
              className={cn(
                "relative py-5 text-[0.95rem] transition-colors",
                active === item.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
              <span
                className={cn(
                  "absolute inset-x-0 bottom-3 h-px origin-center bg-foreground transition-transform duration-300",
                  active === item.id ? "scale-x-100" : "scale-x-0"
                )}
              />
            </a>
          ))}
        </nav>

        {/* Actions à droite : GitHub, thème, profil */}
        <div className="flex items-center gap-1.5">
          <Link
            href="https://github.com/eversDevMbini280"
            target="_blank"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground sm:inline-flex"
          >
            <Github className="h-[18px] w-[18px]" />
          </Link>
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger
              aria-label="Profil"
              className="ml-1 rounded-full outline-none ring-offset-background transition-shadow focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <span className="relative block h-9 w-9 overflow-hidden rounded-full p-[2px] brand-gradient">
                <Image
                  src="/everdev-avatar.jpg"
                  alt="Evers Darrell MBINI"
                  width={72}
                  height={72}
                  className="h-full w-full rounded-full border-2 border-background object-cover object-top"
                />
              </span>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel className="font-normal">
                <p className="text-sm font-medium">Evers Darrell MBINI</p>
                <p className="text-xs text-muted-foreground">Développeur BACKEND</p>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <a href="/cv-evers-darrell-mbini.pdf" target="_blank" rel="noreferrer">
                  <FileText className="mr-2 h-4 w-4" />
                  Mon CV
                </a>
              </DropdownMenuItem>
              <DropdownMenuItem disabled className="justify-between">
                <span className="flex items-center">
                  <Lock className="mr-2 h-4 w-4" />
                  Connexion administrateur
                </span>
                <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-muted-foreground">
                  bientôt
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <button
            type="button"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground md:hidden"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-border bg-background md:hidden" aria-label="Navigation mobile">
          <div className="mx-auto flex max-w-6xl flex-col px-5 py-2 sm:px-8">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={href(item.id)}
                onClick={() => setOpen(false)}
                className={cn(
                  "border-b border-border/60 py-3 last:border-0",
                  active === item.id ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
