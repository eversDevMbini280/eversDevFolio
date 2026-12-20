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
}

export function Glows({ variant = "a" }: { variant?: "a" | "b" }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {SPOTS[variant].map((spot, i) => (
        <div
          key={i}
          className={`anim-glow absolute rounded-full opacity-[0.10] blur-3xl dark:opacity-[0.16] ${spot.cls}`}
          style={{ backgroundColor: spot.c, animationDelay: spot.delay }}
        />
      ))}
    </div>
  )
}
