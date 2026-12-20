import { SpacetimeGrid } from "@/components/spacetime-grid"

/** Taches de couleur floues (couleurs du logo), plusieurs par section, positions différentes selon la variante. */
const SPOTS: Record<string, { c: string; cls: string; delay: string }[]> = {
  a: [
    { c: "#e830c8", cls: "-top-20 left-[4%] h-72 w-[30rem]", delay: "0s" },
    { c: "#7090e0", cls: "top-1/3 right-[2%] h-80 w-[32rem]", delay: "-5s" },
    { c: "#20d0e0", cls: "bottom-[-4rem] left-[30%] h-64 w-[28rem]", delay: "-9s" },
  ],
  b: [
    { c: "#b060d0", cls: "top-[-3rem] right-[6%] h-72 w-[30rem]", delay: "-3s" },
    { c: "#20d0e0", cls: "top-1/2 left-[-4%] h-72 w-[28rem]", delay: "-7s" },
    { c: "#e830c8", cls: "bottom-[-5rem] right-[18%] h-64 w-[26rem]", delay: "-11s" },
  ],
  /* grande zone continue (accueil + à propos) */
  tall: [
    { c: "#e830c8", cls: "top-[-4rem] left-[4%] h-80 w-[32rem]", delay: "0s" },
    { c: "#7090e0", cls: "top-[12%] right-[2%] h-96 w-[34rem]", delay: "-5s" },
    { c: "#20d0e0", cls: "top-[38%] left-[-6%] h-96 w-[32rem]", delay: "-9s" },
    { c: "#b060d0", cls: "top-[58%] right-[8%] h-80 w-[30rem]", delay: "-3s" },
    { c: "#e830c8", cls: "bottom-[5rem] left-[26%] h-64 w-[28rem]", delay: "-12s" },
  ],
}

export function Glows({ variant = "a" }: { variant?: "a" | "b" | "tall" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {SPOTS[variant].map((spot, i) => (
        <div key={i} className={`anim-glow absolute ${spot.cls}`} style={{ animationDelay: spot.delay }}>
          <div
            className="absolute inset-0 rounded-full opacity-[0.10] blur-3xl dark:opacity-[0.16]"
            style={{ backgroundColor: spot.c }}
          />
          <SpacetimeGrid seed={i + 1} />
        </div>
      ))}
    </div>
  )
}
