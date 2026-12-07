import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Reveal, SectionHeading } from '../motion/Reveal.jsx';
import { Badge } from '../ui/badge.jsx';
import { Button } from '../ui/button.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card.jsx';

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

/**
 * C10: Ticket-type cards (Free / Early-bird / VIP).
 * Heading lights up, 3 cards rise 50px staggered 120ms, middle card glows orange,
 * checklist items fade in, and buttons lift 2px on hover.
 */
export function TicketTiers() {
  const { user } = useAuth();
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="tickets"
      className="section-contain max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12"
    >
      <SectionHeading
        eyebrow="Flexible Ticketing"
        title="Three ticket tiers for every campus event"
        subtitle="Mix free RSVPs, early-bird waves, and VIP passes on any event with automatic inventory and ledger tracking."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch pt-2">
        {TICKET_TIERS.map((tier, idx) => (
          <Reveal
            key={tier.name}
            from="up"
            distance={50}
            delay={idx * 0.12}
            className={tier.highlighted ? 'h-full md:-translate-y-2' : 'h-full'}
          >
            <Card highlighted={tier.highlighted} className="h-full flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle>{tier.name}</CardTitle>
                  {tier.badge && <Badge variant="accent" className="text-[13px]">{tier.badge}</Badge>}
                </div>
                <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
                  {tier.priceLabel}
                </p>
                <CardDescription>{tier.subtitle}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-5 flex-1">
                <Link to={user ? '/dashboard' : '/register'} className="block">
                  <Button
                    variant={tier.highlighted ? 'primary' : 'secondary'}
                    className="w-full hover:-translate-y-[2px]"
                    arrow={tier.highlighted}
                  >
                    {user ? 'Configure in Dashboard' : 'Get started'}
                  </Button>
                </Link>

                <ul className="space-y-3 pt-4 border-t border-border">
                  {tier.features.map((feat, fIdx) =>
                    prefersReduced ? (
                      <li key={feat} className="flex items-start gap-3 text-sm text-foreground/90">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-accent text-[#07080d]">
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </span>
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ) : (
                      <motion.li
                        key={feat}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.4, delay: 0.15 + fIdx * 0.06 }}
                        className="flex items-start gap-3 text-sm text-foreground/90"
                      >
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-[6px] bg-accent text-[#07080d]">
                          <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                        </span>
                        <span className="leading-relaxed">{feat}</span>
                      </motion.li>
                    )
                  )}
                </ul>
              </CardContent>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
