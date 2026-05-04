"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState } from "react"
import {
  CheckCircle2Icon,
  CheckIcon,
  ClockIcon,
  CreditCardIcon,
  FileTextIcon,
  Loader2Icon,
  MapPinIcon,
  PencilIcon,
  PlusIcon,
  ReceiptIcon,
  ShieldCheckIcon,
  StoreIcon,
  TruckIcon,
} from "lucide-react"
import { Radio } from "@base-ui/react/radio"
import { RadioGroup } from "@base-ui/react/radio-group"

import { Button, buttonVariants } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import {
  DEMO_CART_LINES,
  DEMO_ECOMMERCE_VAT_RATE,
  type DemoCartLine,
  demoCartBtwAmount,
  demoCartLineTotalNet,
  demoCartSubtotalNet,
  demoCartTotalBrut,
} from "@/lib/ecommerce-demo-cart"
import {
  DEMO_DELIVERY_ADDRESSES,
  DEMO_INVOICE_ADDRESS,
  DEMO_PICKUP_STORES,
  type DemoDeliveryAddress,
  demoCheckoutSuccessHref,
  demoLineShipStatus,
  formatDemoDate,
  generateDemoOrderNumber,
  nextBusinessDayISO,
} from "@/lib/ecommerce-demo-checkout"
import { demoProductHref } from "@/lib/ecommerce-demo-products"
import { cn } from "@/lib/utils"

import { ProductPlaceholder } from "./product-placeholder"

const contentWidth = "mx-auto w-full max-w-6xl px-4"

function formatEur(n: number): string {
  return `€${n.toFixed(2)}`
}

function CartLineShipHint({
  line,
  selectedDateISO,
}: {
  line: DemoCartLine
  selectedDateISO: string
}) {
  const { status, earliestISO } = demoLineShipStatus(line, selectedDateISO)
  const earliestLabel = formatDemoDate(earliestISO)

  const labelClass = "text-xs sm:text-sm text-muted-foreground"
  const dateClass =
    "font-semibold tabular-nums text-foreground text-base sm:text-lg leading-snug"
  const iconClass = "size-5 shrink-0 sm:size-6"
  const noteClass = "text-xs sm:text-sm text-muted-foreground"

  if (status === "on-time") {
    return (
      <p className="mt-2 flex items-center gap-2.5 text-sm leading-snug sm:gap-3">
        <CheckCircle2Icon
          className={cn(
            iconClass,
            "text-emerald-600 dark:text-emerald-400"
          )}
          aria-hidden
        />
        <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
          <span className={labelClass}>Earliest</span>
          <span className={dateClass}>{earliestLabel}</span>
        </span>
      </p>
    )
  }

  if (status === "slow") {
    return (
      <p className="mt-2 flex items-center gap-2.5 text-sm leading-snug sm:gap-3">
        <ClockIcon
          className={cn(iconClass, "text-amber-600 dark:text-amber-500")}
          aria-hidden
        />
        <span className="flex min-w-0 flex-1 flex-col gap-1">
          <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className={labelClass}>Earliest</span>
            <span className={dateClass}>{earliestLabel}</span>
          </span>
          <span className={noteClass}>
            — fits your date, extended lead time.
          </span>
        </span>
      </p>
    )
  }

  return (
    <p className="mt-2 flex items-center gap-2.5 text-sm leading-snug sm:gap-3">
      <ClockIcon
        className={cn(iconClass, "text-amber-600 dark:text-amber-500")}
        aria-hidden
      />
      <span className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <span className={labelClass}>Earliest</span>
        <span className={dateClass}>{earliestLabel}</span>
      </span>
    </p>
  )
}

type CheckoutStep = 1 | 2 | 3
type DeliveryMethod = "pickup" | "delivery"
type PaymentMethod = "card" | "credit"

const STEPS: { id: CheckoutStep; label: string }[] = [
  { id: 1, label: "Delivery" },
  { id: 2, label: "Payment" },
  { id: 3, label: "Confirm" },
]

function Stepper({
  current,
  maxVisited,
  onSelect,
}: {
  current: CheckoutStep
  maxVisited: CheckoutStep
  onSelect: (step: CheckoutStep) => void
}) {
  return (
    <ol
      className="flex items-center gap-1 sm:gap-2 w-full"
      aria-label="Checkout progress"
    >
      {STEPS.map((s, i) => {
        const isCurrent = s.id === current
        const isCompleted = s.id < current
        const isClickable = s.id <= maxVisited && !isCurrent
        return (
          <li
            key={s.id}
            className="flex flex-1 last:flex-none items-center gap-1 sm:gap-2"
          >
            <button
              type="button"
              onClick={() => {
                if (isClickable) onSelect(s.id)
              }}
              disabled={!isClickable}
              aria-current={isCurrent ? "step" : undefined}
              className={cn(
                "group flex items-center gap-2 sm:gap-2.5 px-1.5 sm:px-2 py-1.5 rounded-md outline-none transition-colors",
                "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                isClickable && "cursor-pointer hover:bg-muted/40",
                !isClickable && "cursor-default"
              )}
            >
              <span
                className={cn(
                  "flex justify-center items-center rounded-full min-w-6 sm:min-w-7 min-h-6 sm:min-h-7 size-6 sm:size-7 font-semibold tabular-nums text-xs sm:text-sm leading-none transition-[box-shadow,transform] shrink-0",
                  isCompleted &&
                    "bg-primary text-primary-foreground ring-1 ring-primary/80",
                  isCurrent &&
                    "scale-105 bg-primary text-primary-foreground shadow-sm ring-2 ring-primary ring-offset-2 ring-offset-background",
                  !isCompleted &&
                    !isCurrent &&
                    "bg-muted/80 text-muted-foreground ring-1 ring-border"
                )}
              >
                {isCompleted ? (
                  <CheckIcon className="size-3.5 sm:size-4" aria-hidden />
                ) : (
                  s.id
                )}
              </span>
              <span
                className={cn(
                  "font-heading font-medium text-xs sm:text-sm whitespace-nowrap",
                  isCurrent && "font-semibold text-primary",
                  isCompleted && "text-foreground",
                  !isCurrent && !isCompleted && "text-muted-foreground"
                )}
              >
                {s.label}
              </span>
            </button>
            {i < STEPS.length - 1 ? (
              <span
                className={cn(
                  "flex-1 h-px",
                  s.id < current ? "bg-primary" : "bg-border"
                )}
                aria-hidden
              />
            ) : null}
          </li>
        )
      })}
    </ol>
  )
}

function RadioOptionCard({
  value,
  title,
  description,
  icon,
  rightSlot,
}: {
  value: string
  title: string
  description?: string
  icon?: React.ReactNode
  rightSlot?: React.ReactNode
}) {
  return (
    <Radio.Root
      value={value}
      className={cn(
        "relative flex items-start gap-3 px-4 sm:px-4 py-3.5 sm:py-4 outline-none w-full text-left cursor-pointer",
        "border-t border-border/60 bg-background transition-colors first:border-t-0",
        "hover:bg-muted/20",
        "focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "data-checked:bg-primary/5 data-checked:hover:bg-primary/5",
        "data-checked:[&_[data-slot=radio-dot]]:bg-primary data-checked:[&_[data-slot=radio-dot]]:ring-primary"
      )}
    >
      <span
        data-slot="radio-dot"
        className="flex justify-center items-center bg-background mt-0.5 rounded-full ring-1 ring-input size-4 shrink-0"
        aria-hidden
      >
        <Radio.Indicator className="bg-primary-foreground rounded-full size-1.5" />
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {icon}
          <span className="font-heading font-medium text-foreground sm:text-[0.95rem] text-sm leading-tight">
            {title}
          </span>
        </div>
        {description ? (
          <p className="mt-1 text-muted-foreground sm:text-[0.8125rem] text-xs leading-snug">
            {description}
          </p>
        ) : null}
        {rightSlot}
      </div>
    </Radio.Root>
  )
}

function AddressCard({
  title,
  lines,
  hint,
  className,
}: {
  title: string
  lines: string[]
  hint?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "bg-background p-3 sm:p-4 ring-border/70 rounded-lg ring-1 text-sm",
        className
      )}
    >
      <p className="font-heading font-medium text-foreground text-xs sm:text-sm uppercase tracking-wide">
        {title}
      </p>
      <ul className="space-y-0.5 mt-2 text-foreground leading-snug">
        {lines.map((l, i) => (
          <li key={i} className={i === 0 ? "font-medium" : ""}>
            {l}
          </li>
        ))}
      </ul>
      {hint ? (
        <p className="mt-2 text-[0.7rem] text-muted-foreground leading-snug">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

function deliveryAddressLines(addr: DemoDeliveryAddress): string[] {
  return [
    addr.label,
    addr.company,
    addr.street,
    `${addr.zip} ${addr.city}`,
    "België",
  ]
}

export function EcommerceCheckout() {
  const router = useRouter()
  const [step, setStep] = useState<CheckoutStep>(1)
  const [maxVisited, setMaxVisited] = useState<CheckoutStep>(1)

  const [deliveryMethod, setDeliveryMethod] =
    useState<DeliveryMethod>("delivery")
  const [pickupStoreId, setPickupStoreId] = useState<string>(
    DEMO_PICKUP_STORES[4]?.id ?? DEMO_PICKUP_STORES[0].id
  )
  const [pickupDate, setPickupDate] = useState<string>(() =>
    nextBusinessDayISO(2)
  )
  const [deliveryAddressId, setDeliveryAddressId] = useState<string | null>(
    DEMO_DELIVERY_ADDRESSES[0]?.id ?? null
  )
  const [deliveryDate, setDeliveryDate] = useState<string>(() =>
    nextBusinessDayISO(3)
  )

  const [siteReference, setSiteReference] = useState<string>("")
  const [separateInvoice, setSeparateInvoice] = useState<boolean>(false)
  const [driverRemark, setDriverRemark] = useState<string>("")

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card")

  const [addressDialogOpen, setAddressDialogOpen] = useState<boolean>(false)
  const [addressDialogValue, setAddressDialogValue] = useState<string | null>(
    deliveryAddressId
  )

  const [redirecting, setRedirecting] = useState<boolean>(false)

  const subtotalNet = useMemo(() => demoCartSubtotalNet(DEMO_CART_LINES), [])
  const btw = demoCartBtwAmount(subtotalNet)
  const totalBrut = demoCartTotalBrut(subtotalNet)

  const selectedStore =
    DEMO_PICKUP_STORES.find((s) => s.id === pickupStoreId) ??
    DEMO_PICKUP_STORES[0]
  const selectedDeliveryAddress =
    DEMO_DELIVERY_ADDRESSES.find((a) => a.id === deliveryAddressId) ?? null

  const canContinueStep1 =
    deliveryMethod === "pickup"
      ? Boolean(pickupStoreId && pickupDate)
      : Boolean(selectedDeliveryAddress && deliveryDate)

  function goToStep(next: CheckoutStep) {
    setStep(next)
    setMaxVisited((prev) => (next > prev ? next : prev))
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  function placeOrder() {
    const orderNumber = generateDemoOrderNumber()
    const params = new URLSearchParams({
      o: orderNumber,
      m: deliveryMethod,
      p: paymentMethod,
      t: totalBrut.toFixed(2),
    })
    const url = `${demoCheckoutSuccessHref}?${params.toString()}`
    if (paymentMethod === "card") {
      setRedirecting(true)
      window.setTimeout(() => {
        router.push(url)
      }, 1500)
    } else {
      router.push(url)
    }
  }

  return (
    <div className={cn(contentWidth, "py-6 sm:py-8")}>
      <div className="flex sm:flex-row flex-col sm:justify-between sm:items-end gap-3 sm:gap-6">
        <div className="min-w-0">
          <h1 className="font-heading font-semibold text-foreground text-xl sm:text-2xl tracking-tight">
            Checkout
          </h1>
          <p className="mt-1 text-muted-foreground text-sm">
            Demo flow — three steps, no live payment processed.
          </p>
        </div>
        <p className="text-muted-foreground text-sm sm:text-right">
          Total incl. BTW{" "}
          <span className="ms-1 font-heading font-semibold tabular-nums text-foreground text-base sm:text-lg">
            {formatEur(totalBrut)}
          </span>
        </p>
      </div>

      <div className="max-md:top-[7.25rem] md:top-16 z-30 sticky bg-background/95 sm:bg-background supports-backdrop-filter:backdrop-blur-sm -mx-4 sm:mx-0 mt-5 px-4 sm:px-4 py-3 sm:border border-border/70 border-y sm:rounded-lg">
        <Stepper current={step} maxVisited={maxVisited} onSelect={goToStep} />
      </div>

      <div className="items-start gap-6 lg:gap-8 grid grid-cols-1 lg:grid-cols-2 mt-6">
        <div className="min-w-0">
          {step === 1 ? (
            <StepDelivery
              deliveryMethod={deliveryMethod}
              setDeliveryMethod={setDeliveryMethod}
              pickupStoreId={pickupStoreId}
              setPickupStoreId={setPickupStoreId}
              pickupDate={pickupDate}
              setPickupDate={setPickupDate}
              deliveryDate={deliveryDate}
              setDeliveryDate={setDeliveryDate}
              selectedDeliveryAddress={selectedDeliveryAddress}
              onOpenAddressDialog={() => {
                setAddressDialogValue(deliveryAddressId)
                setAddressDialogOpen(true)
              }}
              siteReference={siteReference}
              setSiteReference={setSiteReference}
              separateInvoice={separateInvoice}
              setSeparateInvoice={setSeparateInvoice}
              driverRemark={driverRemark}
              setDriverRemark={setDriverRemark}
              canContinue={canContinueStep1}
              onContinue={() => goToStep(2)}
            />
          ) : null}

          {step === 2 ? (
            <StepPayment
              paymentMethod={paymentMethod}
              setPaymentMethod={setPaymentMethod}
              onBack={() => goToStep(1)}
              onContinue={() => goToStep(3)}
            />
          ) : null}

          {step === 3 ? (
            <StepConfirm
              deliveryMethod={deliveryMethod}
              pickupStore={selectedStore}
              pickupDate={pickupDate}
              deliveryAddress={selectedDeliveryAddress}
              deliveryDate={deliveryDate}
              siteReference={siteReference}
              separateInvoice={separateInvoice}
              driverRemark={driverRemark}
              paymentMethod={paymentMethod}
              onBack={() => goToStep(2)}
              onPlaceOrder={placeOrder}
              placing={redirecting}
            />
          ) : null}
        </div>

        <SummaryAside
          subtotalNet={subtotalNet}
          btw={btw}
          totalBrut={totalBrut}
          checkoutStep={step}
          selectedShipDate={
            deliveryMethod === "pickup" ? pickupDate : deliveryDate
          }
        />
      </div>

      <Dialog open={addressDialogOpen} onOpenChange={setAddressDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Choose delivery address</DialogTitle>
            <DialogDescription>
              Saved addresses on your account. Pick one for this order.
            </DialogDescription>
          </DialogHeader>
          <RadioGroup
            value={addressDialogValue ?? ""}
            onValueChange={(v) => setAddressDialogValue(v as string)}
            className="flex flex-col gap-2"
          >
            {DEMO_DELIVERY_ADDRESSES.map((addr) => (
              <Radio.Root
                key={addr.id}
                value={addr.id}
                className={cn(
                  "group/dlg-radio relative flex items-start gap-3 bg-background p-3 ring-border/80 rounded-lg outline-none ring-1 text-left cursor-pointer",
                  "transition-colors hover:bg-muted/30",
                  "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                  "data-checked:bg-primary/5 data-checked:ring-2 data-checked:ring-primary"
                )}
              >
                <span
                  className={cn(
                    "flex justify-center items-center bg-background mt-0.5 rounded-full ring-1 ring-input size-4 shrink-0",
                    "group-data-[checked]/dlg-radio:bg-primary group-data-[checked]/dlg-radio:ring-primary"
                  )}
                  aria-hidden
                >
                  <Radio.Indicator className="bg-background rounded-full size-1.5" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-foreground text-sm">
                    {addr.label}
                  </p>
                  <p className="mt-0.5 text-muted-foreground text-xs leading-snug">
                    {addr.company}
                    <br />
                    {addr.street}
                    <br />
                    {addr.zip} {addr.city}
                  </p>
                </div>
              </Radio.Root>
            ))}
          </RadioGroup>
          <button
            type="button"
            disabled
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "gap-1.5 self-start text-muted-foreground"
            )}
          >
            <PlusIcon className="size-3.5" aria-hidden />
            Add a new address (demo)
          </button>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setAddressDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (addressDialogValue) {
                  setDeliveryAddressId(addressDialogValue)
                }
                setAddressDialogOpen(false)
              }}
              disabled={!addressDialogValue}
            >
              Use this address
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {redirecting ? <PaymentRedirectOverlay /> : null}
    </div>
  )
}

function StepDelivery({
  deliveryMethod,
  setDeliveryMethod,
  pickupStoreId,
  setPickupStoreId,
  pickupDate,
  setPickupDate,
  deliveryDate,
  setDeliveryDate,
  selectedDeliveryAddress,
  onOpenAddressDialog,
  siteReference,
  setSiteReference,
  separateInvoice,
  setSeparateInvoice,
  driverRemark,
  setDriverRemark,
  canContinue,
  onContinue,
}: {
  deliveryMethod: DeliveryMethod
  setDeliveryMethod: (m: DeliveryMethod) => void
  pickupStoreId: string
  setPickupStoreId: (id: string) => void
  pickupDate: string
  setPickupDate: (iso: string) => void
  deliveryDate: string
  setDeliveryDate: (iso: string) => void
  selectedDeliveryAddress: DemoDeliveryAddress | null
  onOpenAddressDialog: () => void
  siteReference: string
  setSiteReference: (v: string) => void
  separateInvoice: boolean
  setSeparateInvoice: (v: boolean) => void
  driverRemark: string
  setDriverRemark: (v: string) => void
  canContinue: boolean
  onContinue: () => void
}) {
  return (
    <section
      aria-labelledby="step-1-heading"
      className="bg-muted/25 dark:bg-muted/20 p-4 sm:p-5 border border-border/70 rounded-lg"
    >
      <div>
        <h2
          id="step-1-heading"
          className="font-heading font-semibold text-foreground text-lg"
        >
          Delivery method
        </h2>
        <p className="mt-1 text-muted-foreground text-sm">
          Pick up at your nearest Technics store, or have it delivered to a
          site.
        </p>

        <RadioGroup
          value={deliveryMethod}
          onValueChange={(v) => setDeliveryMethod(v as DeliveryMethod)}
          className="flex flex-col bg-background mt-4 border border-border/70 rounded-lg overflow-hidden"
        >
          <RadioOptionCard
            value="pickup"
            title="Pickup at Technics store"
            description="Reserve and collect — typically ready next business day."
            icon={<StoreIcon className="size-4 text-primary" aria-hidden />}
          />
          <RadioOptionCard
            value="delivery"
            title="Delivery on address"
            description="Site or warehouse delivery, planned by our logistics team."
            icon={<TruckIcon className="size-4 text-primary" aria-hidden />}
          />
        </RadioGroup>
      </div>

      <div className="space-y-6 mt-8 pt-8 border-border/60 border-t">
        <div>
          <h3 className="font-heading font-semibold text-foreground text-base">
            Delivery details
          </h3>
          <p className="mt-0.5 text-muted-foreground text-sm">
            Dates, site reference and notes for this order.
          </p>
        </div>

        {deliveryMethod === "pickup" ? (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="checkout-pickup-store">Pickup store</Label>
              <Select
                value={pickupStoreId}
                onValueChange={(v) => setPickupStoreId(v as string)}
              >
                <SelectTrigger
                  id="checkout-pickup-store"
                  className="w-full h-10"
                >
                  <SelectValue placeholder="Choose a store" />
                </SelectTrigger>
                <SelectContent>
                  {DEMO_PICKUP_STORES.map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.label} — {s.zip} {s.city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="checkout-pickup-date">Pickup date</Label>
              <Input
                id="checkout-pickup-date"
                type="date"
                value={pickupDate}
                min={nextBusinessDayISO(1)}
                onChange={(e) => setPickupDate(e.target.value)}
                className="h-10"
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Label>Delivery address</Label>
              {selectedDeliveryAddress ? (
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-3">
                    <MapPinIcon
                      className="mt-0.5 size-5 text-primary shrink-0"
                      aria-hidden
                    />
                    <div className="flex-1 min-w-0 text-sm">
                      <p className="font-medium text-foreground">
                        {selectedDeliveryAddress.label}
                      </p>
                      <p className="mt-0.5 text-muted-foreground text-xs leading-snug">
                        {selectedDeliveryAddress.company}
                        <br />
                        {selectedDeliveryAddress.street}
                        <br />
                        {selectedDeliveryAddress.zip}{" "}
                        {selectedDeliveryAddress.city}
                      </p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={onOpenAddressDialog}
                    className="self-start gap-1.5"
                  >
                    <PencilIcon className="size-3.5" aria-hidden />
                    Change
                  </Button>
                </div>
              ) : (
                <Button
                  type="button"
                  variant="outline"
                  onClick={onOpenAddressDialog}
                  className="self-start gap-1.5"
                >
                  <MapPinIcon className="size-4" aria-hidden />
                  Choose delivery address
                </Button>
              )}
            </div>
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="checkout-delivery-date">
                Requested delivery date
              </Label>
              <Input
                id="checkout-delivery-date"
                type="date"
                value={deliveryDate}
                min={nextBusinessDayISO(1)}
                onChange={(e) => setDeliveryDate(e.target.value)}
                className="h-10"
              />
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="checkout-site-ref">Site reference</Label>
            <Textarea
              id="checkout-site-ref"
              rows={3}
              placeholder="PO number, project code, or your own reference visible on the delivery slip."
              value={siteReference}
              onChange={(e) => setSiteReference(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="checkout-driver-remark">Remark for driver</Label>
            <Textarea
              id="checkout-driver-remark"
              rows={3}
              placeholder="Access notes, contact on site, time window, etc."
              value={driverRemark}
              onChange={(e) => setDriverRemark(e.target.value)}
            />
          </div>
        </div>

        <Label className="flex items-start gap-2 cursor-pointer">
          <Checkbox
            checked={separateInvoice}
            onCheckedChange={(v) => setSeparateInvoice(Boolean(v))}
            className="mt-0.5"
          />
          <span className="flex-1">
            <span className="block font-medium text-foreground text-sm">
              Receive a separate invoice
            </span>
            <span className="block mt-0.5 font-normal text-muted-foreground text-xs leading-snug">
              We&apos;ll send the invoice in a dedicated PDF instead of bundling
              with the monthly statement.
            </span>
          </span>
        </Label>

        <div className="flex sm:flex-row flex-col-reverse sm:justify-end gap-2">
          <Button
            type="button"
            size="lg"
            onClick={onContinue}
            disabled={!canContinue}
            className="sm:min-w-48"
          >
            Continue to payment
          </Button>
        </div>
      </div>
    </section>
  )
}

function StepPayment({
  paymentMethod,
  setPaymentMethod,
  onBack,
  onContinue,
}: {
  paymentMethod: PaymentMethod
  setPaymentMethod: (m: PaymentMethod) => void
  onBack: () => void
  onContinue: () => void
}) {
  return (
    <section
      aria-labelledby="step-2-heading"
      className="bg-muted/25 dark:bg-muted/20 p-4 sm:p-5 border border-border/70 rounded-lg"
    >
      <h2
        id="step-2-heading"
        className="font-heading font-semibold text-foreground text-lg"
      >
        Payment method
      </h2>
      <p className="mt-1 text-muted-foreground text-sm">
        Pay now via card, or use your trade credit terms.
      </p>

      <RadioGroup
        value={paymentMethod}
        onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}
        className="flex flex-col bg-background mt-4 border border-border/70 rounded-lg overflow-hidden"
      >
        <RadioOptionCard
          value="card"
          title="Pay by card"
          description="Bancontact, Visa or Mastercard — secured by our payment provider."
          icon={<CreditCardIcon className="size-4 text-primary" aria-hidden />}
          rightSlot={
            <div className="flex flex-wrap items-center gap-1.5 mt-2 text-[0.65rem] text-muted-foreground uppercase tracking-wide">
              <span className="bg-muted px-1.5 py-0.5 rounded">Bancontact</span>
              <span className="bg-muted px-1.5 py-0.5 rounded">Visa</span>
              <span className="bg-muted px-1.5 py-0.5 rounded">Mastercard</span>
              <span className="bg-muted px-1.5 py-0.5 rounded">iDEAL</span>
            </div>
          }
        />
        <RadioOptionCard
          value="credit"
          title="Pay on invoice (trade credit)"
          description="30-day terms — invoice sent after dispatch. Subject to your credit limit."
          icon={<FileTextIcon className="size-4 text-primary" aria-hidden />}
        />
      </RadioGroup>

      <div className="space-y-3 mt-8 pt-8 border-border/60 border-t">
        <div>
          <p className="font-heading font-semibold text-foreground text-base">
            Invoice address
          </p>
          <p className="mt-0.5 text-muted-foreground text-sm">
            As registered on your account.
          </p>
        </div>
        <div className="flex sm:flex-row flex-col sm:justify-between sm:items-start gap-3 sm:gap-4">
          <div className="flex items-start gap-3 min-w-0">
            <ReceiptIcon
              className="mt-0.5 size-5 text-primary shrink-0"
              aria-hidden
            />
            <div className="min-w-0 text-sm">
              <p className="font-medium text-foreground">
                {DEMO_INVOICE_ADDRESS.company}
              </p>
              <p className="mt-0.5 text-muted-foreground text-xs leading-snug">
                VAT {DEMO_INVOICE_ADDRESS.vatNumber}
                <br />
                {DEMO_INVOICE_ADDRESS.street}
                <br />
                {DEMO_INVOICE_ADDRESS.zip} {DEMO_INVOICE_ADDRESS.city}
                <br />
                {DEMO_INVOICE_ADDRESS.country}
              </p>
            </div>
          </div>
          <span className="text-[0.7rem] text-muted-foreground shrink-0">
            Managed in MyBlue
          </span>
        </div>
      </div>

      <div className="flex sm:flex-row flex-col-reverse sm:justify-between gap-2 mt-6">
        <Button type="button" variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button
          type="button"
          size="lg"
          onClick={onContinue}
          className="sm:min-w-48"
        >
          Continue to confirm
        </Button>
      </div>
    </section>
  )
}

function StepConfirm({
  deliveryMethod,
  pickupStore,
  pickupDate,
  deliveryAddress,
  deliveryDate,
  siteReference,
  separateInvoice,
  driverRemark,
  paymentMethod,
  onBack,
  onPlaceOrder,
  placing,
}: {
  deliveryMethod: DeliveryMethod
  pickupStore: { label: string; street: string; zip: string; city: string }
  pickupDate: string
  deliveryAddress: DemoDeliveryAddress | null
  deliveryDate: string
  siteReference: string
  separateInvoice: boolean
  driverRemark: string
  paymentMethod: PaymentMethod
  onBack: () => void
  onPlaceOrder: () => void
  placing: boolean
}) {
  const shipToLines =
    deliveryMethod === "pickup"
      ? [
          pickupStore.label,
          pickupStore.street,
          `${pickupStore.zip} ${pickupStore.city}`,
          "België",
        ]
      : deliveryAddress
        ? deliveryAddressLines(deliveryAddress)
        : ["—"]

  const invoiceLines = [
    DEMO_INVOICE_ADDRESS.company,
    `VAT ${DEMO_INVOICE_ADDRESS.vatNumber}`,
    DEMO_INVOICE_ADDRESS.street,
    `${DEMO_INVOICE_ADDRESS.zip} ${DEMO_INVOICE_ADDRESS.city}`,
    DEMO_INVOICE_ADDRESS.country,
  ]

  const dateIso = deliveryMethod === "pickup" ? pickupDate : deliveryDate
  const methodLabel =
    deliveryMethod === "pickup"
      ? "Pickup at Technics store"
      : "Delivery on address"

  return (
    <section
      aria-labelledby="step-3-heading"
      className="bg-background p-4 sm:p-6 ring-border/70 rounded-xl ring-1"
    >
      <h2
        id="step-3-heading"
        className="font-heading font-semibold text-foreground text-lg"
      >
        Confirm your order
      </h2>
      <p className="mt-1 text-muted-foreground text-sm">
        Review the details below. Once placed, the order is final.
      </p>

      <div className="gap-3 grid sm:grid-cols-2 mt-5">
        <AddressCard title="Ship to" lines={shipToLines} hint={methodLabel} />
        <AddressCard title="Invoice to" lines={invoiceLines} />
      </div>

      <div className="gap-3 grid sm:grid-cols-2 mt-4">
        <DetailRow
          label={
            deliveryMethod === "pickup"
              ? "Pickup date"
              : "Requested delivery date"
          }
          value={formatDemoDate(dateIso)}
        />
        <DetailRow
          label="Payment method"
          value={
            paymentMethod === "card"
              ? "Card (Bancontact / Visa / Mastercard)"
              : "Trade credit — 30-day terms"
          }
        />
        <DetailRow label="Site reference" value={siteReference.trim() || "—"} />
        <DetailRow
          label="Remark for driver"
          value={driverRemark.trim() || "—"}
        />
        <DetailRow
          label="Separate invoice"
          value={separateInvoice ? "Yes" : "No"}
        />
      </div>

      <div className="bg-background mt-6 border border-border/70 rounded-lg overflow-x-auto">
        <table className="w-full min-w-[40rem] text-sm table-fixed">
          <colgroup>
            <col className="w-[5rem]" />
            <col />
            <col className="w-[4rem]" />
            <col className="w-[6rem]" />
            <col className="w-[7rem]" />
          </colgroup>
          <thead>
            <tr className="bg-muted/40 dark:bg-muted/25 border-border border-b text-left">
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm align-middle"
              >
                <span className="sr-only">Image</span>
              </th>
              <th
                scope="col"
                className="px-2 sm:px-3 py-2.5 font-medium text-foreground text-xs sm:text-sm align-middle"
              >
                Description
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-center align-middle whitespace-nowrap"
              >
                Qty
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
              >
                <span className="block">Net</span>
                <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                  excl. VAT
                </span>
              </th>
              <th
                scope="col"
                className="px-2 py-2.5 font-medium text-foreground text-xs sm:text-sm text-right align-middle whitespace-nowrap"
              >
                <span className="block">Line total</span>
                <span className="block font-normal text-[0.65rem] text-muted-foreground leading-tight">
                  excl. VAT
                </span>
              </th>
            </tr>
          </thead>
          <tbody>
            {DEMO_CART_LINES.map((line) => {
              const lineNet = demoCartLineTotalNet(line)
              return (
                <tr
                  key={line.id}
                  className="dark:even:bg-muted/10 even:bg-muted/20 border-border border-b last:border-b-0"
                >
                  <td className="px-2 py-3 w-[5rem] align-top">
                    <ProductPlaceholder className="rounded-md w-16 [&_svg]:size-5 aspect-[4/5]" />
                  </td>
                  <td className="px-2 sm:px-3 py-3 min-w-0 align-top">
                    <Link
                      href={demoProductHref(line.productSlug)}
                      className="inline-block font-mono font-medium text-accent text-xs sm:text-sm hover:underline underline-offset-4 [overflow-wrap:anywhere]"
                    >
                      {line.sku}
                    </Link>
                    <div className="mt-1.5 text-foreground text-xs sm:text-sm leading-snug whitespace-pre-line [overflow-wrap:anywhere]">
                      {line.description}
                    </div>
                  </td>
                  <td className="px-2 py-3 font-medium tabular-nums text-foreground text-center align-middle whitespace-nowrap">
                    {line.quantity}
                  </td>
                  <td className="px-2 py-3 tabular-nums text-foreground text-right align-middle whitespace-nowrap">
                    {formatEur(line.priceNet)}
                  </td>
                  <td className="px-2 py-3 font-medium tabular-nums text-foreground text-right align-middle whitespace-nowrap">
                    {formatEur(lineNet)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="flex sm:flex-row flex-col-reverse sm:justify-between gap-2 mt-6">
        <Button
          type="button"
          variant="outline"
          onClick={onBack}
          disabled={placing}
        >
          Back
        </Button>
        <Button
          type="button"
          size="lg"
          onClick={onPlaceOrder}
          disabled={placing}
          className="sm:min-w-48"
        >
          {placing ? (
            <>
              <Loader2Icon className="size-4 animate-spin" aria-hidden />
              Placing order…
            </>
          ) : paymentMethod === "card" ? (
            "Pay & place order"
          ) : (
            "Place order"
          )}
        </Button>
      </div>

      <p className="inline-flex items-center gap-1.5 mt-3 text-[0.7rem] text-muted-foreground leading-snug">
        <ShieldCheckIcon className="size-3.5" aria-hidden />
        Demo only — no payment will be charged.
      </p>
    </section>
  )
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 bg-muted/15 p-3 ring-border/70 rounded-lg ring-1">
      <span className="text-[0.7rem] text-muted-foreground uppercase tracking-wide">
        {label}
      </span>
      <span className="text-foreground text-sm whitespace-pre-wrap [overflow-wrap:anywhere]">
        {value}
      </span>
    </div>
  )
}

function SummaryAside({
  subtotalNet,
  btw,
  totalBrut,
  checkoutStep,
  selectedShipDate,
}: {
  subtotalNet: number
  btw: number
  totalBrut: number
  checkoutStep: CheckoutStep
  selectedShipDate: string
}) {
  const pieceCount = DEMO_CART_LINES.reduce((s, l) => s + l.quantity, 0)
  const showLineAvailability =
    checkoutStep === 1 && selectedShipDate.length >= 8

  return (
    <aside
      className="lg:top-[10rem] lg:sticky flex flex-col gap-4 bg-muted/25 dark:bg-muted/20 p-4 sm:p-5 border border-border/70 rounded-lg w-full min-w-0"
      aria-label="Order summary"
    >
      <h2 className="font-heading font-semibold text-foreground text-sm">
        Summary
      </h2>
      <dl className="space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Items</dt>
          <dd className="font-medium tabular-nums text-foreground">
            {pieceCount} pcs · {DEMO_CART_LINES.length} lines
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal excl. BTW</dt>
          <dd className="font-medium tabular-nums text-foreground">
            {formatEur(subtotalNet)}
          </dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">
            BTW ({Math.round(DEMO_ECOMMERCE_VAT_RATE * 100)}%)
          </dt>
          <dd className="font-medium tabular-nums text-foreground">
            {formatEur(btw)}
          </dd>
        </div>
        <div className="flex justify-between gap-4 pt-2 border-border border-t font-semibold text-foreground">
          <dt>Total incl. BTW</dt>
          <dd className="tabular-nums">{formatEur(totalBrut)}</dd>
        </div>
      </dl>

      <Separator className="data-horizontal:bg-border/80" />

      <div className="flex flex-col gap-2 min-h-0">
        <div>
          <h3 className="font-medium text-[0.7rem] text-muted-foreground uppercase tracking-wide">
            Cart items
          </h3>
          {showLineAvailability ? (
            <p className="mt-1.5 text-[0.65rem] text-muted-foreground leading-snug">
              <span className="inline-flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
                <CheckCircle2Icon className="size-3 shrink-0" aria-hidden />
                on date
              </span>
              <span className="mx-1.5 text-border" aria-hidden>
                ·
              </span>
              <span className="inline-flex items-center gap-0.5 text-amber-600 dark:text-amber-500">
                <ClockIcon className="size-3 shrink-0" aria-hidden />
                adjust date or longer lead
              </span>
            </p>
          ) : null}
        </div>
        <ul
          className="flex flex-col gap-0 -mx-1 px-1"
          aria-label="Lines in your order"
        >
          {DEMO_CART_LINES.map((line, index) => {
            const lineNet = demoCartLineTotalNet(line)
            return (
              <li
                key={line.id}
                className={cn(
                  "flex gap-2.5 py-3",
                  index > 0 && "border-t border-border/60"
                )}
              >
                <div className="w-12 shrink-0">
                  <ProductPlaceholder className="rounded-md w-12 [&_svg]:size-3.5 aspect-[4/5]" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={demoProductHref(line.productSlug)}
                    className="font-mono font-medium text-[0.7rem] text-accent hover:underline underline-offset-2 [overflow-wrap:anywhere]"
                  >
                    {line.sku}
                  </Link>
                  <p className="mt-0.5 text-[0.7rem] text-foreground line-clamp-2 leading-snug [overflow-wrap:anywhere]">
                    {line.description.replace(/\n/g, " ")}
                  </p>
                  <p className="mt-1 tabular-nums text-[0.65rem] text-muted-foreground">
                    <span className="font-medium text-foreground">
                      {line.quantity}
                    </span>
                    {" × "}
                    {formatEur(line.priceNet)}
                    <span className="text-muted-foreground/80"> net</span>
                    <span className="mx-1 text-border" aria-hidden>
                      ·
                    </span>
                    <span className="font-medium text-foreground">
                      {formatEur(lineNet)}
                    </span>
                    <span className="text-muted-foreground/80">
                      {" "}
                      line excl.
                    </span>
                  </p>
                  {showLineAvailability ? (
                    <CartLineShipHint
                      line={line}
                      selectedDateISO={selectedShipDate}
                    />
                  ) : null}
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <p className="inline-flex items-center gap-1.5 pt-1 border-border/60 border-t text-[0.7rem] text-muted-foreground leading-snug">
        <CheckCircle2Icon
          className="size-3.5 text-primary shrink-0"
          aria-hidden
        />
        Stock confirmed for all lines.
      </p>
    </aside>
  )
}

function PaymentRedirectOverlay() {
  return (
    <div
      className="z-[60] fixed inset-0 flex justify-center items-center bg-background/80 supports-backdrop-filter:backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-label="Redirecting to payment provider"
    >
      <div className="bg-popover shadow-xl px-6 py-7 rounded-xl ring-1 ring-foreground/10 w-[calc(100%-2rem)] max-w-sm text-center">
        <div className="flex justify-center items-center bg-[color:var(--demo-navy)]/10 mx-auto rounded-full size-12">
          <Loader2Icon
            className="size-6 text-[color:var(--demo-navy)] animate-spin"
            aria-hidden
          />
        </div>
        <p className="mt-4 font-heading font-medium text-foreground text-base">
          Redirecting to payment provider…
        </p>
        <p className="mt-1.5 text-muted-foreground text-sm leading-snug">
          Hold tight — we&apos;re handing you over to{" "}
          <span className="font-medium text-foreground">Mollie</span> to
          finalise your card payment.
        </p>
        <div className="flex justify-center items-center gap-2 mt-4 text-[0.65rem] text-muted-foreground uppercase tracking-wide">
          <span className="bg-muted px-1.5 py-0.5 rounded">Bancontact</span>
          <span className="bg-muted px-1.5 py-0.5 rounded">Visa</span>
          <span className="bg-muted px-1.5 py-0.5 rounded">Mastercard</span>
        </div>
      </div>
    </div>
  )
}
