import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bell,
  Lock,
  MessageSquare,
  QrCode,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { Reveal, SectionHeading } from '../motion/Reveal.jsx';
import { Badge } from '../ui/badge.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card.jsx';

const AI_DRAFT_ITEMS = [
  { name: 'Event title & schedule', meta: 'Parsed from 1 sentence' },
  { name: 'Venue & seat capacity', meta: 'Auto-structured' },
  { name: 'Free / Early-Bird / VIP', meta: 'Paise tiers ready' },
  { name: 'Host review & publish', meta: 'Editable draft' },
];

/**
 * C7: Bento grid with 40px rise (stagger 120ms) and inner card micro-animations.
 * Contains zero invented business metrics (DESIGN.md section 6).
 */
export function BentoGrid() {
  const prefersReduced = useReducedMotion();
  const sparkGradId = useId();

  return (
    <section
      id="features"
      className="section-contain max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12"
    >
      <SectionHeading
        eyebrow="Everything in one place"
        title="Built to replace five disconnected tools"
        subtitle="From club onboarding to camera check-in and double-entry ledgers, every workflow shares one verified account and database."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card (a): Orange highlighted row slides in from left with pulsing status dot */}
        <Reveal from="up" distance={40} delay={0} className="h-full">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Free, Early-Bird &amp; VIP Tickets</CardTitle>
              <CardDescription>
                Configure ticket waves with strict seat caps, integer-paise pricing, and Razorpay
                checkout.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-[14px] border border-border bg-[#0b0a0e] p-3 space-y-2 overflow-hidden">
                {prefersReduced ? (
                  <div className="flex items-center justify-between gap-2 rounded-[10px] bg-gradient-to-r from-[#f06107] to-[#f1905b] px-3 py-2 text-[#07080d] shadow-[0_0_24px_-4px_rgba(240,97,7,0.65)]">
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                      <span className="h-2 w-2 rounded-full bg-[#07080d]" />
                      <span>Early-Bird Wave</span>
                    </span>
                    <span className="text-[13px] font-semibold">Active</span>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-center justify-between gap-2 rounded-[10px] bg-gradient-to-r from-[#f06107] to-[#f1905b] px-3 py-2 text-[#07080d] shadow-[0_0_24px_-4px_rgba(240,97,7,0.65)]"
                  >
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                      <span className="status-dot-pulse h-2 w-2 rounded-full bg-[#07080d]" />
                      <span>Early-Bird Wave</span>
                    </span>
                    <span className="text-[13px] font-semibold">Active</span>
                  </motion.div>
                )}

                <div className="flex items-center justify-between gap-2 rounded-[10px] border border-border bg-surface-raised px-3 py-2 text-[13px] text-[#a0a2ad]">
                  <span className="inline-flex items-center gap-1.5">
                    <Ticket className="w-3.5 h-3.5 text-muted" strokeWidth={1.75} />
                    <span>Free RSVP &middot; VIP Pass</span>
                  </span>
                  <span className="text-[13px]">Cap enforced</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        {/* Card (b): Sparkline that draws itself (no fake metrics) */}
        <Reveal from="up" distance={40} delay={0.12} className="h-full">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Public &amp; Private Clubs</CardTitle>
              <CardDescription>
                Run open campus societies or approval-gated guilds with clear member, host, and
                admin roles.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-[14px] border border-border bg-[#0b0a0e] p-3.5 space-y-3">
                <div className="flex items-center justify-between text-[13px] uppercase tracking-[0.06em] text-[#a0a2ad]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
                    <span>Role Access</span>
                  </span>
                  <span className="text-[13px] text-accent-soft normal-case tracking-normal">
                    DB verified
                  </span>
                </div>
                <div className="flex items-end justify-between gap-3">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="admin" className="text-[13px]">ADMIN</Badge>
                    <Badge variant="host" className="text-[13px]">HOST</Badge>
                    <Badge variant="member" className="text-[13px]">MEMBER</Badge>
                  </div>
                  <svg width="78" height="28" viewBox="0 0 78 28" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id={sparkGradId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#f06107" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#f06107" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M2,23 L16,19 L30,21 L44,13 L58,10 L76,4 L76,28 L2,28 Z"
                      fill={`url(#${sparkGradId})`}
                    />
                    {prefersReduced ? (
                      <path
                        d="M2,23 L16,19 L30,21 L44,13 L58,10 L76,4"
                        stroke="#f06107"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    ) : (
                      <motion.path
                        d="M2,23 L16,19 L30,21 L44,13 L58,10 L76,4"
                        pathLength={1}
                        strokeDasharray="1"
                        stroke="#f06107"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ strokeDashoffset: 1 }}
                        whileInView={{ strokeDashoffset: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: 'easeOut' }}
                      />
                    )}
                  </svg>
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        {/* Card (c): Tall card with pulsing orange funnel beam + 4px floating icon tile */}
        <Reveal from="up" distance={40} delay={0.24} className="h-full lg:row-span-2">
          <Card className="h-full flex flex-col justify-between overflow-hidden">
            <div className="relative flex-1 min-h-[210px] flex flex-col items-center justify-center px-6 pt-8 pb-6 bg-[#0b0a0e]/70 border-b border-border overflow-hidden">
              {/* Pulsing orange funnel beam (opacity 0.8 <-> 1 over 3s) */}
              <div
                aria-hidden="true"
                className="funnel-pulse pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-40 w-44 bg-gradient-to-b from-[#f06107] via-[#f1905b]/75 to-transparent"
                style={{ clipPath: 'polygon(10% 0%, 90% 0%, 63% 100%, 37% 100%)' }}
              />
              {/* Small radial accent highlight under 400px (no blur filter) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 h-40 w-40 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(240,97,7,0.28), transparent 70%)',
                }}
              />

              {/* Floating icon tile (4px over 4s) */}
              <div className="float-4px relative z-10 mt-12 h-16 w-16 rounded-[18px] border border-accent/55 bg-[#15141a] text-foreground flex items-center justify-center shadow-[0_0_32px_rgba(240,97,7,0.45)]">
                <QrCode className="w-7 h-7 text-accent-soft" strokeWidth={1.75} />
              </div>
            </div>

            <CardHeader className="pt-6">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-lg">Rotating 30s QR Passes</CardTitle>
                <Badge variant="accent" className="text-[13px]">HMAC-SHA256</Badge>
              </div>
              <CardDescription>
                Each pass generates a fresh QR code every 30 seconds so screenshots cannot be reused
                at the door, scanned straight from a host&apos;s phone camera.
              </CardDescription>
            </CardHeader>
          </Card>
        </Reveal>

        {/* Card (d): Wide AI card with 2 twinkling sparkles + list items fading in one by one */}
        <Reveal from="up" distance={40} delay={0.36} className="h-full md:col-span-2">
          <Card className="h-full grid grid-cols-1 sm:grid-cols-12 overflow-hidden">
            <CardHeader className="sm:col-span-5 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CardTitle className="text-lg">AI Event Assistant</CardTitle>
                  <Badge variant="accent" className="text-[13px]">Gemini</Badge>
                </div>
                <CardDescription>
                  Describe an event in one plain sentence and get a structured draft with schedule,
                  capacity, and ticket tiers ready to review.
                </CardDescription>
              </div>

              <div className="pt-4 flex items-center gap-2 text-[13px] text-[#a0a2ad]">
                <Sparkles className="w-4 h-4 text-accent" strokeWidth={1.75} />
                <span>One-sentence event drafting</span>
              </div>
            </CardHeader>

            <CardContent className="sm:col-span-7 pt-6 sm:pl-0 flex items-center">
              <div className="relative w-full rounded-[16px] border border-border bg-[#0b0a0e] p-4 flex items-center justify-between gap-4">
                <ul className="space-y-2 flex-1 min-w-0">
                  {AI_DRAFT_ITEMS.map((item, idx) =>
                    prefersReduced ? (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-2 rounded-[10px] border border-border bg-surface-raised/80 px-3 py-1.5 text-[13px]"
                      >
                        <span className="font-medium text-foreground truncate">{item.name}</span>
                        <span className="text-[13px] text-[#a0a2ad] shrink-0">{item.meta}</span>
                      </li>
                    ) : (
                      <motion.li
                        key={item.name}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.45, delay: 0.15 + idx * 0.1, ease: 'easeOut' }}
                        className="flex items-center justify-between gap-2 rounded-[10px] border border-border bg-surface-raised/80 px-3 py-1.5 text-[13px]"
                      >
                        <span className="font-medium text-foreground truncate">{item.name}</span>
                        <span className="text-[13px] text-[#a0a2ad] shrink-0">{item.meta}</span>
                      </motion.li>
                    )
                  )}
                </ul>

                {/* Two twinkling sparkles (scale & opacity, staggered, 2.5s loop) */}
                <div className="hidden sm:flex flex-col items-center justify-center gap-2 px-3 shrink-0">
                  <Sparkles
                    className="sparkle-twinkle w-7 h-7 text-foreground"
                    strokeWidth={1.5}
                  />
                  <Sparkles
                    className="sparkle-twinkle w-4 h-4 text-accent-soft -mr-5"
                    style={{ animationDelay: '1.25s' }}
                    strokeWidth={1.75}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        {/* Card 5: Live Club & Event Chat */}
        <Reveal from="up" distance={40} delay={0.48} className="h-full">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Live Club &amp; Event Chat</CardTitle>
              <CardDescription>
                Socket.IO rooms accessible strictly to active club members and verified ticket
                holders.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-[14px] border border-border bg-[#0b0a0e] p-3.5 flex items-center justify-between gap-3">
                <div className="h-11 w-11 rounded-[12px] border border-accent/45 bg-accent/15 flex items-center justify-center shadow-[0_0_24px_-4px_rgba(240,97,7,0.5)]">
                  <MessageSquare className="w-5 h-5 text-accent" strokeWidth={1.75} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-medium text-foreground">Socket.IO Rooms</p>
                  <p className="text-[13px] text-[#a0a2ad]">Club &amp; ticket gated</p>
                </div>
                <Badge variant="success" className="text-[13px]">Live</Badge>
              </div>
            </CardContent>
          </Card>
        </Reveal>

        {/* Card 6: Automatic Reminders & Security */}
        <Reveal from="up" distance={40} delay={0.6} className="h-full md:col-span-2">
          <Card className="h-full flex flex-col justify-between">
            <CardHeader className="pb-4">
              <CardTitle className="text-lg">Automatic Reminders &amp; Instant Security</CardTitle>
              <CardDescription>
                PostgreSQL-backed pg-boss jobs send deduplicated reminders 60, 30, and 10 minutes
                before kickoff, while every request verifies account status directly against the
                database.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-[14px] border border-border bg-[#0b0a0e] p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-[13px] text-[#a0a2ad]">
                  <Bell className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} />
                  <span>Scheduled pre-event notifications</span>
                  <Lock className="w-3.5 h-3.5 text-muted ml-2 shrink-0" strokeWidth={1.75} />
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="rounded-full border border-border bg-surface-raised px-3 py-1 text-[13px] text-[#a0a2ad] tabular-nums">
                    60m before
                  </span>
                  <span className="rounded-full border border-border bg-surface-raised px-3 py-1 text-[13px] text-[#a0a2ad] tabular-nums">
                    30m before
                  </span>
                  <span className="rounded-full border border-accent/45 bg-accent/20 px-3 py-1 text-[13px] font-medium text-accent-soft tabular-nums">
                    10m before
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}
