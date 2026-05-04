import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

export function HeroSection() {
  return (
    <section
      className="border-b border-border bg-secondary/40 py-16 sm:py-20"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <Badge variant="secondary" className="mb-4">
          Design system
        </Badge>
        <h1
          id="hero-heading"
          className="font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
        >
          One source of truth for product UI
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          The VM Design Guide is the canonical kit for upcoming Next.js apps:
          shadcn primitives on Base UI, Tailwind v4, and brand tokens you can
          trust in light and dark mode.
        </p>
        <ul className="mt-6 flex flex-col gap-2 text-sm text-foreground sm:max-w-xl">
          <li className="flex gap-2">
            <span className="text-accent" aria-hidden>
              ·
            </span>
            <span>
              Accessible patterns and focus states out of the box — no
              one-off overrides in vendor components.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent" aria-hidden>
              ·
            </span>
            <span>
              Navy primary and coral accent expressed as semantic tokens, so
              apps stay on-brand as they grow.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="text-accent" aria-hidden>
              ·
            </span>
            <span>
              Developers copy patterns from this site; stakeholders see exactly
              what ships.
            </span>
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="#component-showcase"
            className={cn(buttonVariants())}
          >
            Browse component demos
          </Link>
          <Link
            href="#theme-tokens"
            className={cn(buttonVariants({ variant: "outline" }))}
          >
            View theme tokens
          </Link>
        </div>
      </div>
    </section>
  )
}
