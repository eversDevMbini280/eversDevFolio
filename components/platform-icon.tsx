import { BrandIcon } from "@/components/brand-icon"
import type { ProjectLink } from "@/lib/projects"

export function PlatformIcon({
  kind,
  className = "h-5 w-5",
}: {
  kind: ProjectLink["kind"]
  className?: string
}) {
  return <BrandIcon name={kind} className={className} />
}

export const platformName = (kind: ProjectLink["kind"]) =>
  kind === "github" ? "GitHub" : kind === "render" ? "Render" : "Railway"
