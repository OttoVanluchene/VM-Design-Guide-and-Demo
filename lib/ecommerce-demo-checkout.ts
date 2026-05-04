import type { DemoCartLine } from "./ecommerce-demo-cart"

export const demoCheckoutHref = "/demo/ecommerce/checkout" as const
export const demoCheckoutSuccessHref =
  "/demo/ecommerce/checkout/success" as const

/** At or above this min lead (business days) → orange when the chosen date is still valid. */
export const DEMO_LINE_SLOW_LEAD_THRESHOLD = 5

export type DemoLineShipStatus = "on-time" | "slow" | "too-soon"

export type DemoPickupStore = {
  id: string
  label: string
  street: string
  zip: string
  city: string
}

export type DemoDeliveryAddress = {
  id: string
  label: string
  company: string
  street: string
  zip: string
  city: string
}

export type DemoInvoiceAddress = {
  company: string
  vatNumber: string
  street: string
  zip: string
  city: string
  country: string
}

/** Dummy Technics pickup stores — alphabetical by city. */
export const DEMO_PICKUP_STORES: readonly DemoPickupStore[] = [
  {
    id: "antwerpen",
    label: "Technics Antwerpen",
    street: "Noorderlaan 88",
    zip: "2030",
    city: "Antwerpen",
  },
  {
    id: "brussel",
    label: "Technics Brussel",
    street: "Havenlaan 86",
    zip: "1000",
    city: "Brussel",
  },
  {
    id: "gent",
    label: "Technics Gent",
    street: "Kortrijksesteenweg 1090",
    zip: "9051",
    city: "Gent",
  },
  {
    id: "hasselt",
    label: "Technics Hasselt",
    street: "Genkersteenweg 70",
    zip: "3500",
    city: "Hasselt",
  },
  {
    id: "kortrijk",
    label: "Technics Kortrijk",
    street: "Lar Blok Z 5",
    zip: "8511",
    city: "Kortrijk",
  },
] as const

/** Two dummy delivery addresses for the address picker. */
export const DEMO_DELIVERY_ADDRESSES: readonly DemoDeliveryAddress[] = [
  {
    id: "site-kortrijk-zuid",
    label: "Site Kortrijk-Zuid",
    company: "Bouwgroep De Smedt BV",
    street: "Industrielaan 14",
    zip: "8500",
    city: "Kortrijk",
  },
  {
    id: "werf-roeselare-noord",
    label: "Werf Roeselare-Noord",
    company: "Installatiebedrijf Vermeulen",
    street: "Mandellaan 207",
    zip: "8800",
    city: "Roeselare",
  },
] as const

/** Single dummy invoice address as known to the customer account. */
export const DEMO_INVOICE_ADDRESS: DemoInvoiceAddress = {
  company: "Installatiebedrijf Vermeulen BV",
  vatNumber: "BE 0789.123.456",
  street: "Industrieweg 22",
  zip: "8870",
  city: "Izegem",
  country: "België",
}

/** Generates a deterministic-ish demo order number — only intended for display. */
export function generateDemoOrderNumber(): string {
  const now = Date.now()
  const tail = now.toString(36).toUpperCase().slice(-6).padStart(6, "0")
  return `VM-${tail}`
}

/** Returns the next business day (Mon–Fri) at `offsetDays` weekdays from today, in ISO `YYYY-MM-DD`. */
export function nextBusinessDayISO(offsetDays = 1): string {
  const date = new Date()
  let added = 0
  while (added < Math.max(1, offsetDays)) {
    date.setDate(date.getDate() + 1)
    const dow = date.getDay()
    if (dow !== 0 && dow !== 6) added += 1
  }
  const yyyy = date.getFullYear().toString().padStart(4, "0")
  const mm = (date.getMonth() + 1).toString().padStart(2, "0")
  const dd = date.getDate().toString().padStart(2, "0")
  return `${yyyy}-${mm}-${dd}`
}

/** Pretty-prints an ISO `YYYY-MM-DD` as `Wed 6 May 2026` for readonly summaries. */
export function formatDemoDate(iso: string | null | undefined): string {
  if (!iso) return "—"
  const [y, m, d] = iso.split("-").map((s) => Number.parseInt(s, 10))
  if (!y || !m || !d) return iso
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  })
}

/**
 * Compares chosen pickup/delivery date to the line’s earliest ship date.
 * - `on-time`: selected date is on/after earliest and lead is under the slow threshold.
 * - `slow`: selected date is OK but the SKU has extended lead time (amber).
 * - `too-soon`: selected date is before earliest ship (amber — pick a later date).
 */
export function demoLineShipStatus(
  line: DemoCartLine,
  selectedDateISO: string,
): { status: DemoLineShipStatus; earliestISO: string } {
  const earliestISO = nextBusinessDayISO(line.minLeadDays)
  if (selectedDateISO < earliestISO) {
    return { status: "too-soon", earliestISO }
  }
  if (line.minLeadDays >= DEMO_LINE_SLOW_LEAD_THRESHOLD) {
    return { status: "slow", earliestISO }
  }
  return { status: "on-time", earliestISO }
}
