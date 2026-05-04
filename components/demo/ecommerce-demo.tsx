"use client"

import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  ArrowLeftIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CircleUserIcon,
  ClipboardListIcon,
  FileSpreadsheetIcon,
  GlobeIcon,
  HeadphonesIcon,
  HeartIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  ReceiptIcon,
  RotateCcwIcon,
  SearchIcon,
  ShieldCheckIcon,
  ShoppingCartIcon,
  TagIcon,
  TruckIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Separator } from "@/components/ui/separator"
import {
  DEMO_CART_BADGE_COUNT,
  demoCartHref,
} from "@/lib/ecommerce-demo-cart"
import {
  DEMO_PRODUCTS,
  DEMO_SEARCH_FALLBACK_SLUG,
  demoProductHref,
  demoProductListingPrice,
  resolveDemoProductSlugFromSearchQuery,
} from "@/lib/ecommerce-demo-products"
import { cn } from "@/lib/utils"

import { ProductPlaceholder } from "./product-placeholder"

/** Top-level “shop by category” tiles (demo). Use real `/public` or CDN paths in `imageSrc` when available. */
const SHOP_BY_CATEGORY_TILES = [
  { slug: "promotions", label: "Promotions" },
  { slug: "sanitary", label: "Sanitary & bathrooms" },
  { slug: "ventilation", label: "Ventilation & air" },
  { slug: "heating", label: "Heating & hot water" },
  { slug: "piping", label: "Piping & connections" },
  { slug: "tools", label: "Tools & workwear" },
  { slug: "new-in", label: "New in store" },
  { slug: "pumps", label: "Pumps & lifting" },
  { slug: "electrical", label: "Electrical & controls" },
  { slug: "renewable", label: "Renewable energy" },
  { slug: "water", label: "Water treatment" },
  { slug: "pools", label: "Pools & wellness" },
  { slug: "cooling", label: "Cooling & AC" },
  { slug: "building", label: "Building & insulation" },
  { slug: "spares", label: "Spare parts" },
] as const

/** Van Marcke Blue–style trade catalog (demo). */
const CATALOG_NAV = [
  {
    id: "promotions",
    label: "Promotions",
    groups: [
      {
        title: "Seasonal campaigns",
        links: [
          { label: "Spring installation promo", href: "#" },
          { label: "Bundle & save — bathroom sets", href: "#" },
          { label: "Trade loyalty tiers", href: "#" },
        ],
      },
      {
        title: "Clearance",
        links: [
          { label: "Last units — radiators", href: "#" },
          { label: "Discontinued fittings", href: "#" },
          { label: "Showroom models", href: "#" },
        ],
      },
    ],
  },
  {
    id: "sanitary",
    label: "Sanitary & bathrooms",
    groups: [
      {
        title: "Toilets & bidets",
        links: [
          { label: "Wall-hung toilets", href: "#" },
          { label: "Close-coupled suites", href: "#" },
          { label: "Bidets & washlets", href: "#" },
        ],
      },
      {
        title: "Basins & furniture",
        links: [
          { label: "Vanity units", href: "#" },
          { label: "Countertop basins", href: "#" },
          { label: "Mirrors & cabinets", href: "#" },
        ],
      },
      {
        title: "Showers & enclosures",
        links: [
          { label: "Thermostatic shower columns", href: "#" },
          { label: "Walk-in panels", href: "#" },
          { label: "Shower trays & drains", href: "#" },
        ],
      },
      {
        title: "Brassware",
        links: [
          { label: "Basin mixers", href: "#" },
          { label: "Bath fillers & spouts", href: "#" },
          { label: "Concealed shower valves", href: "#" },
        ],
      },
    ],
  },
  {
    id: "ventilation",
    label: "Ventilation & air",
    groups: [
      {
        title: "Residential ventilation",
        links: [
          { label: "D-MEV & MEV units", href: "#" },
          { label: "Decentralised HRU", href: "#" },
          { label: "Kitchen extract kits", href: "#" },
        ],
      },
      {
        title: "Ducting & accessories",
        links: [
          { label: "Rigid & flexible duct", href: "#" },
          { label: "Grilles & vents", href: "#" },
          { label: "Fire dampers", href: "#" },
        ],
      },
      {
        title: "Air treatment",
        links: [
          { label: "Air purifiers", href: "#" },
          { label: "Humidity sensors", href: "#" },
          { label: "CO₂ monitors", href: "#" },
        ],
      },
    ],
  },
  {
    id: "heating-hot-water",
    label: "Heating & hot water",
    groups: [
      {
        title: "Radiators, convectors & valves",
        links: [
          { label: "Panel radiators", href: "#" },
          { label: "Designer radiators", href: "#" },
          { label: "Radiator valves", href: "#" },
        ],
      },
      {
        title: "Underfloor heating",
        links: [
          { label: "System underfloor plates", href: "#" },
          { label: "Manifolds & controls", href: "#" },
        ],
      },
      {
        title: "Heat pumps",
        links: [
          { label: "Air-water", href: "#" },
          { label: "Brine-water", href: "#" },
        ],
      },
      {
        title: "Boilers & DHW",
        links: [
          { label: "Gas boilers", href: "#" },
          { label: "Cylinders & buffer tanks", href: "#" },
        ],
      },
      {
        title: "Distribution & controls",
        links: [
          { label: "Pumps & pressurisation", href: "#" },
          { label: "Mixing & zone valves", href: "#" },
        ],
      },
      {
        title: "Pipe & emitters",
        links: [
          { label: "Pipe systems", href: "#" },
          { label: "Expansion & safety", href: "#" },
        ],
      },
    ],
  },
  {
    id: "piping",
    label: "Piping & connections",
    groups: [
      {
        title: "Metal systems",
        links: [
          { label: "Copper press", href: "#" },
          { label: "Stainless press", href: "#" },
          { label: "Carbon steel threaded", href: "#" },
        ],
      },
      {
        title: "Plastic systems",
        links: [
          { label: "Multilayer composite", href: "#" },
          { label: "PEX & PB", href: "#" },
          { label: "PVC & ABS waste", href: "#" },
        ],
      },
      {
        title: "Fittings & valves",
        links: [
          { label: "Ball & gate valves", href: "#" },
          { label: "Check & non-return", href: "#" },
          { label: "Dielectric unions", href: "#" },
        ],
      },
    ],
  },
  {
    id: "tools",
    label: "Tools & workwear",
    groups: [
      {
        title: "Hand tools",
        links: [
          { label: "Pipe cutters & reamers", href: "#" },
          { label: "Torque wrenches", href: "#" },
          { label: "Levels & measuring", href: "#" },
        ],
      },
      {
        title: "Power & site",
        links: [
          { label: "Press tools & jaws", href: "#" },
          { label: "Drainage machines", href: "#" },
          { label: "Site lighting", href: "#" },
        ],
      },
      {
        title: "PPE & apparel",
        links: [
          { label: "Safety footwear", href: "#" },
          { label: "Hi-vis & outerwear", href: "#" },
          { label: "Gloves & eyewear", href: "#" },
        ],
      },
    ],
  },
  {
    id: "new-in",
    label: "New in store",
    groups: [
      {
        title: "This month",
        links: [
          { label: "Smart thermostat kits", href: "#" },
          { label: "Low-profile shower drains", href: "#" },
          { label: "Lead-free brassware", href: "#" },
        ],
      },
      {
        title: "Coming soon",
        links: [
          { label: "Hydrogen-ready boilers", href: "#" },
          { label: "Compact buffer cylinders", href: "#" },
        ],
      },
    ],
  },
] as const

type ShopCategoryTile = (typeof SHOP_BY_CATEGORY_TILES)[number] & {
  imageSrc?: string
}

function CategoryTileCard({ tile }: { tile: ShopCategoryTile }) {
  const { label, slug, imageSrc } = tile
  return (
    <Link
      href={`#category-${slug}`}
      className={cn(
        "group flex flex-col bg-card rounded-lg ring-1 ring-foreground/10 overflow-hidden",
        "transition-[box-shadow,ring-color] hover:shadow-md hover:ring-foreground/20",
        "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      )}
    >
      <div className="relative bg-muted w-full aspect-[4/3] overflow-hidden">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt=""
            fill
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
            sizes="(max-width: 1024px) 28vw, 16vw"
          />
        ) : (
          <ProductPlaceholder className="absolute inset-0 rounded-none w-full h-full [&_svg]:size-7 aspect-auto" />
        )}
      </div>
      <div className="px-2 py-1.5 min-w-0">
        <span className="font-heading font-medium text-[0.7rem] text-foreground sm:text-xs line-clamp-1 leading-tight">
          {label}
        </span>
      </div>
    </Link>
  )
}

const NAVY = "#00365c"
const NAVY_HOVER = "#002a47"

/** Demo placeholders — swap for production MyBlue (klantportal) URLs. */
const MYBLUE_PORTAL = {
  home: "https://myblue.example.com/",
  orders: "https://myblue.example.com/orders",
  invoices: "https://myblue.example.com/invoices",
  quotes: "https://myblue.example.com/quotes",
  userManagement: "https://myblue.example.com/users",
} as const

type LangCode = "NL" | "FR" | "EN" | "DE"

type CatalogCategoryId = (typeof CATALOG_NAV)[number]["id"]

function EcommerceDemoHeader() {
  const router = useRouter()
  const [catalogOpen, setCatalogOpen] = useState(false)
  const [loggedIn, setLoggedIn] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategoryId, setActiveCategoryId] = useState<CatalogCategoryId>(
    () =>
      CATALOG_NAV.find((c) => c.id === "heating-hot-water")?.id ??
      CATALOG_NAV[0].id
  )
  const [language, setLanguage] = useState<LangCode>("EN")
  const shellRef = useRef<HTMLDivElement>(null)

  const activeCategory =
    CATALOG_NAV.find((c) => c.id === activeCategoryId) ?? CATALOG_NAV[0]

  useEffect(() => {
    if (!catalogOpen) return
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setCatalogOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [catalogOpen])

  useEffect(() => {
    if (!catalogOpen) return
    function onPointerDown(e: MouseEvent) {
      const node = shellRef.current
      if (node && !node.contains(e.target as Node)) setCatalogOpen(false)
    }
    window.addEventListener("pointerdown", onPointerDown)
    return () => window.removeEventListener("pointerdown", onPointerDown)
  }, [catalogOpen])

  const runDemoSearch = () => {
    const slug = resolveDemoProductSlugFromSearchQuery(searchQuery)
    setCatalogOpen(false)
    router.push(demoProductHref(slug))
  }

  return (
    <>
      <div ref={shellRef} className="top-0 z-50 sticky">
        <div className="z-20 relative bg-background shadow-[0_2px_10px_rgba(0,34,60,0.07)]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-3 sm:gap-4 mx-auto px-4 py-3 max-w-6xl">
            <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
              <Link
                href="/demo/ecommerce"
                className="flex items-center shrink-0"
                aria-label="Van Marcke Blue — home"
              >
                <Image
                  src="/logo.svg"
                  alt=""
                  width={200}
                  height={44}
                  className="w-auto h-8 sm:h-9"
                  priority
                />
              </Link>
              <Button
                type="button"
                onClick={() => setCatalogOpen((o) => !o)}
                aria-expanded={catalogOpen}
                aria-haspopup="true"
                className="gap-1.5 px-3 sm:px-4 rounded-md h-9 sm:h-10 font-semibold text-white text-xs sm:text-sm uppercase tracking-wide"
                style={{ backgroundColor: NAVY }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = NAVY_HOVER
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = NAVY
                }}
              >
                Catalog
                <ChevronDownIcon
                  className={cn(
                    "size-4 transition-transform",
                    catalogOpen && "rotate-180"
                  )}
                  aria-hidden
                />
              </Button>
            </div>

            <div className="md:flex-1 order-3 md:order-none w-full min-w-0 md:max-w-xl lg:max-w-2xl">
              <form
                className="relative"
                role="search"
                onSubmit={(e) => {
                  e.preventDefault()
                  runDemoSearch()
                }}
              >
                <button
                  type="button"
                  disabled={!searchQuery.trim()}
                  onClick={runDemoSearch}
                  className={cn(
                    "top-1/2 left-1 absolute flex justify-center items-center rounded-md outline-none size-8 -translate-y-1/2",
                    "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                    "disabled:pointer-events-none disabled:opacity-40"
                  )}
                  aria-label="Search"
                >
                  <SearchIcon className="size-4" aria-hidden />
                </button>
                <Input
                  type="search"
                  name="q"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="bg-background shadow-none pr-3 pl-10 border-border/80 rounded-md h-10 text-sm"
                  aria-label="Search products"
                />
              </form>
            </div>

            <div className="flex items-center gap-0.5 sm:gap-1 ml-auto shrink-0">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="size-9 text-[color:var(--demo-navy)]"
              >
                <HeartIcon className="size-5" strokeWidth={1.75} />
                <span className="sr-only">Wishlist</span>
              </Button>
              <Link
                href={demoCartHref}
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon-sm" }),
                  "relative size-9 text-[color:var(--demo-navy)]"
                )}
                aria-label="Shopping cart"
              >
                <ShoppingCartIcon className="size-5" strokeWidth={1.75} />
                <span className="sr-only">Shopping cart</span>
                <span className="-top-0.5 -right-0.5 absolute flex justify-center items-center bg-red-600 rounded-full min-w-4 px-0.5 h-4 font-semibold tabular-nums text-[0.65rem] text-white">
                  {DEMO_CART_BADGE_COUNT}
                </span>
              </Link>
              <span
                className="hidden sm:block mx-1 bg-border w-px h-6"
                aria-hidden
              />
              {loggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={cn(
                      "inline-flex items-center gap-1 px-1.5 rounded-md outline-none h-9 font-medium text-xs shrink-0",
                      "text-[color:var(--demo-navy)] hover:bg-muted/60",
                      "focus-visible:ring-2 focus-visible:ring-ring sm:gap-1.5 sm:px-2 sm:text-sm"
                    )}
                    aria-label="Account menu"
                  >
                    <CircleUserIcon
                      className="size-5 text-[color:var(--demo-navy)] shrink-0"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                    <span className="max-[380px]:sr-only">Account</span>
                    <ChevronDownIcon
                      className="opacity-60 size-3.5 shrink-0"
                      aria-hidden
                    />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-60">
                    <DropdownMenuLabel className="font-normal">
                      <span className="font-semibold text-foreground text-xs">
                        MyBlue
                      </span>
                      <span className="block mt-0.5 font-normal text-[0.65rem] text-muted-foreground">
                        Klantportal
                      </span>
                    </DropdownMenuLabel>
                    <DropdownMenuGroup>
                      <DropdownMenuItem
                        render={
                          <a
                            href={MYBLUE_PORTAL.home}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <LayoutDashboardIcon
                          className="size-4 text-muted-foreground shrink-0"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        Dashboard
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        render={
                          <a
                            href={MYBLUE_PORTAL.orders}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <ClipboardListIcon
                          className="size-4 text-muted-foreground shrink-0"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        Orders
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        render={
                          <a
                            href={MYBLUE_PORTAL.invoices}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <ReceiptIcon
                          className="size-4 text-muted-foreground shrink-0"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        Invoices
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        render={
                          <a
                            href={MYBLUE_PORTAL.quotes}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        <FileSpreadsheetIcon
                          className="size-4 text-muted-foreground shrink-0"
                          strokeWidth={1.75}
                          aria-hidden
                        />
                        Quotes
                      </DropdownMenuItem>
                    </DropdownMenuGroup>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      render={
                        <a
                          href={MYBLUE_PORTAL.userManagement}
                          target="_blank"
                          rel="noopener noreferrer"
                        />
                      }
                    >
                      <UsersIcon
                        className="size-4 text-muted-foreground shrink-0"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      User management
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => setLoggedIn(false)}>
                      <LogOutIcon
                        className="size-4 text-muted-foreground shrink-0"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                      Log out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Button
                    type="button"
                    variant="ghost"
                    className="gap-1 sm:gap-1.5 px-1.5 sm:px-2 h-9 font-medium text-[color:var(--demo-navy)] text-xs sm:text-sm"
                    onClick={() => setLoggedIn(true)}
                  >
                    <UserIcon className="size-4" strokeWidth={1.75} />
                    <span className="max-[380px]:sr-only">Login</span>
                  </Button>
                  <Button
                    type="button"
                    className="sm:ml-1 px-2 sm:px-3 rounded-md h-9 font-medium text-white text-xs sm:text-sm shrink-0"
                    style={{ backgroundColor: NAVY }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = NAVY_HOVER
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = NAVY
                    }}
                  >
                    Register
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>

        {catalogOpen ? (
          <div
            className={cn(
              "top-full z-10 absolute inset-x-0 max-h-[min(70vh,560px)] overflow-y-auto",
              "border-t border-border/70 bg-background",
              "shadow-[0_12px_28px_rgba(0,34,60,0.12)]"
            )}
          >
            <div className="flex md:flex-row flex-col mx-auto max-w-6xl md:max-h-[min(70vh,560px)] md:overflow-hidden">
              <nav
                className="border-border/70 md:border-r md:w-56 lg:w-64 shrink-0"
                aria-label="Catalog categories"
              >
                <ul className="flex md:flex-col gap-1 px-2 md:px-0 py-2 md:py-3 border-border/70 border-b md:border-b-0 md:overflow-visible overflow-x-auto">
                  {CATALOG_NAV.map((cat) => {
                    const isActive = cat.id === activeCategoryId
                    return (
                      <li key={cat.id} className="md:w-full shrink-0">
                        <button
                          type="button"
                          onMouseEnter={() => setActiveCategoryId(cat.id)}
                          onFocus={() => setActiveCategoryId(cat.id)}
                          onClick={() => setActiveCategoryId(cat.id)}
                          className={cn(
                            "flex items-center gap-2 px-3 py-2 rounded-md md:rounded-none md:rounded-r-lg w-full font-medium text-sm text-left whitespace-nowrap",
                            isActive
                              ? "bg-slate-200/80 text-[color:var(--demo-navy)] md:bg-slate-200/90"
                              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                          )}
                        >
                          <span className="flex-1 min-w-0">{cat.label}</span>
                          <ChevronRightIcon
                            className="opacity-50 size-4 shrink-0"
                            aria-hidden
                          />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </nav>
              <div className="flex-1 px-4 lg:px-8 py-6 min-w-0 md:overflow-y-auto">
                <p className="mb-4 font-semibold text-muted-foreground text-xs uppercase tracking-wide">
                  {activeCategory.label}
                </p>
                <div className="gap-8 grid sm:grid-cols-2 lg:grid-cols-4">
                  {activeCategory.groups.map((group) => (
                    <div key={group.title}>
                      <p className="font-heading font-semibold text-[color:var(--demo-navy)] text-sm">
                        {group.title}
                      </p>
                      <ul className="space-y-2 mt-3">
                        {group.links.map((link) => (
                          <li key={link.label}>
                            <Link
                              href={link.href}
                              className="text-[color:var(--demo-mega-link)] text-sm hover:underline"
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>

      <div
        className={cn(
          "z-40 relative bg-background border-border/80 border-b",
          "[--demo-mega-link:#1381be] [--demo-navy-hover:#002a47] [--demo-navy:#00365c]"
        )}
      >
        <div className="flex sm:flex-row flex-col sm:justify-between sm:items-center gap-1.5 sm:gap-2 mx-auto px-4 py-1 sm:py-1.5 max-w-6xl">
          <nav
            className="flex flex-wrap items-center gap-x-3 gap-y-1 text-muted-foreground text-xs"
            aria-label="Quick links"
          >
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 hover:text-[#00365c]"
            >
              <TagIcon className="opacity-80 size-3.5 shrink-0" aria-hidden />
              Promotions
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 hover:text-[#00365c]"
            >
              <LayoutDashboardIcon
                className="opacity-80 size-3.5 shrink-0"
                aria-hidden
              />
              Customer Portal
            </Link>
            <Link
              href="#"
              className="inline-flex items-center gap-1.5 hover:text-[#00365c]"
            >
              <HeadphonesIcon
                className="opacity-80 size-3.5 shrink-0"
                aria-hidden
              />
              Help Center
            </Link>
          </nav>

          <div className="flex flex-wrap sm:justify-end items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-muted-foreground text-xs">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://flagcdn.com/w20/be.png"
                width={20}
                height={15}
                alt=""
                className="ring-border/80 rounded-[1px] ring-1 w-auto h-3"
              />
              <span className="sr-only">Country: Belgium</span>
            </span>
            <DropdownMenu>
              <DropdownMenuTrigger
                className={cn(
                  "inline-flex items-center gap-1.5 bg-background px-2 border border-border/80 rounded-md outline-none h-7 font-medium text-xs",
                  "hover:bg-muted/40 focus-visible:ring-2 focus-visible:ring-ring"
                )}
              >
                <GlobeIcon className="size-3.5 text-muted-foreground" />
                {language}
                <ChevronDownIcon className="opacity-60 size-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-[9rem]">
                <DropdownMenuRadioGroup
                  value={language}
                  onValueChange={(v) => setLanguage(v as LangCode)}
                >
                  {(["NL", "FR", "EN", "DE"] as const).map((code) => (
                    <DropdownMenuRadioItem key={code} value={code}>
                      {code}
                    </DropdownMenuRadioItem>
                  ))}
                </DropdownMenuRadioGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </>
  )
}

export function EcommerceStorefrontLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className="flex flex-col min-h-svh">
      <div className="bg-primary py-2 font-medium text-[0.7rem] text-primary-foreground sm:text-xs text-center">
        <span className="tabular-nums">
          Registered installers — project pricing & dedicated support
        </span>
        <span className="opacity-70 mx-2" aria-hidden>
          ·
        </span>
        <span>
          Airco season prep — stock units, accessories & lead-time visibility
        </span>
      </div>

      <EcommerceDemoHeader />

      {children}
    </div>
  )
}

export function EcommerceDemoFooter() {
  return (
    <footer className="bg-muted/40 py-10 border-border border-t">
      <div className="gap-8 grid sm:grid-cols-4 mx-auto px-4 max-w-6xl text-sm">
        <div className="sm:col-span-2">
          <p className="font-heading font-semibold text-foreground">
            Van Marcke NV
          </p>
          <p className="mt-2 text-muted-foreground text-xs">
            Fictitious storefront demo for the{" "}
            <Link
              href="/"
              className="text-primary hover:underline underline-offset-4"
            >
              VM Design Guide
            </Link>
            — patterns only, no live commerce.
          </p>
        </div>
        <div>
          <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
            Shop
          </p>
          <ul className="space-y-2 mt-3 text-muted-foreground">
            <li>
              <button type="button" className="hover:text-foreground">
                New in
              </button>
            </li>
            <li>
              <button type="button" className="hover:text-foreground">
                Sale
              </button>
            </li>
            <li>
              <button type="button" className="hover:text-foreground">
                Gift cards
              </button>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
            Help
          </p>
          <ul className="space-y-2 mt-3 text-muted-foreground">
            <li>
              <button type="button" className="hover:text-foreground">
                Orders
              </button>
            </li>
            <li>
              <button type="button" className="hover:text-foreground">
                Shipping
              </button>
            </li>
            <li>
              <Link href="/style" className="hover:text-foreground">
                Style guide
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-border mt-10 pt-6 mx-auto px-4 max-w-6xl border-t text-muted-foreground text-xs text-center">
        © 2026 Van Marcke NV - LAR BLOK Z 5, 8511 Kortrijk, België -
        ondernemingsnr: 0443.336.223 - Alle prijzen zijn exclusief BTW
      </div>
    </footer>
  )
}

export function EcommerceDemo() {
  return (
    <EcommerceStorefrontLayout>
      <section
        className="bg-white border-border border-b"
        aria-label="Seasonal campaign"
      >
        <div className="mx-auto px-4 pt-4 sm:pt-5 pb-6 sm:pb-8 max-w-6xl">
          <Link
            href={demoProductHref(DEMO_SEARCH_FALLBACK_SLUG)}
            className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            aria-label="Airco season campaign — view featured inline duct fan"
          >
            <Image
              src="/HERO-BANNER-WS-BENL-2605.png"
              alt="Ready. Set. Airco! Van Marcke helpt je klaarstomen voor het aircoseizoen."
              width={5329}
              height={833}
              className="w-full h-auto"
              priority
              sizes="(max-width: 1152px) 100vw, 1152px"
            />
          </Link>
          <div className="mt-5 sm:mt-6 max-w-3xl">
            <h2 className="font-heading font-semibold text-[color:var(--demo-navy)] text-2xl sm:text-3xl tracking-tight">
              Welcome to Van Marcke Blue
            </h2>
            <p className="mt-2 max-w-2xl text-muted-foreground text-sm sm:text-base leading-relaxed">
              Your partner for sanitary, HVAC and site essentials
            </p>
          </div>
        </div>
      </section>

      <div className="bg-muted/20 px-4 py-2 border-border/60 border-b">
        <div className="flex mx-auto max-w-6xl">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "-ml-2 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            <ArrowLeftIcon className="size-3.5" aria-hidden />
            Go back to design guide
          </Link>
        </div>
      </div>

      <main className="flex-1">
        {/* Category tiles — desktop/tablet only; on mobile the catalog drawer carries the tree */}
        <section
          className="hidden md:block bg-secondary/30 py-8 border-border border-b"
          aria-label="Shop by category"
        >
          <div className="mx-auto px-4 max-w-6xl">
            <h2 className="font-heading font-semibold text-foreground text-base sm:text-lg">
              Shop by category
            </h2>
            <ul className="gap-2 sm:gap-2.5 lg:gap-3 grid grid-cols-3 lg:grid-cols-5 mt-4">
              {SHOP_BY_CATEGORY_TILES.map((tile) => (
                <li key={tile.slug}>
                  <CategoryTileCard tile={tile} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Product grid */}
        <section className="py-10" aria-labelledby="grid-heading">
          <div className="mx-auto px-4 max-w-6xl">
            <div className="flex sm:flex-row flex-col sm:justify-between sm:items-end gap-4">
              <div>
                <h2
                  id="grid-heading"
                  className="font-heading font-semibold text-foreground text-lg"
                >
                  Best sellers
                </h2>
                <p className="mt-1 text-muted-foreground text-sm">
                  Sanitary and HVAC trade assortment — compact tiles, from-prices
                  on the card, variant choice on the product page.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <p className="tabular-nums text-muted-foreground text-xs">
                  Showing 6 of 24
                </p>
                <Select defaultValue="featured">
                  <SelectTrigger size="sm" id="demo-sort">
                    <span className="text-muted-foreground">Sort:</span>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-asc">
                      Price, low to high
                    </SelectItem>
                    <SelectItem value="price-desc">
                      Price, high to low
                    </SelectItem>
                    <SelectItem value="newest">Newest</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="gap-2.5 sm:gap-3 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 mt-8">
              {DEMO_PRODUCTS.map((p) => {
                const { price: fromPrice } = demoProductListingPrice(p)
                return (
                  <article key={p.slug}>
                    <Card
                      size="sm"
                      className="h-full gap-0 py-0 shadow-none transition-[box-shadow,ring-color] hover:ring-foreground/15"
                    >
                      <div className="flex flex-col gap-2 px-2.5 sm:px-3 pt-2.5">
                        <Link
                          href={demoProductHref(p.slug)}
                          className="self-center w-full max-w-[7.5rem] sm:max-w-[10rem] outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-md"
                        >
                          <div className="relative rounded-md ring-1 ring-foreground/10 w-full aspect-[4/5] overflow-hidden">
                            <ProductPlaceholder className="absolute inset-0 rounded-none aspect-auto size-full min-h-0 min-w-0 [&_svg]:size-6" />
                            {p.tag ? (
                              <Badge className="top-1 left-1 absolute max-w-[calc(100%-0.5rem)] truncate shadow-sm text-[0.6rem] px-1 py-px leading-tight">
                                {p.tag}
                              </Badge>
                            ) : null}
                          </div>
                        </Link>
                      </div>
                      <Separator className="data-horizontal:w-full shrink-0" />
                      <div className="flex flex-col gap-2 px-2.5 sm:px-3 pb-2.5 pt-2">
                        <Link
                          href={demoProductHref(p.slug)}
                          className="block min-h-0 rounded-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                          <CardTitle className="line-clamp-2 min-h-[2.5rem] font-medium text-[0.8125rem] text-foreground leading-snug">
                            {p.name}
                          </CardTitle>
                        </Link>
                        <div className="flex w-full max-w-full items-center justify-between gap-2">
                          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                            <span className="text-muted-foreground text-[0.6rem] leading-none uppercase tracking-wide">
                              From
                            </span>
                            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0">
                              <span className="font-semibold tabular-nums text-foreground text-xs">
                                €{fromPrice.toFixed(2)}
                              </span>
                            </div>
                          </div>
                          <Link
                            href={demoProductHref(p.slug)}
                            className={cn(
                              buttonVariants({
                                size: "icon",
                                variant: "secondary",
                              }),
                              "size-10 shrink-0 rounded-md"
                            )}
                            aria-label={`${p.name}: choose variant on product page`}
                            title="Choose variant"
                          >
                            <ChevronRightIcon className="size-4" aria-hidden />
                          </Link>
                        </div>
                      </div>
                    </Card>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        <Separator />

        {/* Trust */}
        <section className="bg-muted/30 py-10">
          <div className="gap-8 grid sm:grid-cols-3 mx-auto px-4 max-w-6xl">
            <div className="flex gap-3">
              <div className="flex justify-center items-center bg-secondary rounded-lg size-10 shrink-0">
                <TruckIcon className="size-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-heading font-medium text-foreground text-sm">
                  Fast delivery
                </p>
                <p className="mt-1 text-muted-foreground text-xs">
                  Free over $75. Real-time carrier rates at checkout.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex justify-center items-center bg-secondary rounded-lg size-10 shrink-0">
                <RotateCcwIcon className="size-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-heading font-medium text-foreground text-sm">
                  Easy returns
                </p>
                <p className="mt-1 text-muted-foreground text-xs">
                  30-day policy, prepaid label in account.
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex justify-center items-center bg-secondary rounded-lg size-10 shrink-0">
                <ShieldCheckIcon className="size-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="font-heading font-medium text-foreground text-sm">
                  Secure checkout
                </p>
                <p className="mt-1 text-muted-foreground text-xs">
                  PCI-minded flows: saved cards, wallets, and BNPL hooks.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-12 border-border border-t">
          <div className="mx-auto px-4 max-w-6xl">
            <div className="bg-primary/10 px-6 sm:px-10 py-8 sm:py-10 rounded-xl ring-1 ring-primary/20">
              <div className="mx-auto max-w-xl text-center">
                <h2 className="font-heading font-semibold text-foreground text-lg">
                  Get launches and exclusive codes
                </h2>
                <p className="mt-2 text-muted-foreground text-sm">
                  Classic capture row—pair with your ESP or CRM at integration
                  time.
                </p>
                <form
                  className="flex sm:flex-row flex-col gap-2 mx-auto mt-6 max-w-md"
                  onSubmit={(e) => e.preventDefault()}
                >
                  <Label htmlFor="demo-newsletter-email" className="sr-only">
                    Email address
                  </Label>
                  <Input
                    id="demo-newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@company.com"
                    className="flex-1 bg-background h-10"
                  />
                  <Button type="submit" className="sm:w-auto">
                    Subscribe
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <EcommerceDemoFooter />
    </EcommerceStorefrontLayout>
  )
}
