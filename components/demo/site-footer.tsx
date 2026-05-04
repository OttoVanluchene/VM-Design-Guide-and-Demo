import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border bg-muted/40 py-10">
      <div className="mx-auto max-w-6xl px-4 text-center text-xs text-muted-foreground">
        <p>
          VM Design Guide — canonical tokens and primitives for Next.js apps.
        </p>
        <p className="mt-2">
          Press{" "}
          <kbd className="rounded-md border border-border bg-background px-1.5 py-0.5 font-mono text-[0.7rem] text-foreground">
            d
          </kbd>{" "}
          anywhere (outside fields) to toggle dark mode.{" "}
          <Link href="/style" className="text-primary underline-offset-4 hover:underline">
            Style guide
          </Link>{" "}
          is next.
        </p>
      </div>
    </footer>
  )
}
