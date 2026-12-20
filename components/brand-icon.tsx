import {
  siClaudecode,
  siCss,
  siDjango,
  siFigma,
  siGit,
  siGithub,
  siGmail,
  siGooglegemini,
  siHtml5,
  siJsonwebtokens,
  siMysql,
  siNextdotjs,
  siPinterest,
  siPostgresql,
  siPython,
  siRailway,
  siRender,
  siSqlite,
  siVercel,
  type SimpleIcon,
} from "simple-icons"
import { KeyRound } from "lucide-react"
import { cn } from "@/lib/utils"

/** Vrais logos (Simple Icons). Les marques presque noires prennent la couleur du texte pour rester visibles en mode sombre. */
const ICONS: Record<string, SimpleIcon> = {
  python: siPython,
  django: siDjango,
  postgresql: siPostgresql,
  mysql: siMysql,
  sqlite: siSqlite,
  git: siGit,
  github: siGithub,
  vercel: siVercel,
  render: siRender,
  railway: siRailway,
  gmail: siGmail,
  jwt: siJsonwebtokens,
  html: siHtml5,
  css: siCss,
  nextjs: siNextdotjs,
  figma: siFigma,
  pinterest: siPinterest,
  claude: siClaudecode,
  gemini: siGooglegemini,
}

function isDark(hex: string) {
  const n = parseInt(hex, 16)
  const luminance = (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255
  return luminance < 0.3
}

export const brandLabels: Record<string, string> = {
  python: "Python",
  django: "Django",
  drf: "Django REST",
  postgresql: "PostgreSQL",
  mysql: "MySQL",
  sqlite: "SQLite",
  git: "Git",
  github: "GitHub",
  vercel: "Vercel",
  render: "Render",
  railway: "Railway",
  gmail: "Gmail",
  jwt: "JWT",
  oauth: "OAuth",
  html: "HTML",
  css: "CSS",
  nextjs: "Next.js",
  figma: "Figma",
  canva: "Canva",
  pinterest: "Pinterest",
  claude: "Claude Code",
  gemini: "Gemini",
  codex: "Codex",
}

export function BrandIcon({ name, className = "h-6 w-6" }: { name: string; className?: string }) {
  const label = brandLabels[name] ?? name

  if (name === "drf") {
    return (
      <svg viewBox="0 0 24 24" role="img" aria-label={label} className={className}>
        <title>{label}</title>
        <path d={siDjango.path} fill="#A30000" />
      </svg>
    )
  }
  if (name === "oauth") {
    return <KeyRound aria-label={label} className={cn(className, "text-[#EB5424]")} />
  }
  if (name === "canva") {
    return (
      <svg viewBox="0 0 24 24" role="img" aria-label={label} className={className}>
        <title>{label}</title>
        <defs>
          <linearGradient id="canva-g" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#00C4CC" />
            <stop offset="1" stopColor="#7D2AE8" />
          </linearGradient>
        </defs>
        <circle cx="12" cy="12" r="11" fill="url(#canva-g)" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="12" fontWeight="700" fontFamily="Arial, sans-serif" fill="#fff">
          C
        </text>
      </svg>
    )
  }
  if (name === "codex") {
    return (
      <svg viewBox="0 0 24 24" role="img" aria-label={label} className={className}>
        <title>{label}</title>
        <rect x="1" y="1" width="22" height="22" rx="6" className="fill-foreground" />
        <path d="M7 8.5 11 12l-4 3.5M12.5 16H17" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="stroke-background" />
      </svg>
    )
  }

  const icon = ICONS[name]
  if (!icon) return null
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label={label} className={className}>
      <title>{label}</title>
      <path d={icon.path} fill={isDark(icon.hex) ? "currentColor" : `#${icon.hex}`} />
    </svg>
  )
}
