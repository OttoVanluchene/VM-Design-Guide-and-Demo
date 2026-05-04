/** Demo brut figures use 21% VAT on net (replace with SAP fields in production). */
export type DemoProductVariant = {
  /** SAP material number */
  materialNumber: string
  /** Variant-specific description (e.g. height, finish). */
  description: string
  /** Unit price excl. VAT (net) */
  priceNet: number
  /** Unit price incl. VAT (brut) */
  priceBrut: number
  /** Optional PDP stock row; when omitted, demo UI cycles by row index. */
  stockStatus?: "available" | "limited" | "delivery"
}

export type DemoProductPdfLink = {
  label: string
  /** Demo uses `#`; replace with real asset URLs in production. */
  href: string
}

export type DemoProduct = {
  slug: string
  /** Base product title — no variant-specific attributes */
  name: string
  tag: string | null
  /** Shown as badges on the PDP (e.g. ErP, trade lines). */
  pdpBadges: string[]
  description: string
  specs: string
  shipping: string
  /** Long-form technical / documentation copy for the PDP (not the PDF list). */
  technicalDocs: string
  /** PDF downloads shown on the PDP — max 5 in the UI. */
  pdfLinks: readonly DemoProductPdfLink[]
  variants: readonly DemoProductVariant[]
}

/** Lowest net-priced variant — used on PLP (“from” price). */
export function demoProductListingPrice(p: DemoProduct): { price: number } {
  let best = p.variants[0]
  for (const v of p.variants) {
    if (v.priceNet < best.priceNet) best = v
  }
  return { price: best.priceNet }
}

export const DEMO_PRODUCTS = [
  {
    slug: "wall-hung-toilet-frame-h112",
    name: "Wall-hung toilet frame + concealed cistern",
    tag: "Installers",
    pdpBadges: ["Installers", "Quick ship"],
    description:
      "Galvanised steel frame with height-adjustable feet, sound-insulated cistern, and front-actuation ready for flush plates. Suitable for drywall and solid walls.",
    specs:
      "frame load: 400 kg · cistern: 3/6 L dual flush · sound class: group I · norm: EN 14055 · stud spacing: 230 / 600 mm · galvanising: hot-dip zinc · feet: height-adjustable ±20 mm · cistern: lined for condensation · warranty: 10 years structural · supply connection: G½ cold only",
    shipping:
      "Oversize — branch pickup or scheduled delivery. Returns in unopened packaging within 14 days.",
    technicalDocs:
      "Installation sheet (PDF), flush plate compatibility matrix, and water connection diagram. BIM object available on request.",
    pdfLinks: [
      { label: "Installation guide", href: "#" },
      { label: "Flush plate compatibility matrix", href: "#" },
      { label: "Water connection diagram", href: "#" },
      { label: "Product datasheet", href: "#" },
    ] as const,
    variants: [
      {
        materialNumber: "4017823401",
        description:
          "Wall-hung toilet frame with concealed cistern, installation height H98 cm",
        priceNet: 175,
        priceBrut: 211.75,
      },
      {
        materialNumber: "4017823402",
        description:
          "Wall-hung toilet frame with concealed cistern, installation height H112 cm",
        priceNet: 189,
        priceBrut: 228.69,
      },
      {
        materialNumber: "4017823403",
        description:
          "Wall-hung toilet frame with concealed cistern, installation height H120 cm",
        priceNet: 199,
        priceBrut: 240.79,
      },
    ] as const,
  },
  {
    slug: "thermostatic-shower-mixer-2way",
    name: "Thermostatic shower mixer, 2-way concealed body",
    tag: null,
    pdpBadges: ["Trade favourite"],
    description:
      "Concealed thermostatic mixer with two outlets, anti-scald 38 °C stop, and ceramic cartridges for long service life in commercial wet rooms.",
    specs:
      "connections: ½\" · max. flow @ 3 bar: 26 l/min · temperature stability per EN 1111 · cartridge: ceramic disc · body: brass concealed part · anti-scald stop: 38 °C · outlets: 2-way diverter · max. static pressure: 10 bar · finish warranty: 5 years (PVD)",
    shipping: "Ships in 24–48 h. Compact carton — standard parcel rates.",
    technicalDocs:
      "Dimensional drawing, service manual, and spare parts list (PDF). Declarations of conformity linked from the datasheet.",
    pdfLinks: [
      { label: "Installation & service manual", href: "#" },
      { label: "Dimensional drawing", href: "#" },
      { label: "Spare parts list", href: "#" },
      { label: "Declaration of conformity", href: "#" },
      { label: "Technical datasheet", href: "#" },
    ] as const,
    variants: [
      {
        materialNumber: "4021567890",
        description:
          "Thermostatic shower mixer 2-way concealed body, chrome finish",
        priceNet: 342,
        priceBrut: 413.82,
      },
      {
        materialNumber: "4021567891",
        description:
          "Thermostatic shower mixer 2-way concealed body, brushed nickel finish",
        priceNet: 358,
        priceBrut: 433.18,
      },
      {
        materialNumber: "4021567892",
        description:
          "Thermostatic shower mixer 2-way concealed body, matt black finish",
        priceNet: 368,
        priceBrut: 445.28,
      },
    ] as const,
  },
  {
    slug: "inline-duct-fan-ec-125",
    name: "Inline duct fan, EC motor",
    tag: "ErP 2018",
    pdpBadges: ["ErP 2018", "EC motor"],
    description:
      "Mixed-flow inline fan for residential and light commercial ventilation. EC motor for low standby power, smooth speed control via 0–10 V or PWM, and quiet operation in ceiling voids.",
    specs:
      "spigot: Ø125 mm · airflow (free): up to 530 m³/h · motor: EC · IP44 · sound: from 32 dB(A) at 3 m · max. power: 45 W · casing: galvanised steel · ambient: −20 °C to +60 °C · control: 0–10 V or PWM · ErP 2018: compliant class",
    shipping:
      "Stock item — ships same day when ordered before 14:00. Suitable for parcel post.",
    technicalDocs:
      "Performance curves (PDF), wiring diagram for 0–10 V / PWM, and acoustic report. STEP geometry for duct routing.",
    pdfLinks: [
      { label: "Performance curves", href: "#" },
      { label: "Wiring — 0–10 V / PWM", href: "#" },
      { label: "Acoustic report", href: "#" },
      { label: "Installation guide", href: "#" },
    ] as const,
    variants: [
      {
        materialNumber: "4039012201",
        description: "Inline duct fan EC motor, spigot Ø100 mm",
        priceNet: 142,
        priceBrut: 171.82,
      },
      {
        materialNumber: "4039012202",
        description: "Inline duct fan EC motor, spigot Ø125 mm",
        priceNet: 156,
        priceBrut: 188.76,
      },
      {
        materialNumber: "4039012203",
        description: "Inline duct fan EC motor, spigot Ø160 mm",
        priceNet: 178,
        priceBrut: 215.38,
      },
    ] as const,
  },
  {
    slug: "rimless-close-coupled-wc",
    name: "Rimless close-coupled WC with soft-close seat",
    tag: "New",
    pdpBadges: ["New"],
    description:
      "Rimless bowl for easier cleaning, close-coupled cistern with dual flush, and slim soft-close seat included. Outlet: horizontal or vertical P-trap adapters available separately.",
    specs:
      "outlet: P-trap · flush: 3/4.5 L · seat: UF with soft-close · norm: EN 997 · bowl: rimless vitreous china · seat fixing: top-fix quick release · water inlet: bottom rear · projection: 655 mm · water label: class A · included: fixings & wax ring",
    shipping: "Fragile — pallet or branch collection recommended.",
    technicalDocs:
      "CE declaration, installation and maintenance guide, and water label schedule. Exploded view for seat and fittings.",
    pdfLinks: [
      { label: "Installation & maintenance guide", href: "#" },
      { label: "CE declaration", href: "#" },
      { label: "Water label schedule", href: "#" },
      { label: "Exploded view — seat & fittings", href: "#" },
    ] as const,
    variants: [
      {
        materialNumber: "4045120088",
        description:
          "Rimless close-coupled WC with soft-close seat, horizontal P-trap outlet",
        priceNet: 428,
        priceBrut: 517.88,
      },
      {
        materialNumber: "4045120089",
        description:
          "Rimless close-coupled WC with soft-close seat, vertical P-trap outlet",
        priceNet: 418,
        priceBrut: 505.78,
      },
    ] as const,
  },
  {
    slug: "towel-radiator-1200-anthracite",
    name: "Design towel radiator 1200 × 500 mm, anthracite",
    tag: null,
    pdpBadges: ["Designer", "Flat panel"],
    description:
      "Flat-panel towel radiator with anthracite powder coat. Connections bottom opposite ends — compatible with standard TRVs and lockshields.",
    specs:
      "dimensions: 1200 × 500 mm · heat output @ ΔT50: ~550 W · connections: ½\" BSP · max. working pressure: 10 bar · finish: RAL 7016 anthracite powder · test pressure: 13 bar · water content: 3.2 L · mounting: wall brackets included · norm: EN 442 · compatible: TRV & lockshield standard",
    shipping: "Long length surcharge may apply. Free hub delivery over threshold.",
    technicalDocs:
      "Heat output correction tables, mounting template, and chemical resistance note for treated water systems.",
    pdfLinks: [
      { label: "Mounting template", href: "#" },
      { label: "Heat output correction tables", href: "#" },
      { label: "Chemical resistance note", href: "#" },
    ] as const,
    variants: [
      {
        materialNumber: "4050334410",
        description:
          "Towel radiator 1200 × 500 mm anthracite, connections bottom opposite ends",
        priceNet: 512,
        priceBrut: 619.52,
      },
      {
        materialNumber: "4050334411",
        description:
          "Towel radiator 1200 × 500 mm anthracite, connections bottom same side",
        priceNet: 498,
        priceBrut: 602.58,
      },
    ] as const,
  },
  {
    slug: "heat-recovery-ventilation-250",
    name: "Heat recovery ventilation unit, up to 250 m³/h",
    tag: "Low stock",
    pdpBadges: ["Low stock", "HRU"],
    description:
      "Compact counter-flow heat exchanger for houses and small commercial units. Bypass for summer ventilation, frost protection, and integrated humidity boost option.",
    specs:
      "nominal airflow: 250 m³/h · heat recovery efficiency: up to 93 % (dry) · electrics: 230 V · ErP compliant · exchanger: counter-flow polymer · frost protection: automatic recirculation · filters: G4 supply & extract · summer bypass: motorised · standby power: < 1 W · humidity boost: optional sensor",
    shipping:
      "Project pricing — contact branch for liftgate and kerbside options. Typically 5–7 working days.",
    technicalDocs:
      "Commissioning guide, Modbus register map, and network security checklist. Factory test certificate per unit.",
    pdfLinks: [
      { label: "Commissioning guide", href: "#" },
      { label: "Modbus register map", href: "#" },
      { label: "Network security checklist", href: "#" },
      { label: "Factory test certificate template", href: "#" },
      { label: "Technical specification", href: "#" },
    ] as const,
    variants: [
      {
        materialNumber: "4062001101",
        description:
          "HRU 250 m³/h with basic LCD controller, counter-flow heat exchanger",
        priceNet: 1845,
        priceBrut: 2232.45,
      },
      {
        materialNumber: "4062001102",
        description:
          "HRU 250 m³/h with Modbus / BMS interface, counter-flow heat exchanger",
        priceNet: 1965,
        priceBrut: 2377.65,
      },
      {
        materialNumber: "4062001103",
        description:
          "HRU 250 m³/h with cloud gateway kit, counter-flow heat exchanger",
        priceNet: 2095,
        priceBrut: 2534.95,
      },
    ] as const,
  },
] as const satisfies readonly DemoProduct[]

export function getDemoProduct(slug: string): DemoProduct | undefined {
  return DEMO_PRODUCTS.find((p) => p.slug === slug)
}

export function demoProductHref(slug: string): string {
  return `/demo/ecommerce/p/${slug}`
}

/** Default PDP when search is empty or has no demo match (HVAC example). */
export const DEMO_SEARCH_FALLBACK_SLUG = "inline-duct-fan-ec-125" as const

/** Demo search: Enter always lands on a product page — match query to a SKU or fallback. */
export function resolveDemoProductSlugFromSearchQuery(query: string): string {
  const q = query.trim().toLowerCase()
  if (!q) return DEMO_SEARCH_FALLBACK_SLUG

  const fullNameHit = DEMO_PRODUCTS.find((p) =>
    p.name.toLowerCase().includes(q)
  )
  if (fullNameHit) return fullNameHit.slug

  const slugHit = DEMO_PRODUCTS.find(
    (p) => p.slug.includes(q) || q.replace(/\s+/g, "-") === p.slug
  )
  if (slugHit) return slugHit.slug

  for (const word of q.split(/\s+/).filter((w) => w.length >= 2)) {
    const hit = DEMO_PRODUCTS.find((p) => p.name.toLowerCase().includes(word))
    if (hit) return hit.slug
  }

  return DEMO_SEARCH_FALLBACK_SLUG
}
