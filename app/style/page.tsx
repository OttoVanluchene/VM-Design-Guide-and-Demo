import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { SiteHeader } from "@/components/demo/site-header"
import { SiteFooter } from "@/components/demo/site-footer"
import { cn } from "@/lib/utils"

export default function StyleLayoutPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-20">
        <h1 className="font-heading text-center text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Style &amp; layout
        </h1>
        <p className="mt-3 max-w-md text-center text-sm text-muted-foreground sm:text-base">
          This route will hold spacing, typography, breakpoints, and responsive
          patterns. For now, use the homepage for live component demos and
          token reference.
        </p>
        <Link href="/" className={cn(buttonVariants({ variant: "default" }), "mt-8")}>
          Back to components showcase
        </Link>
      </main>
      <SiteFooter />
    </div>
  )
}
