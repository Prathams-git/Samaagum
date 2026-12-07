import React, { useState } from 'react';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Info,
  Plus,
  QrCode,
  Search,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  EmptyState,
  Input,
  Label,
  Select,
  Skeleton,
  SkeletonCard,
  StatCard,
  Textarea,
} from '../components/ui/index.js';

const COLOR_TOKENS = [
  { name: '--background', hex: '#07080d', swatchClass: 'bg-background' },
  { name: '--surface', hex: '#0f0e11', swatchClass: 'bg-surface' },
  { name: '--surface-raised', hex: '#15141a', swatchClass: 'bg-surface-raised' },
  { name: '--foreground', hex: '#f5f5f7', swatchClass: 'bg-foreground' },
  { name: '--muted', hex: '#8b8d98', swatchClass: 'bg-muted' },
  { name: '--accent', hex: '#f06107', swatchClass: 'bg-accent' },
  { name: '--accent-soft', hex: '#f1905b', swatchClass: 'bg-accent-soft' },
  { name: '--success', hex: '#34d399', swatchClass: 'bg-success' },
  { name: '--danger', hex: '#f87171', swatchClass: 'bg-danger' },
];

export function DesignPage() {
  const [sampleText, setSampleText] = useState('');
  const [sampleRole, setSampleRole] = useState('MEMBER');

  return (
    <div className="relative overflow-hidden">
      {/* Ambient top orange radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 h-[340px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(240,97,7,0.18),transparent_70%)] blur-3xl"
      />

      <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-16">
        {/* Header & Wordmark */}
        <header className="space-y-4 border-b border-border pb-10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-baseline gap-1 text-2xl font-semibold tracking-tight text-foreground">
              <span>Samaagum</span>
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            </div>
            <Badge variant="accent">Design System Foundation</Badge>
          </div>

          <h1 className="text-[clamp(2rem,4.5vw,3.25rem)] font-medium tracking-[-0.03em] leading-[1.08] text-foreground">
            UI Component Library
          </h1>
          <p className="max-w-2xl text-base text-muted leading-relaxed">
            Dark-only canvas (<code className="text-foreground">#07080d</code>), Inter typography,
            hairline borders, and shared components from <code className="text-foreground">DESIGN.md</code>.
            Press <kbd className="rounded bg-surface-raised border border-border-strong px-1.5 py-0.5 text-xs text-foreground">Tab</kbd> to
            verify the 2px orange focus ring across interactive controls.
          </p>
        </header>

        {/* 1. Color Tokens */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              01 · Tokens
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Color Palette
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {COLOR_TOKENS.map((token) => (
              <Card key={token.name} className="p-3.5 flex items-center gap-3">
                <div
                  className={`h-10 w-10 shrink-0 rounded-[12px] border border-border-strong ${token.swatchClass}`}
                />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">{token.name}</p>
                  <p className="text-xs text-muted tabular-nums">{token.hex}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* 2. Buttons */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              02 · Button
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Variants &amp; Sizes
            </h2>
          </div>

          <Card>
            <CardContent className="pt-6 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <Button variant="primary" arrow>
                  Create Event
                </Button>
                <Button variant="primary">Primary Action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost Link</Button>
                <Button variant="destructive">Suspend Club</Button>
                <Button variant="primary" disabled>
                  Disabled
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-border">
                <Button variant="primary" size="sm">
                  Small
                </Button>
                <Button variant="primary" size="default">
                  Default
                </Button>
                <Button variant="primary" size="lg" arrow>
                  Large CTA
                </Button>
                <Button variant="secondary" size="icon" aria-label="Add item">
                  <Plus className="w-4 h-4" strokeWidth={1.75} />
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 3. Badges */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              03 · Badge
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Chips &amp; Role Badges
            </h2>
          </div>

          <Card>
            <CardContent className="pt-6 flex flex-wrap items-center gap-3">
              <Badge variant="admin">ADMIN</Badge>
              <Badge variant="host">HOST</Badge>
              <Badge variant="member">MEMBER</Badge>
              <Badge variant="accent">Featured</Badge>
              <Badge variant="accent-soft">Early Bird</Badge>
              <Badge variant="success">Checked In</Badge>
              <Badge variant="danger">Suspended</Badge>
              <Badge variant="outline">v1.0</Badge>
            </CardContent>
          </Card>
        </section>

        {/* 4. Cards */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              04 · Card
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Glass-Dark Cards (Hover for Border &amp; Radial Glow)
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="neutral">Standard Card</Badge>
                  <QrCode className="w-5 h-5 text-accent" strokeWidth={1.75} />
                </div>
                <CardTitle className="pt-2">Rotating QR Passes</CardTitle>
                <CardDescription>
                  Surface background (#0f0e11), 20px radius, subtle top inner highlight, and radial
                  orange glow on hover.
                </CardDescription>
              </CardHeader>
              <CardFooter className="justify-between">
                <span className="text-xs text-muted">30s window</span>
                <Button variant="secondary" size="sm">
                  Inspect
                </Button>
              </CardFooter>
            </Card>

            <Card highlighted>
              <CardHeader>
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="accent">Highlighted Card</Badge>
                  <Sparkles className="w-5 h-5 text-accent" strokeWidth={1.75} />
                </div>
                <CardTitle className="pt-2">AI Event Assistant</CardTitle>
                <CardDescription>
                  Highlighted variant uses an accent-tinted border and subtle orange glow for key
                  tiers or featured panels.
                </CardDescription>
              </CardHeader>
              <CardFooter className="justify-between">
                <span className="text-xs text-muted">Gemini powered</span>
                <Button variant="primary" size="sm" arrow>
                  Try Now
                </Button>
              </CardFooter>
            </Card>
          </div>
        </section>

        {/* 5. StatCard */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              05 · StatCard
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Metrics &amp; Sparklines
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Active Clubs"
              value="24"
              delta="+14.2%"
              icon={Users}
              sparkline={[10, 12, 11, 15, 18, 21, 24]}
            />
            <StatCard
              label="Upcoming Events"
              value="18"
              delta="+6.0%"
              icon={Calendar}
              sparkline={[6, 9, 8, 12, 13, 15, 18]}
            />
            <StatCard
              label="Tickets Issued"
              value="1,284"
              delta="+22.8%"
              icon={Ticket}
              sparkline={[420, 560, 610, 790, 920, 1110, 1284]}
            />
            <StatCard
              label="No-Show Rate"
              value="4.2%"
              delta="-1.8%"
              icon={QrCode}
              sparkline={[8.4, 7.6, 6.9, 6.2, 5.4, 4.8, 4.2]}
            />
          </div>
        </section>

        {/* 6. Inputs & Controls */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              06 · Input
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Inputs, Select &amp; Textarea
            </h2>
          </div>

          <Card>
            <CardContent className="pt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="space-y-1.5">
                <Label htmlFor="design-input-default">Club Name</Label>
                <Input
                  id="design-input-default"
                  value={sampleText}
                  onChange={(e) => setSampleText(e.target.value)}
                  placeholder="e.g. Robotics & AI Society"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="design-select">Role Filter</Label>
                <Select
                  id="design-select"
                  value={sampleRole}
                  onChange={(e) => setSampleRole(e.target.value)}
                >
                  <option value="MEMBER">MEMBER</option>
                  <option value="HOST">HOST</option>
                  <option value="ADMIN">ADMIN</option>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="design-input-error">Validation Error State</Label>
                <Input
                  id="design-input-error"
                  defaultValue="invalid-email"
                  aria-invalid="true"
                />
                <p className="text-xs font-medium text-danger">Please enter a valid email address.</p>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="design-input-disabled">Disabled Input</Label>
                <Input
                  id="design-input-disabled"
                  defaultValue="Read-only value"
                  disabled
                />
              </div>

              <div className="space-y-1.5 md:col-span-2">
                <Label htmlFor="design-textarea">Event Description</Label>
                <Textarea
                  id="design-textarea"
                  placeholder="Describe your event in plain text..."
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* 7. Alerts */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              07 · Alert
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Status &amp; Feedback Banners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Alert variant="default">
              <Info className="w-4 h-4 mt-0.5 shrink-0 text-muted" strokeWidth={1.75} />
              <div>
                <AlertTitle>Session Notice</AlertTitle>
                <AlertDescription>
                  Authentication uses an httpOnly cookie verified against PostgreSQL.
                </AlertDescription>
              </div>
            </Alert>

            <Alert variant="accent">
              <Sparkles className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <AlertTitle>Early-Bird Window Open</AlertTitle>
                <AlertDescription>
                  Discounted passes remain available for the next 48 hours.
                </AlertDescription>
              </div>
            </Alert>

            <Alert variant="success">
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <AlertTitle>Ticket Verified</AlertTitle>
                <AlertDescription>
                  Attendee checked in cleanly within the 30-second QR window.
                </AlertDescription>
              </div>
            </Alert>

            <Alert variant="destructive">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" strokeWidth={1.75} />
              <div>
                <AlertTitle>Action Blocked</AlertTitle>
                <AlertDescription>
                  This account is suspended and cannot access club rooms.
                </AlertDescription>
              </div>
            </Alert>
          </div>
        </section>

        {/* 8. EmptyState & Skeleton */}
        <section className="space-y-4">
          <div className="space-y-1">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-muted">
              08 · EmptyState &amp; Skeleton
            </p>
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-foreground">
              Zero-Data &amp; Loading States
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <EmptyState
              icon={Search}
              title="No upcoming events yet"
              description="When clubs publish events, they will show up here with ticket tiers and live seat counts."
              action={
                <Button variant="primary" size="sm" arrow>
                  Browse Clubs
                </Button>
              }
            />

            <div className="space-y-4">
              <SkeletonCard />
              <Card className="p-5 space-y-3">
                <div className="flex items-center gap-3">
                  <Skeleton className="h-10 w-10 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-3.5 w-1/3" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
