import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../lib/utils.js';

const FOOTER_COLUMNS = [
  {
    title: 'Platform',
    links: [
      { label: 'Home', to: '/' },
      { label: 'Features', to: '/#features' },
      { label: 'Ticket Tiers', to: '/#tickets' },
      { label: 'UI System', to: '/design' },
    ],
  },
  {
    title: 'Capabilities',
    links: [
      { label: 'Public & Private Clubs', to: '/#features' },
      { label: 'Rotating QR Passes', to: '/#features' },
      { label: 'Live Club Chat', to: '/#features' },
      { label: 'AI Event Assistant', to: '/#features' },
    ],
  },
  {
    title: 'Account',
    links: [
      { label: 'Sign in', to: '/login' },
      { label: 'Create account', to: '/register' },
      { label: 'Dashboard', to: '/dashboard' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Campus Demo Desk', to: '/#contact' },
      { label: 'Host Onboarding', to: '/register' },
      { label: 'Support & Safety', to: '/#contact' },
    ],
  },
];

/**
 * C13: Curtain-reveal footer (fixed bottom-0 z-0 when `curtain` is true).
 * Includes a large Samaagum headline and 4 link columns.
 */
export const Footer = React.forwardRef(function Footer({ curtain = false, className }, ref) {
  return (
    <footer
      ref={ref}
      id="contact"
      className={cn(
        'border-t border-border bg-[#07080d]',
        curtain && 'fixed bottom-0 left-0 right-0 z-0',
        className
      )}
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-12 space-y-8">
        {/* Large headline + wordmark row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-8">
          <div className="space-y-2 max-w-2xl">
            <Link
              to="/"
              className="inline-flex items-baseline gap-1 text-lg font-semibold tracking-tight text-foreground"
            >
              <span>Samaagum</span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            </Link>
            <h2 className="text-[clamp(1.6rem,3.4vw,2.5rem)] font-medium tracking-[-0.025em] leading-[1.1] text-foreground">
              Transform your clubs and campus events.
            </h2>
          </div>

          <p className="text-[13px] sm:text-sm text-[#a0a2ad] max-w-xs leading-relaxed">
            One unified workspace for club memberships, Razorpay tickets, 30s QR passes, live chat,
            and timed reminders.
          </p>
        </div>

        {/* 4 link columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] text-foreground">
                {col.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.to}
                      className="link-underline inline-block py-0.5 text-muted hover:text-foreground transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-5 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[13px] text-[#a0a2ad]">
          <p>Samaagum &middot; Unified Clubs, Events &amp; Ticketing</p>
          <p>Built with httpOnly cookie auth, double-entry ledger, and 30s rotating QR passes.</p>
        </div>
      </div>
    </footer>
  );
});
