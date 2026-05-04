/** Matches demo product pricing: net + 21% BTW → brut (see ecommerce-demo-products). */
export const DEMO_ECOMMERCE_VAT_RATE = 0.21

export const demoCartHref = "/demo/ecommerce/cart" as const

export type DemoCartLine = {
  id: string
  sku: string
  /** Use `\n` for multi-line descriptions in the cart table. */
  description: string
  quantity: number
  /** Unit price excl. BTW */
  priceNet: number
  productSlug: string
  /**
   * Demo only — minimum business days from order until this line can ship.
   * Used in checkout to compare with the chosen delivery / pickup date.
   */
  minLeadDays: number
}

/** Static HVAC / ventilation demo lines — not wired to add-to-cart. */
export const DEMO_CART_LINES: readonly DemoCartLine[] = [
  {
    id: "1",
    sku: "4039012202",
    description:
      "Inline duct fan EC motor, spigot Ø125 mm\nMixed-flow — 0–10 V / PWM, ErP 2018",
    quantity: 3,
    priceNet: 156,
    productSlug: "inline-duct-fan-ec-125",
    minLeadDays: 1,
  },
  {
    id: "2",
    sku: "4062001101",
    description:
      "HRU 250 m³/h with basic LCD controller\nCounter-flow heat exchanger, G4 supply & extract",
    quantity: 1,
    priceNet: 1845,
    productSlug: "heat-recovery-ventilation-250",
    minLeadDays: 3,
  },
  {
    id: "3",
    sku: "4039012203",
    description:
      "Inline duct fan EC motor, spigot Ø160 mm\nHigher airflow branch run",
    quantity: 1,
    priceNet: 178,
    productSlug: "inline-duct-fan-ec-125",
    minLeadDays: 2,
  },
  {
    id: "4",
    sku: "4062001102",
    description:
      "HRU 250 m³/h with Modbus / BMS interface\nCounter-flow heat exchanger — project commissioning pack",
    quantity: 2,
    priceNet: 1965,
    productSlug: "heat-recovery-ventilation-250",
    minLeadDays: 8,
  },
] as const

/** Unit price incl. BTW (21%) — matches catalog `priceBrut` rounding. */
export function demoCartUnitBrut(priceNet: number): number {
  return Math.round(priceNet * (1 + DEMO_ECOMMERCE_VAT_RATE) * 100) / 100
}

export function demoCartLineTotalNet(line: DemoCartLine): number {
  return line.quantity * line.priceNet
}

export function demoCartSubtotalNet(lines: readonly DemoCartLine[]): number {
  return lines.reduce((s, line) => s + demoCartLineTotalNet(line), 0)
}

export function demoCartBtwAmount(subtotalNet: number): number {
  return subtotalNet * DEMO_ECOMMERCE_VAT_RATE
}

export function demoCartTotalBrut(subtotalNet: number): number {
  return subtotalNet + demoCartBtwAmount(subtotalNet)
}

export const DEMO_CART_BADGE_COUNT = DEMO_CART_LINES.length
