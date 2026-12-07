import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Bell,
  Calendar,
  MessageSquare,
  QrCode,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Footer } from '../components/Footer.jsx';
import { BentoGrid } from '../components/home/BentoGrid.jsx';
import { EventsGallery } from '../components/home/EventsGallery.jsx';
import { HeroMockup } from '../components/home/HeroMockup.jsx';
import { HeroSun } from '../components/home/HeroSun.jsx';
import { SplitFeatures } from '../components/home/SplitFeatures.jsx';
import { TicketTiers } from '../components/home/TicketTiers.jsx';
import { CursorOrb } from '../components/motion/CursorOrb.jsx';
import { Reveal } from '../components/motion/Reveal.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Button } from '../components/ui/button.jsx';
import { Card } from '../components/ui/card.jsx';

const MARQUEE_FEATURES = [
  { label: 'Clubs', icon: Users },
  { label: 'Events', icon: Calendar },
  { label: 'Tickets', icon: Ticket },
  { label: 'QR Passes', icon: QrCode },
  { label: 'Live Chat', icon: MessageSquare },
  { label: 'AI Assistant', icon: Sparkles },
  { label: 'Reminders', icon: Bell },
];

export function HomePage() {
  const { user } = useAuth();
  const location = useLocation();
  const prefersReduced = useReducedMotion();
  const footerRef = useRef(null);
  const contentRef = useRef(null);

  // C3: Hero scroll fade/rise/scale over first 600px
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  const heroY = useTransform(scrollY, [0, 600], [0, -60]);
  const heroScale = useTransform(scrollY, [0, 600], [1, 0.96]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [location.hash, prefersReduced]);

  // C13: Sync main wrapper margin-bottom to fixed footer height for curtain reveal (zero state on scroll)
  useEffect(() => {
    const footerEl = footerRef.current;
    const contentEl = contentRef.current;
    if (!footerEl || !contentEl) return;

    const syncHeight = () => {
      const h = footerEl.getBoundingClientRect().height;
      contentEl.style.marginBottom = `${Math.ceil(h)}px`;
    };

    syncHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(syncHeight);
      observer.observe(footerEl);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, []);

  return (
    <div className="relative bg-background">
      {/* C2: Soft 160px orange cursor orb */}
      <CursorOrb />

      {/* C13: Opaque z-10 content wrapper sliding over z-0 fixed footer */}
      <div ref={contentRef} className="relative z-10 bg-background overflow-x-clip">
        {/* HERO WITH LAYERED PLANET-ECLIPSE SUN & QUICK ACTIONS PANEL */}
        <section className="section-contain relative overflow-hidden pt-10 sm:pt-14 pb-20 sm:pb-28">
          <div className="relative max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
            {/* Hero text sits cleanly ABOVE the sun crest; C3 scroll transform */}
            <motion.div
              style={
                prefersReduced
                  ? undefined
                  : { opacity: heroOpacity, y: heroY, scale: heroScale }
              }
              className="relative z-20 max-w-3xl mx-auto space-y-5"
            >
              {/* C1: Small badge pill above headline (after navbar at 300ms -> 450ms) */}
              {prefersReduced ? (
                <div>
                  <Badge variant="accent" className="px-3 py-1 text-[13px]">
                    Campus Beta &middot; v0.1
                  </Badge>
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.45, ease: 'easeOut' }}
                >
                  <Badge variant="accent" className="px-3 py-1 text-[13px]">
                    Campus Beta &middot; v0.1
                  </Badge>
                </motion.div>
              )}

              {/* C1: Headline fades in from opacity 0 with 6px blur to sharp over 500ms */}
              {prefersReduced ? (
                <h1 className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium tracking-[-0.03em] leading-[1.05] text-foreground">
                  Every club, ticket, and pass in one place.
                </h1>
              ) : (
                <motion.h1
                  className="text-[clamp(2.5rem,6vw,4.5rem)] font-medium tracking-[-0.03em] leading-[1.05] text-foreground"
                  initial={{ opacity: 0, filter: 'blur(6px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                  Every club, ticket, and pass in one place.
                </motion.h1>
              )}

              {/* C1: Subline at 600ms */}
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
                  transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
                >
                  Samaagum unifies campus clubs, tiered ticketing, 30-second rotating QR passes, live
                  chat, and automatic reminders inside one fast workspace.
                </motion.p>
              )}

              {/* C1: Two buttons at 750ms */}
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
                  transition={{ duration: 0.5, delay: 0.75, ease: 'easeOut' }}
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
            </motion.div>

            {/* A: Sun crest sits ~40px (mt-10) below the buttons; Quick Actions panel overlaps lower disc */}
            <div className="relative mt-10 pt-24 sm:pt-32">
              <HeroSun />
              <HeroMockup />
            </div>
          </div>
        </section>

        {/* C6: SEAMLESS INFINITE FEATURE STRIP IN GREY WITH FADE MASKS */}
        <section
          aria-label="Platform capabilities"
          className="section-contain border-y border-border bg-surface/40 py-6"
        >
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 overflow-hidden relative">
            {prefersReduced ? (
              <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
                {MARQUEE_FEATURES.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 text-sm font-medium text-muted"
                  >
                    <Icon className="w-4 h-4 text-muted" strokeWidth={1.75} />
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
                <div className="marquee-track items-center">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex items-center gap-12 pr-12 shrink-0">
                      {MARQUEE_FEATURES.map(({ label, icon: Icon }) => (
                        <div
                          key={`${dup}-${label}`}
                          className="inline-flex items-center gap-2.5 text-sm font-medium text-muted whitespace-nowrap"
                        >
                          <Icon className="w-4 h-4 text-muted" strokeWidth={1.75} />
                          <span>{label}</span>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>

        {/* C7: 3-COLUMN BENTO GRID */}
        <BentoGrid />

        {/* C9: ALTERNATING SPLIT FEATURE ROWS */}
        <SplitFeatures />

        {/* C10: FREE / EARLY-BIRD / VIP TICKET TIERS */}
        <TicketTiers />

        {/* C11: 3-CARD EVENTS GALLERY */}
        <EventsGallery />

        {/* C12: CLOSING CALL TO ACTION WITH PULSING BOTTOM ORANGE GLOW BAR */}
        <section className="section-contain max-w-[1200px] mx-auto px-4 sm:px-6 pb-20 sm:pb-28">
          <Reveal from="up" distance={32}>
            <Card className="relative overflow-hidden px-6 py-12 sm:px-12 sm:py-16 text-center border-border-strong">
              {/* Subtle top radial accent (CSS gradient only, no blur filter) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'radial-gradient(480px 200px at 50% 0%, rgba(240, 97, 7, 0.14), transparent 72%)',
                }}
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

              {/* C12: Glowing orange bar along the bottom edge with gentle opacity pulse */}
              <div
                aria-hidden="true"
                className="cta-bar-pulse pointer-events-none absolute inset-x-0 bottom-0 h-[3px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent 5%, #f06107 32%, #f1905b 50%, #f06107 68%, transparent 95%)',
                  boxShadow:
                    '0 -2px 24px 3px rgba(240, 97, 7, 0.55), 0 0 32px 6px rgba(240, 97, 7, 0.35)',
                }}
              />
            </Card>
          </Reveal>
        </section>
      </div>

      {/* C13: Curtain-revealed fixed footer */}
      <Footer ref={footerRef} curtain />
    </div>
  );
}
