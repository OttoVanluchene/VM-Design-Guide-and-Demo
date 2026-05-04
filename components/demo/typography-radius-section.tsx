const RADII = [
  { label: "sm", className: "rounded-sm" },
  { label: "md", className: "rounded-md" },
  { label: "lg", className: "rounded-lg" },
  { label: "xl", className: "rounded-xl" },
] as const

export function TypographyRadiusSection() {
  return (
    <section
      id="typography-radius"
      className="border-t border-border bg-secondary/30 py-16 sm:py-20"
      aria-labelledby="typography-heading"
    >
      <div className="mx-auto max-w-6xl px-4">
        <h2
          id="typography-heading"
          className="font-heading text-2xl font-semibold tracking-tight text-foreground"
        >
          Typography &amp; radius
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Body copy uses the configured sans stack; code and tight UI use mono.
          Radius scale is driven by <code className="font-mono text-xs">--radius</code>.
        </p>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          <div className="space-y-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
            <h3 className="font-heading text-xl font-medium text-card-foreground">
              Type ramp
            </h3>
            <div className="space-y-4">
              <h1 className="font-heading text-3xl font-semibold text-card-foreground">
                Heading 1
              </h1>
              <h2 className="font-heading text-2xl font-semibold text-card-foreground">
                Heading 2
              </h2>
              <h3 className="font-heading text-lg font-medium text-card-foreground">
                Heading 3
              </h3>
              <p className="text-base leading-relaxed text-card-foreground">
                Body — readable line length and relaxed leading for long-form
                explanations in product surfaces.
              </p>
              <p className="text-sm text-muted-foreground">
                Muted supporting text for captions, hints, and secondary
                metadata next to primary content.
              </p>
              <p className="font-mono text-xs text-card-foreground">
                font-mono — JSON keys, CLI snippets, sample payloads
              </p>
            </div>
          </div>

          <div className="space-y-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
            <h3 className="font-heading text-xl font-medium text-card-foreground">
              Radius scale
            </h3>
            <div className="flex flex-wrap gap-3">
              {RADII.map((r) => (
                <div
                  key={r.label}
                  className={`flex h-20 w-20 flex-col items-center justify-end border border-border bg-muted p-2 ${r.className}`}
                >
                  <span className="text-[10px] font-medium text-muted-foreground">
                    {r.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
