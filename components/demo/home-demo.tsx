import { SiteHeader } from "@/components/demo/site-header"
import { SiteFooter } from "@/components/demo/site-footer"
import { HeroSection } from "@/components/demo/hero-section"
import { ThemeTokensSection } from "@/components/demo/theme-tokens-section"
import { TypographyRadiusSection } from "@/components/demo/typography-radius-section"
import { ComponentShowcase } from "@/components/demo/component-showcase"

export function HomeDemo() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ThemeTokensSection />
        <TypographyRadiusSection />
        <ComponentShowcase />
      </main>
      <SiteFooter />
    </div>
  )
}
