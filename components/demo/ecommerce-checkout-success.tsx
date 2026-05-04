"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense, useEffect, useMemo } from "react"
import {
  ArrowLeftIcon,
  CheckCircle2Icon,
  ClipboardListIcon,
  MailIcon,
} from "lucide-react"

import { buttonVariants } from "@/components/ui/button"
import { generateDemoOrderNumber } from "@/lib/ecommerce-demo-checkout"
import { cn } from "@/lib/utils"

const contentWidth = "mx-auto w-full max-w-3xl px-4"

function formatEur(n: number): string {
  return `€${n.toFixed(2)}`
}

function fireConfetti() {
  if (typeof window === "undefined") return
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  if (reduced.matches) return

  void import("canvas-confetti").then((mod) => {
    const confetti = mod.default
    const duration = 1800
    const end = Date.now() + duration
    const colors = ["#00365c", "#1381be", "#e63946", "#ffd166", "#06d6a0"]

    const burst = (origin: { x: number; y: number }) => {
      confetti({
        particleCount: 50,
        startVelocity: 45,
        spread: 70,
        origin,
        colors,
        scalar: 0.9,
        ticks: 200,
      })
    }

    burst({ x: 0.5, y: 0.4 })

    const id = window.setInterval(() => {
      if (Date.now() > end) {
        window.clearInterval(id)
        return
      }
      confetti({
        particleCount: 6,
        angle: 60,
        spread: 55,
        startVelocity: 55,
        origin: { x: 0, y: 0.7 },
        colors,
        ticks: 200,
      })
      confetti({
        particleCount: 6,
        angle: 120,
        spread: 55,
        startVelocity: 55,
        origin: { x: 1, y: 0.7 },
        colors,
        ticks: 200,
      })
    }, 200)
  })
}

function CheckoutSuccessInner() {
  const sp = useSearchParams()

  const orderNumber = useMemo(
    () => sp.get("o") || generateDemoOrderNumber(),
    [sp]
  )
  const totalRaw = sp.get("t")
  const totalBrut = totalRaw ? Number.parseFloat(totalRaw) : null
  const method = sp.get("m") === "pickup" ? "pickup" : "delivery"
  const paymentMethod = sp.get("p") === "credit" ? "credit" : "card"

  useEffect(() => {
    fireConfetti()
  }, [])

  return (
    <div className={cn(contentWidth, "py-10 sm:py-16")}>
      <div className="rounded-2xl bg-background ring-1 ring-border/70 p-6 sm:p-10 text-center">
        <div className="mx-auto flex justify-center items-center bg-primary/10 rounded-full size-16">
          <CheckCircle2Icon
            className="size-9 text-primary"
            aria-hidden
            strokeWidth={1.75}
          />
        </div>
        <h1 className="mt-5 font-heading font-semibold text-foreground text-2xl sm:text-3xl tracking-tight">
          Order placed
        </h1>
        <p className="mt-2 text-muted-foreground text-sm sm:text-base leading-relaxed">
          Thanks — your order is in. We&apos;ve sent a confirmation to{" "}
          <span className="font-medium text-foreground">
            demo@vanmarcke.be
          </span>
          .
        </p>

        <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-xs sm:text-sm">
          <ClipboardListIcon className="size-3.5" aria-hidden />
          Order number{" "}
          <span className="font-mono font-semibold tabular-nums text-foreground">
            {orderNumber}
          </span>
        </div>

        <dl className="mt-8 grid sm:grid-cols-3 gap-3 text-left">
          <div className="rounded-lg ring-1 ring-border/70 bg-muted/15 p-3">
            <dt className="text-muted-foreground text-[0.7rem] uppercase tracking-wide">
              Delivery method
            </dt>
            <dd className="mt-1 font-medium text-foreground text-sm">
              {method === "pickup"
                ? "Pickup at Technics store"
                : "Delivery on address"}
            </dd>
          </div>
          <div className="rounded-lg ring-1 ring-border/70 bg-muted/15 p-3">
            <dt className="text-muted-foreground text-[0.7rem] uppercase tracking-wide">
              Payment
            </dt>
            <dd className="mt-1 font-medium text-foreground text-sm">
              {paymentMethod === "card"
                ? "Card — paid"
                : "Trade credit (30-day)"}
            </dd>
          </div>
          <div className="rounded-lg ring-1 ring-border/70 bg-muted/15 p-3">
            <dt className="text-muted-foreground text-[0.7rem] uppercase tracking-wide">
              Total incl. BTW
            </dt>
            <dd className="mt-1 font-semibold tabular-nums text-foreground text-sm">
              {totalBrut != null && Number.isFinite(totalBrut)
                ? formatEur(totalBrut)
                : "—"}
            </dd>
          </div>
        </dl>

        <p className="mt-8 inline-flex items-center gap-1.5 text-muted-foreground text-xs">
          <MailIcon className="size-3.5" aria-hidden />
          You&apos;ll get tracking once the parcel ships.
        </p>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-center gap-2">
          <Link
            href="/demo/ecommerce"
            className={cn(
              buttonVariants({ variant: "default", size: "lg" }),
              "gap-1.5 sm:min-w-56"
            )}
          >
            <ArrowLeftIcon className="size-4" aria-hidden />
            Go back to shop
          </Link>
        </div>
      </div>
    </div>
  )
}

export function EcommerceCheckoutSuccess() {
  return (
    <Suspense
      fallback={
        <div className={cn(contentWidth, "py-10 sm:py-16")}>
          <div className="rounded-2xl bg-background ring-1 ring-border/70 p-6 sm:p-10 text-center">
            <div className="mx-auto bg-muted rounded-full size-16 animate-pulse" />
            <div className="mt-5 mx-auto h-7 w-40 bg-muted rounded animate-pulse" />
          </div>
        </div>
      }
    >
      <CheckoutSuccessInner />
    </Suspense>
  )
}
