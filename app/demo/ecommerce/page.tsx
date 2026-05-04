import type { Metadata } from "next"

import { EcommerceDemo } from "@/components/demo/ecommerce-demo"

export const metadata: Metadata = {
  title: "E‑commerce storefront demo",
  description:
    "VM Design Guide storefront patterns — PLP density, PDP tabs, promo bar, cart affordances, and conversion UI.",
}

export default function EcommerceDemoPage() {
  return <EcommerceDemo />
}
