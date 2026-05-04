const SWATCHES = [
  {
    label: "Primary",
    description: "Navy — actions, key emphasis",
    bgClass: "bg-primary",
    fgClass: "text-primary-foreground",
  },
  {
    label: "Accent",
    description: "Coral — energy, highlights",
    bgClass: "bg-accent",
    fgClass: "text-accent-foreground",
  },
  {
    label: "Secondary",
    description: "Surfaces, subtle fills",
    bgClass: "bg-secondary",
    fgClass: "text-secondary-foreground",
  },
  {
    label: "Muted",
    description: "Inactive chrome",
    bgClass: "bg-muted",
    fgClass: "text-muted-foreground",
  },
  {
    label: "Destructive",
    description: "Errors, irreversible actions",
    bgClass: "bg-destructive",
    fgClass: "text-destructive-foreground",
  },
  {
    label: "Card",
    description: "Raised panels",
    bgClass: "bg-card ring-1 ring-foreground/10",
    fgClass: "text-card-foreground",
  },
  {
    label: "Border",
    description: "Default border token",
    bgClass: "bg-background border-2 border-border",
    fgClass: "text-foreground",
  },
  {
    label: "Muted text",
    description: "Supporting copy",
    bgClass: "bg-background",
    fgClass: "text-muted-foreground",
  },
] as const

export function ThemeTokensSection() {
  return (
    <section
      id="theme-tokens"
      className="py-16 sm:py-20"
      aria-labelledby="theme-tokens-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2
          id="theme-tokens-heading"
          className="font-heading text-2xl font-semibold tracking-tight text-foreground"
        >
          Theme tokens
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Semantic colors from <code className="font-mono text-xs">globals.css</code>
          — use these classes in apps instead of hard-coded hex values.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SWATCHES.map((item) => (
            <li
              key={item.label}
              className="flex overflow-hidden rounded-xl ring-1 ring-foreground/10"
            >
              <div
                className={`w-14 shrink-0 ${item.bgClass} ${item.fgClass}`}
                aria-hidden
              />
              <div className="flex min-w-0 flex-1 flex-col justify-center bg-card px-3 py-3">
                <span className="text-sm font-medium text-card-foreground">
                  {item.label}
                </span>
                <span className="text-xs text-muted-foreground">
                  {item.description}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
