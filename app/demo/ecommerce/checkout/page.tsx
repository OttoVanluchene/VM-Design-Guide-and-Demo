import { ArrowLeftIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"

import { EcommerceCheckout } from "@/components/demo/ecommerce-checkout"
import {
  EcommerceDemoFooter,
  EcommerceStorefrontLayout,
} from "@/components/demo/ecommerce-demo"
import { buttonVariants } from "@/components/ui/button"
import { demoCartHref } from "@/lib/ecommerce-demo-cart"
import { cn } from "@/lib/utils"

export const metadata: Metadata = {
  title: "Checkout · Storefront demo",
  description:
    "Three-step checkout demo — delivery method, payment, and order confirmation.",
}

export default function EcommerceCheckoutPage() {
  return (
    <EcommerceStorefrontLayout>
      <div className="bg-muted/20 px-4 py-2 border-border/60 border-b">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mx-auto max-w-6xl">
          <Link
            href={demoCartHref}
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden />
            Back to cart
          </Link>
        </div>
      </div>

      <main className="flex-1 bg-muted/25 dark:bg-muted/20 border-border/60 border-b">
        <EcommerceCheckout />
      </main>

      <EcommerceDemoFooter />
    </EcommerceStorefrontLayout>
  )
}
