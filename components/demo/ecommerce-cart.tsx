"use client"

import Link from "next/link"
import { Trash2Icon } from "lucide-react"
import { useMemo, useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DEMO_CART_LINES,
  DEMO_ECOMMERCE_VAT_RATE,
  demoCartBtwAmount,
  demoCartLineTotalNet,
  demoCartSubtotalNet,
  demoCartTotalBrut,
  demoCartUnitBrut,
} from "@/lib/ecommerce-demo-cart"
import { demoCheckoutHref } from "@/lib/ecommerce-demo-checkout"
import { demoProductHref } from "@/lib/ecommerce-demo-products"
import { cn } from "@/lib/utils"

import { ProductPlaceholder } from "./product-placeholder"

const contentWidth = "mx-auto w-full max-w-6xl px-4"

function formatEur(n: number): string {
  return `€${n.toFixed(2)}`
}

export function EcommerceCart() {
  const [quantities, setQuantities] = useState<number[]>(() =>
    DEMO_CART_LINES.map((l) => l.quantity)
  )

  const mergedLines = useMemo(
    () =>
      DEMO_CART_LINES.map((line, i) => ({
        ...line,
        quantity: quantities[i] ?? line.quantity,
      })),
    [quantities]
  )

  const subtotalNet = useMemo(
    () => demoCartSubtotalNet(mergedLines),
    [mergedLines]
  )
  const btw = demoCartBtwAmount(subtotalNet)
  const totalBrut = demoCartTotalBrut(subtotalNet)

  return (
    <div className={cn(contentWidth, "py-6 sm:py-8")}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="min-w-0">
          <h1
            id="cart-heading"
            className="font-heading font-semibold text-foreground text-xl sm:text-2xl tracking-tight"
          >
            Shopping cart
          </h1>
          <p className="mt-1 text-muted-foreground text-sm">
            Demo basket — HVAC & ventilation lines. Edit quantities below;
            totals update automatically.
          </p>
        </div>
        <div
          className="flex flex-col gap-2 items-stretch sm:items-end shrink-0"
          aria-label="Quick checkout"
        >
          <p className="text-muted-foreground text-sm sm:text-right">
            Total incl. BTW{" "}
            <span className="ms-1 font-heading font-semibold tabular-nums text-foreground text-base sm:text-lg">
              {formatEur(totalBrut)}
            </span>
          </p>
          <div className="flex flex-wrap gap-2 justify-stretch sm:justify-end w-full sm:w-auto">
            <button
              type="button"
              className={cn(
                buttonVariants({ variant: "outline", size: "default" }),
                "flex-1 sm:flex-initial"
              )}
            >
              Create new list
            </button>
            <Link
              href={demoCheckoutHref}
              className={cn(
                buttonVariants({ size: "default" }),
                "flex-1 sm:flex-initial"
              )}
            >
              Checkout
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-background/80 dark:bg-background/40 border border-border/70 rounded-lg overflow-x-auto">
        <table
          className="w-full min-w-[46rem] text-sm table-fixed"
          aria-labelledby="cart-heading"
        >
          <colgroup>
            <col className="w-[5.5rem]" />
            <col />
            <col className="w-[6.75rem]" />
            <col className="w-[6.5rem]" />
            <col className="w-[6.5rem]" />
            <col className="w-[7.5rem]" />
            <col className="w-[7rem]" />
          </colgroup>
          <thead>
            <tr className="bg-muted/40 dark:bg-muted/25 border-border border-b text-left">
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm align-middle"
              >
                <span className="sr-only">Image</span>
              </th>
              <th
                scope="col"
                className="px-2 sm:px-3 py-2.5 min-w-0 font-medium text-foreground text-xs sm:text-sm align-middle"
              >
                Description
              </th>
              <th
                scope="col"
                className="py-2.5 ps-2 pe-4 font-medium text-foreground text-xs sm:text-sm text-center align-middle whitespace-nowrap"
              >
                Qty
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
              >
                <span className="block">Brut</span>
                <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                  incl. VAT
                </span>
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
              >
                <span className="block">Net</span>
                <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                  excl. VAT
                </span>
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
              >
                <span className="block">Line total</span>
                <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                  excl. VAT
                </span>
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-center align-middle whitespace-nowrap"
              >
                <span className="sr-only">Remove</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {DEMO_CART_LINES.map((line, i) => {
              const qty = quantities[i] ?? 1
              const row = { ...line, quantity: qty }
              const lineNet = demoCartLineTotalNet(row)
              const unitBrut = demoCartUnitBrut(line.priceNet)
              return (
                <tr
                  key={line.id}
                  className="dark:even:bg-muted/10 even:bg-muted/20 border-border border-b last:border-b-0"
                >
                  <td className="px-2 py-3 align-top w-[5.5rem]">
                    <ProductPlaceholder className="rounded-md w-20 [&_svg]:size-6 aspect-[4/5]" />
                  </td>
                  <td className="px-2 sm:px-3 py-3 min-w-0 align-top">
                    <Link
                      href={demoProductHref(line.productSlug)}
                      className="inline-block font-mono font-medium text-accent text-xs sm:text-sm [overflow-wrap:anywhere] hover:underline underline-offset-4"
                    >
                      {line.sku}
                    </Link>
                    <div className="mt-1.5 text-foreground text-xs sm:text-sm leading-snug whitespace-pre-line [overflow-wrap:anywhere]">
                      {line.description}
                    </div>
                  </td>
                  <td className="py-3 ps-2 pe-4 align-middle">
                    <Input
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={9999}
                      value={qty}
                      onFocus={(e) => {
                        const el = e.currentTarget
                        requestAnimationFrame(() => el.select())
                      }}
                      onChange={(e) => {
                        const raw = e.target.value
                        setQuantities((prev) => {
                          const next = [...prev]
                          const n = Number.parseInt(raw, 10)
                          if (Number.isNaN(n)) return prev
                          next[i] = Math.min(9999, Math.max(1, n))
                          return next
                        })
                      }}
                      aria-label={`Quantity for ${line.sku}`}
                      className="mx-auto px-2 w-[4.25rem] sm:w-20 h-9 sm:h-10 tabular-nums font-medium text-sm sm:text-base text-center"
                    />
                  </td>
                  <td className="px-2 py-3 tabular-nums text-right align-middle whitespace-nowrap">
                    <span className="font-medium text-foreground">
                      {formatEur(unitBrut)}
                    </span>
                  </td>
                  <td className="px-2 py-3 tabular-nums text-right align-middle whitespace-nowrap">
                    <span className="font-medium text-foreground">
                      {formatEur(line.priceNet)}
                    </span>
                  </td>
                  <td className="px-2 py-3 tabular-nums text-right align-middle whitespace-nowrap">
                    <span className="font-medium text-foreground">
                      {formatEur(lineNet)}
                    </span>
                  </td>
                  <td className="px-2 py-3 text-center align-middle">
                    <button
                      type="button"
                      className={cn(
                        buttonVariants({
                          variant: "ghost",
                          size: "icon-sm",
                        }),
                        "text-muted-foreground hover:text-destructive"
                      )}
                      aria-label={`Remove ${line.sku} from cart`}
                    >
                      <Trash2Icon className="size-4" aria-hidden />
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <aside
        className="bg-muted/25 dark:bg-muted/20 mt-8 ms-auto w-full max-w-md border border-border/70 rounded-lg p-4 sm:p-6 space-y-4"
        aria-label="Order summary"
      >
        <h2 className="font-heading font-semibold text-foreground text-sm">
          Summary
        </h2>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Subtotal excl. BTW</dt>
            <dd className="tabular-nums font-medium text-foreground">
              {formatEur(subtotalNet)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">
              BTW ({Math.round(DEMO_ECOMMERCE_VAT_RATE * 100)}%)
            </dt>
            <dd className="tabular-nums font-medium text-foreground">
              {formatEur(btw)}
            </dd>
          </div>
          <div className="flex justify-between gap-4 pt-2 border-border border-t font-semibold text-foreground">
            <dt>Total incl. BTW</dt>
            <dd className="tabular-nums">{formatEur(totalBrut)}</dd>
          </div>
        </dl>
        <Link
          href={demoCheckoutHref}
          className={cn(
            buttonVariants({ size: "lg" }),
            "w-full sm:min-w-48 justify-center"
          )}
        >
          Checkout
        </Link>
        <p className="text-muted-foreground text-[0.7rem] leading-snug">
          Demo only — checkout does not process a payment.
        </p>
      </aside>

      <p className="mt-6">
        <Link
          href="/demo/ecommerce"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "-ml-2 text-muted-foreground hover:text-foreground"
          )}
        >
          Continue shopping
        </Link>
      </p>
    </div>
  )
}
