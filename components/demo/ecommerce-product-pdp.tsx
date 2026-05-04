"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import {
  CircleAlert,
  CircleCheck,
  FileText,
  Maximize2Icon,
  ShoppingCartIcon,
} from "lucide-react"
import { Tooltip } from "@base-ui/react/tooltip"
import { toast } from "sonner"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import type { DemoProduct } from "@/lib/ecommerce-demo-products"
import { cn } from "@/lib/utils"

import { ProductPlaceholder } from "./product-placeholder"

const contentWidth = "mx-auto w-full max-w-6xl px-4"

type StockKind = NonNullable<DemoProduct["variants"][number]["stockStatus"]>

function variantStockKind(
  v: DemoProduct["variants"][number],
  rowIndex: number
): StockKind {
  return (
    v.stockStatus ??
    (["available", "limited", "delivery"] as const)[rowIndex % 3]
  )
}

function VariantStockIndicator({ kind }: { kind: StockKind }) {
  const cfg =
    kind === "available"
      ? {
          label: "Beschikbaar",
          Icon: CircleCheck,
          iconClass: "text-emerald-600 dark:text-emerald-400",
        }
      : kind === "limited"
        ? {
            label: "Beperkte beschikbaarheid",
            Icon: CircleCheck,
            iconClass: "text-amber-600 dark:text-amber-400",
          }
        : {
            label: "Levering berekend in winkelwagen",
            Icon: CircleAlert,
            iconClass: "text-sky-600 dark:text-sky-400",
          }

  const { label, Icon, iconClass } = cfg

  return (
    <Tooltip.Root>
      <Tooltip.Trigger
        className={cn(
          "inline-flex justify-center items-center p-0.5 rounded-md",
          "text-foreground/85 transition-colors hover:text-foreground",
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        )}
        aria-label={label}
      >
        <Icon
          className={cn("size-3.5 shrink-0", iconClass)}
          strokeWidth={1.75}
          aria-hidden
        />
      </Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Positioner side="top" sideOffset={6} className="z-50">
          <Tooltip.Popup
            className={cn(
              "bg-popover px-2.5 py-1.5 border border-border rounded-md max-w-[16rem]",
              "text-xs leading-snug text-popover-foreground shadow-md"
            )}
          >
            {label}
          </Tooltip.Popup>
        </Tooltip.Positioner>
      </Tooltip.Portal>
    </Tooltip.Root>
  )
}

type VariantQty = number | ""

type SpecRow = { label: string; value: string }

function parseProductSpecs(specs: string): SpecRow[] {
  return specs
    .split(/\s*·\s*/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(":")
      if (idx > 0 && idx < line.length - 1) {
        return {
          label: line.slice(0, idx).trim(),
          value: line.slice(idx + 1).trim(),
        }
      }
      return { label: line, value: "" }
    })
}

export function EcommerceProductPdp({ product }: { product: DemoProduct }) {
  const [imageOpen, setImageOpen] = useState(false)
  const [quantities, setQuantities] = useState<VariantQty[]>(() =>
    product.variants.map(() => "")
  )

  useEffect(() => {
    setQuantities(product.variants.map(() => ""))
  }, [product.slug])

  const resolvedQtyAt = (index: number) => {
    const q = quantities[index]
    return q === "" ? 1 : q
  }

  const handleAddVariantToCart = (index: number) => {
    const v = product.variants[index]
    const qty = resolvedQtyAt(index)
    toast.success("Added to cart (demo)", {
      description: `${qty} × ${v.materialNumber} · €${v.priceNet.toFixed(2)} net — ${v.description.slice(0, 56)}${v.description.length > 56 ? "…" : ""}`,
    })
  }

  const bulkSummary = useMemo(() => {
    const entries = product.variants.flatMap((v, i) => {
      const q = quantities[i] ?? ""
      if (q === "") return []
      return [{ v, i, q }]
    })
    if (entries.length < 2) return null
    const totalUnits = entries.reduce((s, e) => s + e.q, 0)
    const totalBrut = entries.reduce((s, e) => s + e.v.priceBrut * e.q, 0)
    return { entries, totalUnits, totalBrut }
  }, [product.variants, quantities])

  const specRows = useMemo(
    () => parseProductSpecs(product.specs),
    [product.specs]
  )

  const pdfLinks = useMemo(
    () => product.pdfLinks.slice(0, 5),
    [product.pdfLinks]
  )

  const clearAllQuantities = () => {
    setQuantities(product.variants.map(() => ""))
  }

  const handleAddBulkToCart = () => {
    if (!bulkSummary) return
    const lines = bulkSummary.entries
      .map((e) => `${e.q}× ${e.v.materialNumber}`)
      .join(" · ")
    toast.success(
      `Added ${bulkSummary.totalUnits} items to cart (demo)`,
      {
        description: `${lines} — €${bulkSummary.totalBrut.toFixed(2)} brut total`,
      }
    )
  }

  return (
    <>
      {/* Intro — full-width band */}
      <section
        className="bg-background border-border/60 border-b w-full"
        aria-labelledby="pdp-heading"
      >
        <div className={cn(contentWidth, "py-6 sm:py-8")}>
          <div className="lg:items-start gap-6 lg:gap-8 grid lg:grid-cols-[auto_minmax(0,1fr)]">
            <div className="flex justify-start">
              <button
                type="button"
                onClick={() => setImageOpen(true)}
                className={cn(
                  "group relative rounded-lg ring-1 ring-foreground/10 overflow-hidden",
                  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                )}
                aria-haspopup="dialog"
                aria-label="View larger product image"
              >
                <ProductPlaceholder className="rounded-lg w-36 sm:w-40 [&_svg]:size-7 aspect-[4/5]" />
                <span className="right-1.5 bottom-1.5 absolute flex justify-center items-center bg-background/90 opacity-90 group-hover:opacity-100 shadow-sm p-1 rounded-md ring-1 ring-foreground/10 transition-opacity">
                  <Maximize2Icon
                    className="size-3.5 text-muted-foreground"
                    aria-hidden
                  />
                </span>
              </button>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-start gap-x-5 gap-y-3">
                <h1
                  id="pdp-heading"
                  className="flex-1 min-w-0 font-heading font-semibold text-foreground text-xl sm:text-2xl tracking-tight"
                >
                  {product.name}
                </h1>
                <Image
                  src="/logo.svg"
                  alt="VM"
                  width={140}
                  height={78}
                  className="opacity-90 dark:brightness-0 dark:invert w-auto h-9 sm:h-10 object-contain shrink-0"
                  priority
                />
              </div>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                {product.pdpBadges.map((b, i) => (
                  <Badge key={b} variant={i === 0 ? "default" : "secondary"}>
                    {b}
                  </Badge>
                ))}
              </div>
              <p className="mt-4 max-w-3xl text-muted-foreground text-sm sm:text-base leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={imageOpen} onOpenChange={setImageOpen}>
        <DialogContent
          className="gap-3 p-3 sm:p-4 max-w-[min(96vw,56rem)] sm:max-w-[min(96vw,56rem)]"
          showCloseButton
        >
          <DialogTitle className="sr-only">Product image</DialogTitle>
          <ProductPlaceholder className="rounded-lg w-full max-h-[min(85vh,800px)] [&_svg]:size-16 aspect-[4/5]" />
        </DialogContent>
      </Dialog>

      {/* Variants — alternating band */}
      <section className="bg-muted/25 dark:bg-muted/20 border-border/60 border-b w-full">
        <div className={cn(contentWidth, "py-6 sm:py-8")}>
          <Tooltip.Provider delay={200} closeDelay={0}>
            <div className="bg-background/80 dark:bg-background/40 mt-5 border border-border/70 rounded-lg overflow-x-auto">
              <table
                className="w-full min-w-0 text-sm table-fixed"
                aria-label="Product variants and prices"
              >
                <colgroup>
                  <col className="w-[10.5ch]" />
                  <col />
                  <col className="w-8" />
                  <col className="w-[5rem]" />
                  <col className="w-[5rem]" />
                  <col className="w-12" />
                  <col className="w-12" />
                </colgroup>
                <thead>
                  <tr className="bg-muted/40 dark:bg-muted/25 border-border border-b text-left">
                    <th
                      scope="col"
                      className="px-2 py-2 font-medium text-foreground text-xs sm:text-sm align-middle whitespace-nowrap"
                    >
                      SKU
                    </th>
                    <th
                      scope="col"
                      className="px-2 sm:px-3 py-2 min-w-0 font-medium text-foreground text-xs sm:text-sm align-middle"
                    >
                      Description
                    </th>
                    <th
                      scope="col"
                      className="px-1 py-2 font-medium text-foreground text-xs sm:text-sm text-center align-middle"
                    >
                      <span className="sr-only">Beschikbaarheid</span>
                    </th>
                    <th
                      scope="col"
                      className="px-2 py-2 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
                    >
                      <span className="block">Net</span>
                      <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                        excl. VAT
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="px-2 py-2 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
                    >
                      <span className="block">Brut</span>
                      <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                        incl. VAT
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="py-2 ps-2 pe-4 font-medium text-foreground text-xs sm:text-sm text-center align-middle whitespace-nowrap"
                    >
                      Qty
                    </th>
                    <th
                      scope="col"
                      className="py-2 ps-3 pe-1.5 font-medium text-foreground text-xs sm:text-sm text-center align-middle whitespace-nowrap"
                    >
                      <span className="sr-only">Add to cart</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {product.variants.map((v, i) => {
                    const qty = quantities[i] ?? ""
                    const stockKind = variantStockKind(v, i)
                    const qtyForCart = resolvedQtyAt(i)
                    return (
                      <tr
                        key={v.materialNumber}
                        className="dark:even:bg-muted/10 even:bg-muted/20 border-border border-b last:border-b-0"
                      >
                        <td className="px-2 py-1.5 font-mono font-medium text-accent text-xs sm:text-sm align-middle whitespace-nowrap">
                          {v.materialNumber}
                        </td>
                        <td className="px-2 sm:px-3 py-1.5 min-w-0 text-foreground text-xs sm:text-sm align-middle leading-snug [overflow-wrap:anywhere]">
                          {v.description}
                        </td>
                        <td className="px-1 py-1.5 text-center align-middle">
                          <VariantStockIndicator kind={stockKind} />
                        </td>
                        <td className="px-2 py-1.5 tabular-nums text-right align-middle whitespace-nowrap">
                          <span className="font-medium text-foreground">
                            €{v.priceNet.toFixed(2)}
                          </span>
                        </td>
                        <td className="px-2 py-1.5 tabular-nums text-right align-middle whitespace-nowrap">
                          <span className="font-medium text-foreground">
                            €{v.priceBrut.toFixed(2)}
                          </span>
                        </td>
                        <td className="py-1.5 ps-2 pe-4 align-middle">
                          <Input
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={9999}
                            value={qty === "" ? "" : qty}
                            onFocus={(e) => {
                              const el = e.currentTarget
                              requestAnimationFrame(() => el.select())
                            }}
                            onChange={(e) => {
                              const raw = e.target.value
                              setQuantities((prev) => {
                                const next = [...prev]
                                if (raw === "") {
                                  next[i] = ""
                                  return next
                                }
                                const n = Number.parseInt(raw, 10)
                                if (Number.isNaN(n)) return prev
                                next[i] = Math.min(9999, Math.max(1, n))
                                return next
                              })
                            }}
                            aria-label={`Quantity for ${v.materialNumber}`}
                            className="mx-auto px-0.5 w-11 sm:w-12 h-7 tabular-nums text-xs sm:text-sm text-center"
                          />
                        </td>
                        <td className="py-1.5 ps-3 pe-1.5 text-center align-middle">
                          <Button
                            type="button"
                            size="icon-lg"
                            className="[&_svg]:size-[1.15rem] shrink-0"
                            onClick={() => handleAddVariantToCart(i)}
                            aria-label={`Add ${qtyForCart} × ${v.materialNumber} to cart`}
                          >
                            <ShoppingCartIcon aria-hidden />
                          </Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Tooltip.Provider>
        </div>
      </section>

      {/* Details — product info + features */}
      <section className="bg-background w-full">
        <div className={cn(contentWidth, "py-6 sm:py-8")}>
          <div className="lg:items-start gap-8 lg:gap-12 grid grid-cols-1 lg:grid-cols-2">
            <div className="min-w-0">
              <h2 className="font-heading font-semibold text-foreground text-lg tracking-tight">
                Product info
              </h2>
              <p className="mt-3 text-muted-foreground text-sm sm:text-base leading-relaxed">
                {product.description}
              </p>
              <div className="mt-6 pt-6 border-border/80 border-t">
                <p className="font-medium text-foreground text-xs uppercase tracking-wide">
                  Technical documentation
                </p>
                {pdfLinks.length > 0 ? (
                  <nav className="mt-3" aria-label="PDF documents">
                    <p className="mb-2 font-medium text-muted-foreground text-xs uppercase tracking-wide">
                      Downloads
                    </p>
                    <ul className="flex flex-col gap-1.5">
                      {pdfLinks.map((doc) => (
                        <li key={doc.label}>
                          <a
                            href={doc.href}
                            onClick={
                              doc.href === "#"
                                ? (e) => e.preventDefault()
                                : undefined
                            }
                            className={cn(
                              "inline-flex items-start gap-2.5 py-1 rounded-md text-primary text-sm",
                              "hover:underline underline-offset-4 decoration-primary/50",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                            )}
                          >
                            <FileText
                              className="mt-0.5 size-[1.125rem] text-red-600 dark:text-red-400 shrink-0"
                              strokeWidth={1.75}
                              aria-hidden
                            />
                            <span className="min-w-0 font-medium leading-snug [overflow-wrap:anywhere]">
                              {doc.label}
                              <span className="sr-only"> (PDF)</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                ) : null}
              </div>
              <div className="mt-6 pt-6 border-border/80 border-t">
                <p className="font-medium text-foreground text-xs uppercase tracking-wide">
                  Delivery
                </p>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">
                  {product.shipping}
                </p>
              </div>
            </div>

            <div className="min-w-0">
              <h2 className="font-heading font-semibold text-foreground text-lg tracking-tight">
                Features
              </h2>
              <ul
                className="bg-muted/20 dark:bg-muted/15 mt-4 border border-border/70 rounded-lg divide-y divide-border/70 overflow-hidden"
                aria-label="Product features"
              >
                {specRows.map((row, i) => (
                  <li
                    key={`${row.label}-${i}`}
                    className={cn(
                      "sm:items-baseline gap-1 sm:gap-x-8 grid sm:grid-cols-[minmax(0,10rem)_minmax(0,1fr)] px-4 sm:px-4 py-3 sm:py-3.5",
                      "text-sm leading-snug bg-background/80 dark:bg-background/50"
                    )}
                  >
                    {row.value === "" ? (
                      <span className="sm:col-span-2 text-muted-foreground [overflow-wrap:anywhere]">
                        {row.label}
                      </span>
                    ) : (
                      <>
                        <span className="font-medium text-foreground [overflow-wrap:anywhere]">
                          {row.label}
                        </span>
                        <span className="text-muted-foreground [overflow-wrap:anywhere]">
                          {row.value}
                        </span>
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {bulkSummary ? (
        <div
          className={cn(
            "right-4 bottom-4 z-50 fixed w-[min(20rem,calc(100vw-2rem))]",
            "rounded-xl border border-border bg-popover/95 p-3 shadow-lg backdrop-blur-sm sm:p-4",
            "text-popover-foreground ring-1 ring-foreground/10",
            "animate-in fade-in-0 zoom-in-95 slide-in-from-bottom-6 duration-300 ease-out",
            "motion-reduce:animate-none motion-reduce:opacity-100 motion-reduce:transform-none"
          )}
          role="status"
          aria-live="polite"
        >
          <p className="font-medium text-foreground text-sm leading-snug">
            Add{" "}
            <span className="tabular-nums">{bulkSummary.totalUnits}</span>{" "}
            items to cart
          </p>
          <p className="mt-1 tabular-nums text-muted-foreground text-xs">
            Total brut{" "}
            <span className="font-medium text-foreground">
              €{bulkSummary.totalBrut.toFixed(2)}
            </span>{" "}
            incl. VAT
          </p>
          <div className="flex gap-2 mt-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={clearAllQuantities}
            >
              Clear all
            </Button>
            <Button
              type="button"
              className="flex-1 gap-2"
              onClick={handleAddBulkToCart}
            >
              <ShoppingCartIcon className="size-4 shrink-0" aria-hidden />
              Add to cart
            </Button>
          </div>
        </div>
      ) : null}
    </>
  )
}
