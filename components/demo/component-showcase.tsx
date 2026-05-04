"use client"

import * as React from "react"
import { toast } from "sonner"
import {
  BellIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  DownloadIcon,
  InfoIcon,
  Loader2Icon,
  MailIcon,
  PencilIcon,
  PlusIcon,
  SettingsIcon,
  Trash2Icon,
} from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  CardAction,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
import { cn } from "@/lib/utils"

function Section({
  id,
  title,
  description,
  children,
}: {
  id: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  const headingId = `${id}-heading`
  return (
    <section
      id={id}
      className="py-14 sm:py-16 first:pt-4 border-border border-t first:border-t-0 scroll-mt-20 first:scroll-mt-24"
      aria-labelledby={headingId}
    >
      <h3
        id={headingId}
        className="font-heading font-semibold text-foreground text-lg tracking-tight"
      >
        {title}
      </h3>
      {description ? (
        <p className="mt-1 max-w-2xl text-muted-foreground text-sm">
          {description}
        </p>
      ) : null}
      <div className="mt-6">{children}</div>
    </section>
  )
}

function LoadingButtonInteractive() {
  const [loading, setLoading] = React.useState(false)

  return (
    <Button
      type="button"
      disabled={loading}
      onClick={() => {
        setLoading(true)
        window.setTimeout(() => setLoading(false), 1600)
      }}
    >
      {loading ? (
        <Loader2Icon
          className="animate-spin"
          data-icon="inline-start"
          aria-hidden
        />
      ) : null}
      {loading ? "Saving…" : "Save changes"}
    </Button>
  )
}

export function ComponentShowcase() {
  return (
    <section
      id="component-showcase"
      className="pb-16 sm:pb-20"
      aria-labelledby="showcase-heading"
    >
      <div className="mx-auto px-4 pt-16 sm:pt-20 max-w-6xl">
        <h2
          id="showcase-heading"
          className="font-heading font-semibold text-foreground text-2xl tracking-tight"
        >
          Component demos
        </h2>
        <p className="mt-2 max-w-2xl text-muted-foreground text-sm sm:text-base">
          Primitives from{" "}
          <code className="font-mono text-xs">@/components/ui</code>, styled
          through theme tokens. Scroll to try each group.
        </p>
      </div>

      <div className="mx-auto px-4 max-w-6xl">
        <Section
          id="showcase-buttons"
          title="Buttons"
          description="Variants, sizes, icons, loading state, and counters."
        >
          <div className="space-y-8">
            <div className="space-y-3">
              <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
                Variants
              </p>
              <div className="flex flex-wrap gap-2">
                <Button variant="default">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="link" className="px-0">
                  Link
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
                Sizes
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="xs">Extra small</Button>
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large</Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
                With icons
              </p>
              <div className="flex flex-wrap gap-2">
                <Button>
                  <PlusIcon data-icon="inline-start" />
                  Create project
                </Button>
                <Button variant="outline">
                  Download report
                  <DownloadIcon data-icon="inline-end" />
                </Button>
                <Button variant="secondary">
                  Continue
                  <ChevronRightIcon data-icon="inline-end" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Settings">
                  <SettingsIcon />
                </Button>
                <Button variant="outline" size="icon-sm" aria-label="Mail">
                  <MailIcon />
                </Button>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
                Loading
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button type="button" disabled aria-busy>
                  <Loader2Icon
                    className="animate-spin"
                    data-icon="inline-start"
                    aria-hidden
                  />
                  Publishing…
                </Button>
                <LoadingButtonInteractive />
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <p className="font-medium text-muted-foreground text-xs uppercase tracking-wide">
                Badges &amp; buttons
              </p>
              <p className="text-muted-foreground text-xs">
                Standalone badges plus notifications stitched to actions.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  <Badge>Default</Badge>
                  <Badge variant="secondary">Secondary</Badge>
                  <Badge variant="outline">Outline</Badge>
                  <Badge variant="destructive">Destructive</Badge>
                  <Badge variant="ghost">Ghost</Badge>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Button variant="outline" className="gap-2">
                  <BellIcon data-icon="inline-start" />
                  Alerts
                  <Badge variant="secondary" className="px-1 min-w-5 h-5">
                    3
                  </Badge>
                </Button>
                <Button className="relative">
                  Inbox
                  <Badge
                    variant="destructive"
                    className="-top-1.5 -right-1.5 absolute flex size-5 items-center justify-center border-2 border-background bg-destructive p-0 text-[10px] text-destructive-foreground dark:bg-destructive dark:text-destructive-foreground"
                  >
                    12
                  </Badge>
                </Button>
                <Button variant="secondary" size="sm" className="gap-2">
                  Tasks
                  <Badge
                    variant="outline"
                    className="bg-primary/10 border-primary/20 text-primary"
                  >
                    8 open
                  </Badge>
                </Button>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="showcase-cards"
          title="Cards"
          description="Several composition patterns: body + footer, header action, compact, and stat-style tiles."
        >
          <div className="gap-6 grid md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Standard card</CardTitle>
                <CardDescription>
                  Header, body, and actions in the footer rail.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Use for settings sections, onboarding steps, or anywhere you
                need a titled panel with supporting copy.
              </CardContent>
              <CardFooter className="justify-end gap-2">
                <Button variant="outline" size="sm">
                  Dismiss
                </Button>
                <Button size="sm">Continue</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader className="border-border border-b">
                <CardTitle>Card with header action</CardTitle>
                <CardDescription>
                  Pair metadata with a single control in the corner.
                </CardDescription>
                <CardAction>
                  <Button variant="outline" size="sm">
                    Manage
                  </Button>
                </CardAction>
              </CardHeader>
              <CardContent className="pt-6 text-muted-foreground">
                <code className="font-mono text-xs">CardAction</code> stays
                aligned to the title row on wide layouts.
              </CardContent>
            </Card>

            <Card size="sm">
              <CardHeader>
                <CardTitle>Compact card</CardTitle>
                <CardDescription>
                  Tighter padding via size=&quot;sm&quot;.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Fits dense lists, filter summaries, or mobile-first stacks.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-semibold tabular-nums text-3xl tracking-tight">
                  94.2%
                </CardTitle>
                <CardDescription>
                  Design token coverage (demo metric)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">
                  Stat-style card: big number, short context, optional spark or
                  trend in a follow-up row.
                </p>
              </CardContent>
              <CardFooter className="justify-start bg-transparent pt-0 border-t-0">
                <Badge variant="secondary">+2.1% vs last sprint</Badge>
              </CardFooter>
            </Card>
          </div>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Full-width list card</CardTitle>
              <CardDescription>
                One primary column for narrative, secondary column for metadata.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="sm:items-start gap-6 grid sm:grid-cols-[1fr_auto]">
                <p className="text-muted-foreground text-sm">
                  Span the content well on large breakpoints so PMs can skim the
                  story while engineers still see token-backed surfaces.
                </p>
                <div className="flex flex-col gap-2 text-sm sm:text-right">
                  <span className="text-muted-foreground">Owner</span>
                  <span className="font-medium text-foreground">
                    Design systems
                  </span>
                  <span className="text-muted-foreground">Status</span>
                  <Badge className="sm:ml-auto">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </Section>

        <Section
          id="showcase-forms"
          title="Form controls"
          description="Labels, inputs, select, textarea, and checkbox."
        >
          <Card>
            <CardHeader>
              <CardTitle>Example form</CardTitle>
              <CardDescription>
                Typical field spacing and control widths.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="gap-6 grid sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="demo-email">Email</Label>
                  <Input
                    id="demo-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="demo-select">Environment</Label>
                  <Select defaultValue="staging">
                    <SelectTrigger id="demo-select" className="w-full min-w-0">
                      <SelectValue placeholder="Choose" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="development">Development</SelectItem>
                      <SelectItem value="staging">Staging</SelectItem>
                      <SelectItem value="production">Production</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="demo-notes">Notes</Label>
                <Textarea
                  id="demo-notes"
                  placeholder="Optional context for your PM…"
                  rows={4}
                />
              </div>
              <div className="flex items-center gap-2">
                <Checkbox id="demo-terms" defaultChecked />
                <Label htmlFor="demo-terms" className="font-normal">
                  Send me a summary of design token changes
                </Label>
              </div>
            </CardContent>
          </Card>
        </Section>

        <Section
          id="showcase-overlays"
          title="Overlays"
          description="Dialogs and menus. Menu triggers use the native Base UI trigger with button styles so refs and positioning stay wired."
        >
          <div className="space-y-12">
            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Dialogs
              </p>
              <div className="flex flex-wrap gap-3">
                <Dialog>
                  <DialogTrigger
                    className={cn(buttonVariants({ variant: "secondary" }))}
                  >
                    Simple dialog
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Welcome back</DialogTitle>
                      <DialogDescription>
                        Dialogs use popover colors and ring tokens so focus and
                        backdrop stay consistent in light and dark themes.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter showCloseButton={false}>
                      <DialogClose
                        className={cn(buttonVariants({ variant: "outline" }))}
                      >
                        Close
                      </DialogClose>
                      <Button type="button">Continue</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger
                    className={cn(buttonVariants({ variant: "outline" }))}
                  >
                    Scrollable content
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-lg">
                    <DialogHeader>
                      <DialogTitle>Release notes</DialogTitle>
                      <DialogDescription>
                        Taller bodies scroll inside the popup while the header
                        stays put.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="max-h-48 overflow-y-auto pr-1 text-sm text-muted-foreground">
                      <p className="mb-3">
                        Token aliasing for <code className="font-mono text-xs">accent</code>{" "}
                        and <code className="font-mono text-xs">primary</code>{" "}
                        now matches the VM palette in every consumer app draft
                        we checked.
                      </p>
                      <p className="mb-3">
                        Spacing primitives default to a compact rhythm suitable
                        for dense admin surfaces; marketing pages can opt into
                        looser section padding at the layout layer.
                      </p>
                      <p className="mb-3">
                        Dark mode surfaces lift contrast on borders while
                        keeping coral accents consistent for CTAs and badges.
                      </p>
                      <p>
                        If you port an older Radix-only stack, run the shadcn CLI
                        with the same{" "}
                        <code className="font-mono text-xs">base-nova</code>{" "}
                        style flag before copying demos from this site.
                      </p>
                    </div>
                    <DialogFooter showCloseButton={false}>
                      <DialogClose
                        className={cn(buttonVariants({ variant: "outline" }))}
                      >
                        Dismiss
                      </DialogClose>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger
                    className={cn(buttonVariants({ variant: "outline" }))}
                  >
                    Form in dialog
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Rename branch</DialogTitle>
                      <DialogDescription>
                        Short forms work well in modal chrome — keep labels
                        tight and primary action obvious.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-1">
                      <div className="space-y-2">
                        <Label htmlFor="dialog-branch-name">
                          Display name
                        </Label>
                        <Input
                          id="dialog-branch-name"
                          defaultValue="feature/design-tokens"
                          autoComplete="off"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dialog-branch-desc">Description</Label>
                        <Textarea
                          id="dialog-branch-desc"
                          rows={3}
                          placeholder="Optional context for reviewers…"
                        />
                      </div>
                    </div>
                    <DialogFooter showCloseButton={false}>
                      <DialogClose
                        className={cn(buttonVariants({ variant: "outline" }))}
                      >
                        Cancel
                      </DialogClose>
                      <Button type="button">Save</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

                <Dialog>
                  <DialogTrigger
                    className={cn(buttonVariants({ variant: "destructive" }))}
                  >
                    Destructive confirm
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Delete design branch?</DialogTitle>
                      <DialogDescription>
                        This removes the branch for everyone. Exported Figma
                        links remain, but the mapping file will be gone. This
                        cannot be undone.
                      </DialogDescription>
                    </DialogHeader>
                    <DialogFooter showCloseButton={false}>
                      <DialogClose
                        className={cn(buttonVariants({ variant: "outline" }))}
                      >
                        Cancel
                      </DialogClose>
                      <Button type="button" variant="destructive">
                        Delete branch
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>
            </div>

            <div className="space-y-4">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Dropdown menus
              </p>
              <div className="flex flex-wrap gap-3">
                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "gap-1.5 pr-2"
                    )}
                  >
                    Open menu
                    <ChevronDownIcon className="size-4 opacity-60" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-52">
                    <DropdownMenuLabel>Quick actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <PencilIcon />
                      Rename
                      <DropdownMenuShortcut>⌘R</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      Duplicate
                      <DropdownMenuShortcut>⌘D</DropdownMenuShortcut>
                    </DropdownMenuItem>
                    <DropdownMenuItem>Archive</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      <Trash2Icon />
                      Remove
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>

                <DropdownMenu>
                  <DropdownMenuTrigger
                    className={cn(
                      buttonVariants({ variant: "secondary" }),
                      "gap-1.5 pr-2"
                    )}
                  >
                    More options
                    <ChevronDownIcon className="size-4 opacity-60" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuLabel>This page</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Share link</DropdownMenuItem>
                    <DropdownMenuItem>View history</DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem variant="destructive">
                      Report issue
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          </div>
        </Section>

        <Section
          id="showcase-feedback"
          title="Feedback"
          description="Inline alert and toasts."
        >
          <div className="space-y-6">
            <Alert>
              <InfoIcon />
              <AlertTitle>Inline alert</AlertTitle>
              <AlertDescription>
                Use alerts for persistent, page-level messages. Destructive
                variant is available for validation summaries.
              </AlertDescription>
            </Alert>

            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() => toast.success("Saved design tokens draft.")}
              >
                Toast success
              </Button>
              <Button
                variant="outline"
                size="sm"
                type="button"
                onClick={() =>
                  toast.error("Could not reach the style API.", {
                    description: "Try again in a few minutes.",
                  })
                }
              >
                Toast error
              </Button>
            </div>
          </div>
        </Section>
      </div>
    </section>
  )
}
