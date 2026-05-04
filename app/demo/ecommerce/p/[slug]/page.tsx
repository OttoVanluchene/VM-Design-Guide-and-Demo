import { ArrowLeftIcon } from "lucide-react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import {
  EcommerceDemoFooter,
  EcommerceStorefrontLayout,
} from "@/components/demo/ecommerce-demo"
import { EcommerceProductPdp } from "@/components/demo/ecommerce-product-pdp"
import { buttonVariants } from "@/components/ui/button"
import { getDemoProduct } from "@/lib/ecommerce-demo-products"
import { cn } from "@/lib/utils"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const product = getDemoProduct(slug)
  if (!product) return { title: "Product" }
  return {
    title: `${product.name} · Storefront demo`,
    description: product.description.slice(0, 160),
  }
}

export default async function EcommerceProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const product = getDemoProduct(slug)
  if (!product) notFound()

  return (
    <EcommerceStorefrontLayout>
      <div className="bg-muted/20 px-4 py-2 border-border/60 border-b">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mx-auto max-w-6xl">
          <Link
            href="/demo/ecommerce"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden />
            Back to shop
          </Link>
        </div>
      </div>

      <main className="flex-1">
        <EcommerceProductPdp product={product} />
      </main>

      <EcommerceDemoFooter />
    </EcommerceStorefrontLayout>
  )
}
