import type { Metadata } from "next"

import { EcommerceCheckoutSuccess } from "@/components/demo/ecommerce-checkout-success"
import {
  EcommerceDemoFooter,
  EcommerceStorefrontLayout,
} from "@/components/demo/ecommerce-demo"

export const metadata: Metadata = {
  title: "Order placed · Storefront demo",
  description:
    "Order placed confirmation page — receipt, delivery method recap, and a way back to the shop.",
}

export default function EcommerceCheckoutSuccessPage() {
  return (
    <EcommerceStorefrontLayout>
      <main className="flex-1 bg-muted/25 dark:bg-muted/20 border-border/60 border-b">
        <EcommerceCheckoutSuccess />
      </main>

      <EcommerceDemoFooter />
    </EcommerceStorefrontLayout>
  )
}
