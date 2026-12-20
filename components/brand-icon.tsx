import {
  siClaudecode,
  siCss,
  siDjango,
  siFastapi,
  siFigma,
  siGit,
  siGitlab,
  siGithub,
  siGooglegemini,
  siHtml5,
  siJsonwebtokens,
  siMysql,
  siNeon,
  siNextdotjs,
  siPinterest,
  siPostgresql,
  siPython,
  siQwen,
  siRailway,
  siRender,
  siSqlite,
  siVercel,
  type SimpleIcon,
} from "simple-icons"
import { KeyRound, ScrollText, UserCheck } from "lucide-react"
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
  fastapi: siFastapi,
  gitlab: siGitlab,
  neon: siNeon,
  jwt: siJsonwebtokens,
  html: siHtml5,
  css: siCss,
  nextjs: siNextdotjs,
  figma: siFigma,
  pinterest: siPinterest,
  claude: siClaudecode,
  gemini: siGooglegemini,
  qwen: siQwen,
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
  fastapi: "FastAPI",
  gitlab: "GitLab",
  neon: "Neon",
  jwt: "JWT",
  oauth: "OAuth",
  session: "Sessions",
  html: "HTML",
  css: "CSS",
  nextjs: "Next.js",
  figma: "Figma",
  canva: "Canva",
  pinterest: "Pinterest",
  claude: "Claude Code",
  gemini: "Gemini",
  codex: "Codex",
  qwen: "Qwen",
  prompt: "Prompt engineering",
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
  if (name === "gmail") {
    return (
      <svg viewBox="0 0 48 48" role="img" aria-label={label} className={className}>
        <title>{label}</title>
        <path fill="#4caf50" d="M45 16.2l-5 2.75-5 4.75L35 40h7c1.657 0 3-1.343 3-3V16.2z" />
        <path fill="#1e88e5" d="M3 16.2l3.614 1.71L13 23.7V40H6c-1.657 0-3-1.343-3-3V16.2z" />
        <polygon fill="#e53935" points="35,11.2 24,19.45 13,11.2 12,17 13,23.7 24,31.95 35,23.7 36,17" />
        <path fill="#c62828" d="M3 12.298V16.2l10 7.5V11.2L9.876 8.859C9.132 8.301 8.228 8 7.298 8 4.924 8 3 9.924 3 12.298z" />
        <path fill="#fbc02d" d="M45 12.298V16.2l-10 7.5V11.2l3.124-2.341C38.868 8.301 39.772 8 40.702 8 43.076 8 45 9.924 45 12.298z" />
      </svg>
    )
  }
  if (name === "oauth") {
    return <KeyRound aria-label={label} className={cn(className, "text-[#EB5424]")} />
  }
  if (name === "session") {
    return <UserCheck aria-label={label} className={cn(className, "text-[#3b9ae1]")} />
  }
  if (name === "prompt") {
    return <ScrollText aria-label={label} className={cn(className, "text-[#b060d0]")} />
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
