import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Bell,
  Calendar,
  Check,
  MessageSquare,
  QrCode,
  ShieldCheck,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Footer } from '../components/Footer.jsx';
import { BentoGrid } from '../components/home/BentoGrid.jsx';
import { HeroMockup } from '../components/home/HeroMockup.jsx';
import { Reveal } from '../components/motion/Reveal.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Button } from '../components/ui/button.jsx';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card.jsx';

const HERO_WORDS = ['Every', 'club,', 'ticket,', 'and', 'pass', 'in', 'one', 'place.'];

const MARQUEE_FEATURES = [
  { label: 'Clubs', icon: Users },
  { label: 'Events', icon: Calendar },
  { label: 'Tickets', icon: Ticket },
  { label: 'QR Passes', icon: QrCode },
  { label: 'Live Chat', icon: MessageSquare },
  { label: 'AI Assistant', icon: Sparkles },
  { label: 'Reminders', icon: Bell },
];

const SPLIT_CHECKS = [
  'Instant suspension verified against PostgreSQL on every request',
  'Server-verified Razorpay checkout with immutable double-entry ledger',
  'Anti-screenshot 30-second rotating HMAC QR passes at the door',
  'Automated 60, 30, and 10-minute reminders queued via pg-boss',
];

const TICKET_TIERS = [
  {
    name: 'Free RSVP',
    subtitle: 'Open campus meetups, club info sessions, and weekly study jams.',
    priceLabel: '₹0 · Free pass',
    highlighted: false,
    features: [
      'Instant ticket issuance with QR pass',
      'Per-event seat capacity enforcement',
      'Event & club live chat room access',
      'Automatic 60 / 30 / 10m reminders',
    ],
  },
  {
    name: 'Early-Bird',
    subtitle: 'Reward fast signups with a time-boxed or limited-seat discount tier.',
    priceLabel: 'Custom paise pricing',
    highlighted: true,
    badge: 'Most Popular',
    features: [
      'Limited capacity pool & cutoff window',
      'Idempotent Razorpay TEST checkout',
      'Server-side signature & price check',
      'Immutable double-entry ledger rows',
      '30s rotating QR door check-in',
    ],
  },
  {
    name: 'VIP Pass',
    subtitle: 'Front-row seating, workshop kits, or backstage access for flagship fests.',
    priceLabel: 'Tiered host control',
    highlighted: false,
    features: [
      'Separate VIP inventory & capacity cap',
      'Distinct VIP pass badge on QR check-in',
      'Reversing-entry refund audit trail',
      'Priority host scanner verification',
      'Dedicated attendee profile visibility',
    ],
  },
];

const GALLERY_EVENTS = [
  {
    tag: 'Hackathon · Demo Day',
    title: 'Campus Build & Ship Weekend',
    description:
      'Team registration, free builder passes, and live room updates across a 24-hour sprint.',
    gradient:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(240,97,7,0.45),transparent_55%),linear-gradient(135deg,#181210_0%,#0f0e11_60%,#1a1520_100%)]',
  },
  {
    tag: 'Culture · Live Music',
    title: 'Acoustic Sunset Sessions',
    description:
      'Early-bird and VIP passes with instant Razorpay checkout and fast phone-camera check-in.',
    gradient:
      'bg-[radial-gradient(circle_at_75%_25%,rgba(241,144,91,0.4),transparent_55%),linear-gradient(135deg,#131118_0%,#19100c_55%,#0b0b10_100%)]',
  },
  {
    tag: 'Workshop · Design',
    title: 'Product & Systems Critique',
    description:
      'Private guild workshops with host-approved membership, shared chat, and timed reminders.',
    gradient:
      'bg-[radial-gradient(circle_at_50%_15%,rgba(240,97,7,0.35),transparent_60%),linear-gradient(135deg,#0f0e13_0%,#171316_55%,#0c0c10_100%)]',
  },
];

function OrangeCheck({ text }) {
  return (
    <li className="flex items-start gap-3 text-sm text-foreground/90">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-accent text-[#07080d]">
        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
      </span>
      <span className="leading-relaxed">{text}</span>
    </li>
  );
}

export function HomePage() {
  const { user } = useAuth();
  const location = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [location.hash, prefersReduced]);

  const handleHeroMouseMove = (e) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--hero-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--hero-y', `${e.clientY - rect.top}px`);
  };

  const headlineBaseDelay = HERO_WORDS.length * 0.06;

  return (
    <div className="overflow-x-clip">
      {/* HERO WITH SUN EFFECT & FRAMED DASHBOARD MOCKUP */}
      <section
        onMouseMove={handleHeroMouseMove}
        className="relative overflow-hidden pt-14 sm:pt-20 pb-20 sm:pb-28"
      >
        {/* Cursor-following faint orange spotlight */}
        {!prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(560px circle at var(--hero-x, 50%) var(--hero-y, 26%), rgba(240, 97, 7, 0.1), transparent 70%)',
            }}
          />
        )}

        {/* CSS-only Sun Glow + Two-Ring Conic-Gradient Arc */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[175px] sm:top-[205px] flex justify-center"
        >
          {/* Pulsing blurred orange glow underneath the ring */}
          <div
            className="hero-sun-glow absolute left-1/2 -top-12 h-[340px] w-[540px] sm:h-[440px] sm:w-[920px] -translate-x-1/2 rounded-full blur-[58px]"
            style={{
              background:
                'radial-gradient(ellipse 64% 52% at 54% 24%, rgba(255, 240, 224, 0.24), rgba(240, 97, 7, 0.46) 34%, rgba(241, 144, 91, 0.16) 56%, transparent 78%)',
            }}
          />

          {/* Outer 2px conic-gradient arc + inner subtle concentric echo ring */}
          <div className="hero-sun-ring absolute left-1/2 top-0 h-[560px] w-[560px] sm:h-[1000px] sm:w-[1000px] -translate-x-1/2 rounded-full p-[2px]">
            <div className="hero-sun-ring-inner absolute inset-8 sm:inset-14 rounded-full p-[1px]" />
          </div>
        </div>

        {/* Bottom fade into canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-b from-transparent to-background z-20"
        />

        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium tracking-[-0.03em] leading-[1.05] text-foreground">
              {HERO_WORDS.map((word, idx) =>
                prefersReduced ? (
                  <span key={`${word}-${idx}`} className="inline-block mr-[0.26em]">
                    {word}
                  </span>
                ) : (
                  <motion.span
                    key={`${word}-${idx}`}
                    className="inline-block mr-[0.26em]"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                      delay: idx * 0.06,
                    }}
                  >
                    {word}
                  </motion.span>
                )
              )}
            </h1>

            {prefersReduced ? (
              <p className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed">
                Samaagum unifies campus clubs, tiered ticketing, 30-second rotating QR passes, live
                chat, and automatic reminders inside one fast workspace.
              </p>
            ) : (
              <motion.p
                className="text-base sm:text-lg text-muted max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: headlineBaseDelay + 0.04,
                }}
              >
                Samaagum unifies campus clubs, tiered ticketing, 30-second rotating QR passes, live
                chat, and automatic reminders inside one fast workspace.
              </motion.p>
            )}

            {prefersReduced ? (
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <Link to={user ? '/dashboard' : '/register'}>
                  <Button variant="primary" size="lg" arrow>
                    {user ? 'Open Dashboard' : 'Get started'}
                  </Button>
                </Link>
                <a href="#features">
                  <Button variant="secondary" size="lg">
                    Explore features
                  </Button>
                </a>
              </div>
            ) : (
              <motion.div
                className="flex flex-wrap items-center justify-center gap-3 pt-1"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: headlineBaseDelay + 0.14,
                }}
              >
                <Link to={user ? '/dashboard' : '/register'}>
                  <Button variant="primary" size="lg" arrow>
                    {user ? 'Open Dashboard' : 'Get started'}
                  </Button>
                </Link>
                <a href="#features">
                  <Button variant="secondary" size="lg">
                    Explore features
                  </Button>
                </a>
              </motion.div>
            )}
          </div>

          <HeroMockup />
        </div>
      </section>

      {/* SLOW INFINITE MARQUEE STRIP OF FEATURE NAMES */}
      <section aria-label="Platform capabilities" className="border-y border-border bg-surface/40 py-6">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 overflow-hidden relative">
          {prefersReduced ? (
            <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
              {MARQUEE_FEATURES.map(({ label, icon: Icon }) => (
                <div key={label} className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                  <Icon className="w-4 h-4 text-accent" strokeWidth={1.75} />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          ) : (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-background to-transparent z-10"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-background to-transparent z-10"
              />
              <div className="marquee-track gap-12 items-center">
                {[...MARQUEE_FEATURES, ...MARQUEE_FEATURES].map(({ label, icon: Icon }, idx) => (
                  <div
                    key={`${label}-${idx}`}
                    className="inline-flex items-center gap-2.5 text-sm font-medium text-muted whitespace-nowrap px-2"
                  >
                    <Icon className="w-4 h-4 text-accent" strokeWidth={1.75} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* 3-COLUMN BENTO GRID (6 CARDS) */}
      <BentoGrid />

      {/* SPLIT FEATURE SECTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Glowing angled mini-dashboard + popping orange KPI card */}
          <Reveal from="left" className="lg:col-span-6">
            <div className="relative rounded-[24px] border border-border bg-[linear-gradient(180deg,#121117_0%,#09080c_100%)] p-6 sm:p-9 overflow-hidden shadow-card">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-56 w-64 rounded-full bg-accent/30 blur-3xl"
              />

              <div className="relative space-y-5">
                {/* Floating toast card */}
                <div className="rounded-[16px] border border-border-strong bg-[rgba(21,20,26,0.92)] backdrop-blur-md p-4 flex items-center gap-3.5 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.85)]">
                  <div className="h-10 w-10 rounded-[12px] bg-accent text-[#07080d] flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(240,97,7,0.5)]">
                    <ShieldCheck className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">Passes always LIVE!</p>
                    <p className="text-xs text-muted">
                      HMAC time-window verified on server before admitting attendee
                    </p>
                  </div>
                </div>

                {/* Angled mini-dashboard backdrop with popping glowing orange card */}
                <div className="relative pt-3 pb-2">
                  <div
                    className="rounded-[16px] border border-border bg-[#0c0b10] p-4 opacity-70"
                    style={
                      prefersReduced
                        ? undefined
                        : { transform: 'perspective(900px) rotateX(18deg) rotateZ(-4deg)' }
                    }
                  >
                    <div className="flex items-center justify-between text-[11px] text-muted pb-3 border-b border-border">
                      <span>Events &middot; Check-in</span>
                      <span>Live scanner</span>
                    </div>
                    <div className="h-20" />
                  </div>

                  {/* Popping glowing orange KPI tile */}
                  <div
                    className="relative -mt-16 mx-auto max-w-[280px] rounded-[16px] border border-[#ffb085]/50 bg-gradient-to-br from-[#f06107] via-[#f06107] to-[#c94700] p-4 text-[#07080d] shadow-[0_20px_56px_-8px_rgba(240,97,7,0.75)]"
                    style={
                      prefersReduced
                        ? undefined
                        : { transform: 'perspective(900px) rotateX(10deg) rotateZ(-6deg)' }
                    }
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.06em]">
                      <span>Rotating Pass</span>
                      <span>30s Window</span>
                    </div>
                    <div className="mt-3 flex items-end justify-between">
                      <div>
                        <p className="text-[11px] font-medium opacity-85">Check-in Rate</p>
                        <p className="text-2xl font-bold tracking-tight tabular-nums">94.2%</p>
                      </div>
                      <QrCode className="w-8 h-8 opacity-90" strokeWidth={1.75} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Text + Secondary button + Orange-check list */}
          <Reveal from="right" className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                Trusted by design
              </p>
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground">
                Server-verified from login to door check-in
              </h2>
              <p className="text-base text-muted leading-relaxed">
                Every action is checked against PostgreSQL on the server—capacity, ticket prices,
                club membership, and account suspension—never trusting the browser alone.
              </p>
            </div>

            <div>
              <a href="#tickets">
                <Button variant="secondary" arrow>
                  See ticket tiers
                </Button>
              </a>
            </div>

            <ul className="space-y-3.5 pt-2">
              {SPLIT_CHECKS.map((item) => (
                <OrangeCheck key={item} text={item} />
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FREE / EARLY-BIRD / VIP TICKET TYPES */}
      <section id="tickets" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
        <Reveal from="up" className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
            Flexible Ticketing
          </p>
          <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground">
            Three ticket tiers for every campus event
          </h2>
          <p className="text-base text-muted">
            Mix free RSVPs, early-bird waves, and VIP passes on any event with automatic inventory
            and ledger tracking.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch pt-2">
          {TICKET_TIERS.map((tier, idx) => (
            <Reveal
              key={tier.name}
              from="right"
              delay={idx * 0.08}
              className={tier.highlighted ? 'h-full md:-translate-y-2' : 'h-full'}
            >
              <Card highlighted={tier.highlighted} className="h-full flex flex-col justify-between">
                <CardHeader className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle>{tier.name}</CardTitle>
                    {tier.badge && <Badge variant="accent">{tier.badge}</Badge>}
                  </div>
                  <p className="text-xs font-medium uppercase tracking-[0.06em] text-accent-soft">
                    {tier.priceLabel}
                  </p>
                  <CardDescription>{tier.subtitle}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-5 flex-1">
                  <Link to={user ? '/dashboard' : '/register'} className="block">
                    <Button
                      variant={tier.highlighted ? 'primary' : 'secondary'}
                      className="w-full"
                      arrow={tier.highlighted}
                    >
                      {user ? 'Configure in Dashboard' : 'Get started'}
                    </Button>
                  </Link>

                  <ul className="space-y-3 pt-2 border-t border-border">
                    {tier.features.map((feat) => (
                      <OrangeCheck key={feat} text={feat} />
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3-CARD GRADIENT PLACEHOLDER EVENTS GALLERY */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
        <Reveal from="up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-xl">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
              Event Formats
            </p>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground">
              Ready for every kind of gathering
            </h2>
          </div>
          <Link to={user ? '/dashboard' : '/register'}>
            <Button variant="secondary" arrow>
              {user ? 'Go to Dashboard' : 'Launch a club'}
            </Button>
          </Link>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GALLERY_EVENTS.map((ev, idx) => (
            <Reveal key={ev.title} from="right" delay={idx * 0.08} className="h-full">
              <Card className="h-full overflow-hidden flex flex-col">
                <div
                  className={`h-44 w-full border-b border-border p-4 flex items-end justify-between ${ev.gradient}`}
                >
                  <Badge variant="outline" className="bg-[rgba(7,8,13,0.7)] backdrop-blur-md">
                    {ev.tag}
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{ev.title}</CardTitle>
                  <CardDescription>{ev.description}</CardDescription>
                </CardHeader>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
        <Reveal from="up">
          <Card highlighted className="relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 -top-24 -translate-x-1/2 h-64 w-[520px] rounded-full bg-accent/25 blur-3xl"
            />
            <div className="relative z-10 max-w-2xl mx-auto space-y-5">
              <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.1] text-foreground">
                Bring your clubs, tickets, and check-ins together.
              </h2>
              <p className="text-base text-muted">
                Create an account in seconds or sign in to explore the Samaagum workspace.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link to={user ? '/dashboard' : '/register'}>
                  <Button variant="primary" size="lg" arrow>
                    {user ? 'Open Dashboard' : 'Create your account'}
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="secondary" size="lg">
                    Sign in
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </Reveal>
      </section>

      <Footer />
    </div>
  );
}
