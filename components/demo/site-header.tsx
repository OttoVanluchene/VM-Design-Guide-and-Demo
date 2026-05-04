"use client"

import Link from "next/link"

import { ThemeToggle } from "@/components/demo/theme-toggle"

const navLinkClass =
  "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/80 backdrop-blur-md supports-backdrop-filter:bg-background/70">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4">
        <div className="flex min-w-0 items-center gap-6">
          <Link
            href="/"
            className="truncate font-heading text-sm font-semibold text-foreground"
          >
            VM Design Guide
          </Link>
          <nav className="hidden items-center gap-5 sm:flex" aria-label="Main">
            <Link href="/" className={navLinkClass}>
              Components
            </Link>
            <Link href="/demo/ecommerce" className={navLinkClass}>
              Store demo
            </Link>
            <Link href="/style" className={navLinkClass}>
              Style &amp; layout
            </Link>
          </nav>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
