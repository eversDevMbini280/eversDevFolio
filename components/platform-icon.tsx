import { Github } from "lucide-react"
import type { ProjectLink } from "@/lib/projects"

function Disc({
  fill,
  text,
  label,
  className,
}: {
  fill: string
  text: string
  label: string
  className?: string
}) {
  return (
    <svg className={className} viewBox="0 0 24 24" role="img" aria-label={label}>
      <title>{label}</title>
      <circle cx="12" cy="12" r="11" fill={fill} />
      <text
        x="12"
        y="16"
        textAnchor="middle"
        fontSize="12"
        fontFamily="Arial, sans-serif"
        fill={text}
        fontWeight="700"
      >
        R
      </text>
    </svg>
  )
}

export function PlatformIcon({
  kind,
  className = "h-5 w-5",
}: {
  kind: ProjectLink["kind"]
  className?: string
}) {
  if (kind === "github") return <Github className={className} />
  if (kind === "render")
    return <Disc className={className} fill="#46E3B7" text="#0b1a1a" label="Render" />
  return <Disc className={className} fill="#A855F7" text="#14051f" label="Railway" />
}

export const platformName = (kind: ProjectLink["kind"]) =>
  kind === "github" ? "GitHub" : kind === "render" ? "Render" : "Railway"
