"use client"

import * as React from "react"
import { useTheme } from "next-themes"
import { MoonIcon, SunIcon } from "lucide-react"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    // Mounted gate avoids SSR/theme flash mismatch before next-themes hydrates.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional one-shot after paint
    setMounted(true)
  }, [])

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon-sm"
      className="size-8 shrink-0"
      aria-label={
        !mounted
          ? "Toggle color theme"
          : resolvedTheme === "dark"
            ? "Switch to light mode"
            : "Switch to dark mode"
      }
      disabled={!mounted}
      onClick={() =>
        setTheme(resolvedTheme === "dark" ? "light" : "dark")
      }
    >
      {!mounted ? (
        <span className="size-4" />
      ) : resolvedTheme === "dark" ? (
        <SunIcon className="size-4" />
      ) : (
        <MoonIcon className="size-4" />
      )}
    </Button>
  )
}
