import { PackageIcon } from "lucide-react"

import { cn } from "@/lib/utils"

export function ProductPlaceholder({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative flex justify-center items-center bg-gradient-to-br from-muted via-muted/80 to-secondary/60 aspect-[4/5]",
        className
      )}
    >
      <PackageIcon className="size-10 text-muted-foreground/45" aria-hidden />
    </div>
  )
}
