import React from 'react';
import { Link } from 'react-router-dom';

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

export function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-background">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-14 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              to="/"
              className="inline-flex items-baseline gap-1 text-xl font-semibold tracking-tight text-foreground"
            >
              <span>Samaagum</span>
              <span className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            </Link>
            <p className="text-sm text-muted leading-relaxed max-w-xs">
              One dark-first workspace for college clubs, ticketed events, rotating QR check-ins,
              live chat, and automatic attendee reminders.
            </p>
          </div>

          {/* 4 link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="space-y-3">
                <h3 className="text-[13px] font-medium uppercase tracking-[0.06em] text-foreground">
                  {col.title}
                </h3>
                <ul className="space-y-2.5 text-sm">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-muted hover:text-foreground transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-muted">
          <p>Samaagum &middot; Unified Clubs, Events &amp; Ticketing</p>
          <p>Built with httpOnly cookie auth, double-entry ledger, and 30s rotating QR passes.</p>
        </div>
      </div>
    </footer>
  );
}
