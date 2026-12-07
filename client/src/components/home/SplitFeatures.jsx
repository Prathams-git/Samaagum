import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, CreditCard, QrCode, ShieldCheck } from 'lucide-react';
import { Reveal } from '../motion/Reveal.jsx';
import { Badge } from '../ui/badge.jsx';
import { Button } from '../ui/button.jsx';

const CHECKIN_CHECKS = [
  'Instant suspension verified against PostgreSQL on every request',
  'Anti-screenshot 30-second rotating HMAC QR passes at the door',
  'Host-only camera scanner rejects duplicate or expired check-ins',
  'Automated 60, 30, and 10-minute reminders queued via pg-boss',
];

const LEDGER_CHECKS = [
  'Integer-paise amounts—never floating-point rounding drift',
  'Idempotent Razorpay webhook & signature verification before issuing tickets',
  'Append-only double-entry DEBIT and CREDIT rows per transaction',
  'Refunds recorded strictly as balanced reversing ledger entries',
];

function StaggeredChecklist({ items }) {
  const prefersReduced = useReducedMotion();

  return (
    <ul className="space-y-3.5 pt-2">
      {items.map((text, idx) =>
        prefersReduced ? (
          <li key={text} className="flex items-start gap-3 text-sm text-foreground/90">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-accent text-[#07080d]">
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
            <span className="leading-relaxed">{text}</span>
          </li>
        ) : (
          <motion.li
            key={text}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: 'easeOut' }}
            className="flex items-start gap-3 text-sm text-foreground/90"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-accent text-[#07080d]">
              <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
            <span className="leading-relaxed">{text}</span>
          </motion.li>
        )
      )}
    </ul>
  );
}

/**
 * C9: Alternating feature rows.
 * Text rises 40px, checklist items stagger 80ms, opposite visual rises 60px (scale 0.96 -> 1) 150ms later,
 * and the tilted orange card floats 6px over 5s.
 */
export function SplitFeatures() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="section-contain max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-24 sm:space-y-32">
      {/* Row 1: Visual Left, Text Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          className="lg:col-span-6"
          initial={prefersReduced ? false : { opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReduced ? { duration: 0 } : { duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }
          }
        >
          <div className="relative rounded-[24px] border border-border bg-[linear-gradient(180deg,#121117_0%,#09080c_100%)] p-6 sm:p-9 overflow-hidden shadow-card">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-64 w-64 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(240,97,7,0.28), transparent 70%)',
              }}
            />

            <div className="relative space-y-5">
              <div className="rounded-[16px] border border-border-strong bg-[rgba(21,20,26,0.92)] p-4 flex items-center gap-3.5 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.85)]">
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
                    <span>Sample data</span>
                  </div>
                  <div className="h-20" />
                </div>

                {/* Tilted orange card floating 6px over 5s */}
                <div className="float-6px relative -mt-16 mx-auto max-w-[280px]">
                  <div
                    className="rounded-[16px] border border-[#ffb085]/50 bg-gradient-to-br from-[#f06107] via-[#f06107] to-[#c94700] p-4 text-[#07080d] shadow-[0_20px_56px_-8px_rgba(240,97,7,0.75)]"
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
                        <p className="text-[11px] font-medium opacity-85">Check-in Rate (Sample)</p>
                        <p className="text-2xl font-bold tracking-tight tabular-nums">94.2%</p>
                      </div>
                      <QrCode className="w-8 h-8 opacity-90" strokeWidth={1.75} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <Reveal from="up" distance={40} className="lg:col-span-6 space-y-6">
          <div className="space-y-3">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
              Trusted by design
            </p>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground">
              Server-verified from login to door check-in
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Every action is checked against PostgreSQL on the server—capacity, ticket prices, club
              membership, and account suspension—never trusting the browser alone.
            </p>
          </div>

          <div>
            <a href="#tickets">
              <Button variant="secondary" arrow>
                See ticket tiers
              </Button>
            </a>
          </div>

          <StaggeredChecklist items={CHECKIN_CHECKS} />
        </Reveal>
      </div>

      {/* Row 2: Text Left, Visual Right (Alternating side) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <Reveal from="up" distance={40} className="lg:col-span-6 lg:order-1 order-2 space-y-6">
          <div className="space-y-3">
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
              Idempotent Payments &amp; Ledger
            </p>
            <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground">
              Double-entry accounting built for club treasurers
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Razorpay test payments verify server-side signatures before issuing a ticket, and every
              rupee moves as balanced DEBIT and CREDIT rows that cannot be overwritten.
            </p>
          </div>

          <StaggeredChecklist items={LEDGER_CHECKS} />
        </Reveal>

        <motion.div
          className="lg:col-span-6 lg:order-2 order-1"
          initial={prefersReduced ? false : { opacity: 0, y: 60, scale: 0.96 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReduced ? { duration: 0 } : { duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }
          }
        >
          <div className="relative rounded-[24px] border border-border bg-[linear-gradient(180deg,#121117_0%,#09080c_100%)] p-6 sm:p-9 overflow-hidden shadow-card space-y-4">
            <div className="flex items-center justify-between">
              <div className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.06em] text-muted">
                <CreditCard className="w-4 h-4 text-accent" strokeWidth={1.75} />
                <span>Append-Only Ledger</span>
              </div>
              <Badge variant="accent">Sample data</Badge>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center justify-between rounded-[14px] border border-border bg-surface-raised px-4 py-3 text-sm">
                <div>
                  <p className="font-medium text-foreground">DEBIT · Buyer Checkout</p>
                  <p className="text-xs text-muted">Idempotent Razorpay Payment ID</p>
                </div>
                <span className="font-semibold text-accent-soft tabular-nums">19,900 paise</span>
              </div>
              <div className="flex items-center justify-between rounded-[14px] border border-border bg-surface-raised px-4 py-3 text-sm">
                <div>
                  <p className="font-medium text-foreground">CREDIT · Club Event Pool</p>
                  <p className="text-xs text-muted">Balanced same-transaction row</p>
                </div>
                <span className="font-semibold text-success tabular-nums">19,900 paise</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
