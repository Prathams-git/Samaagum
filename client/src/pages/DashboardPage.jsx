import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  BookOpen,
  Calendar,
  Flag,
  Mail,
  QrCode,
  ScanLine,
  Shield,
  Ticket,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import { Badge } from '../components/ui/badge.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card.jsx';
import { EmptyState } from '../components/ui/empty-state.jsx';

const BAR_PREVIEW_HEIGHTS = ['28%', '52%', '42%', '74%', '58%', '86%'];

/**
 * C5: Decorative empty-state bar chart preview (no numbers displayed).
 * Bars grow scaleY(0.05 -> 1) from bottom, staggered 50ms over 700ms.
 */
function EmptyBarPreview() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-4 flex h-16 w-full max-w-[220px] items-end justify-between gap-2 rounded-[12px] border border-border bg-[#0b0a0e] px-3 py-2.5"
    >
      {BAR_PREVIEW_HEIGHTS.map((height, idx) => (
        <div key={idx} className="flex-1 h-full flex items-end justify-center">
          {prefersReduced ? (
            <div
              className="w-full rounded-t-[4px] bg-gradient-to-t from-accent/35 to-accent/75"
              style={{ height }}
            />
          ) : (
            <motion.div
              initial={{ scaleY: 0.05 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="w-full rounded-t-[4px] bg-gradient-to-t from-accent/35 to-accent/75"
              style={{ height, transformOrigin: 'bottom' }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/**
 * C5: Decorative empty-state sparkline preview (no numbers displayed).
 * Path draws itself via stroke-dashoffset over 800ms.
 */
function EmptySparklinePreview() {
  const prefersReduced = useReducedMotion();
  const gradId = useId();

  return (
    <div
      aria-hidden="true"
      className="mx-auto mt-4 flex h-16 w-full max-w-[220px] items-center justify-center rounded-[12px] border border-border bg-[#0b0a0e] px-4"
    >
      <svg width="168" height="36" viewBox="0 0 168 36" fill="none">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f06107" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#f06107" stopOpacity="0" />
          </linearGradient>
        </defs>
        {prefersReduced ? (
          <>
            <path
              d="M4,30 L34,24 L64,26 L94,16 L128,12 L164,5 L164,36 L4,36 Z"
              fill={`url(#${gradId})`}
            />
            <path
              d="M4,30 L34,24 L64,26 L94,16 L128,12 L164,5"
              stroke="#f06107"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <motion.path
              d="M4,30 L34,24 L64,26 L94,16 L128,12 L164,5 L164,36 L4,36 Z"
              fill={`url(#${gradId})`}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            />
            <motion.path
              d="M4,30 L34,24 L64,26 L94,16 L128,12 L164,5"
              pathLength={1}
              strokeDasharray="1"
              stroke="#f06107"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ strokeDashoffset: 1 }}
              whileInView={{ strokeDashoffset: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            />
          </>
        )}
      </svg>
    </div>
  );
}

const ROLE_CARDS = {
  ADMIN: [
    {
      title: 'Users',
      description: 'Review registered accounts, roles, and instant suspension status once user management is connected.',
      icon: Users,
      preview: 'sparkline',
    },
    {
      title: 'Clubs',
      description: 'Inspect public and private clubs across campus and suspend or restore clubs in real time.',
      icon: Shield,
      preview: null,
    },
    {
      title: 'Reports',
      description: 'Moderation queue and flagged activity reports will appear here with zero placeholder counts.',
      icon: Flag,
      preview: null,
    },
    {
      title: 'Ledger',
      description: 'Platform-wide double-entry DEBIT and CREDIT ledger audit trail once Razorpay checkout is active.',
      icon: BookOpen,
      preview: 'bar',
    },
  ],
  HOST: [
    {
      title: 'My Clubs',
      description: 'Create and manage your clubs, approval queues, and member rosters from one workspace.',
      icon: Users,
      preview: null,
    },
    {
      title: 'Events & Tickets',
      description: 'Draft events (with the AI assistant), configure Free / Early-Bird / VIP tiers, and track real ticket sales.',
      icon: Calendar,
      preview: 'bar',
    },
    {
      title: 'Check-Ins',
      description: 'Scan 30-second rotating HMAC QR passes with your camera and view verified door check-ins.',
      icon: ScanLine,
      preview: 'sparkline',
    },
    {
      title: 'Revenue',
      description: 'View your club’s append-only ledger balance and reversing refund entries in integer paise.',
      icon: Wallet,
      preview: null,
    },
  ],
  MEMBER: [
    {
      title: 'My Tickets & QR Pass',
      description: 'Your booked event passes and live 30-second rotating QR codes will show up here.',
      icon: QrCode,
      preview: 'sparkline',
    },
    {
      title: 'My Clubs',
      description: 'Clubs you have joined—with instant access to member-only chat rooms—will appear here.',
      icon: Users,
      preview: null,
    },
    {
      title: 'Upcoming Events',
      description: 'Events from your clubs and upcoming bookings with automatic 60, 30, and 10m reminders.',
      icon: Ticket,
      preview: 'bar',
    },
  ],
};

const ROLE_SUBTITLE = {
  ADMIN: 'Platform administration workspace: users, clubs, reports, and double-entry ledger.',
  HOST: 'Organizer workspace: my clubs, events, tickets, check-ins, and revenue.',
  MEMBER: 'Attendee workspace: my tickets and QR pass, my clubs, and upcoming events.',
};

export function DashboardPage() {
  const { user } = useAuth();
  const roleKey = user?.role && ROLE_CARDS[user.role] ? user.role : 'MEMBER';
  const cards = ROLE_CARDS[roleKey];
  const roleBadgeVariant = roleKey.toLowerCase();

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
      {/* Welcome header + role badge */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1.5">
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
            Workspace
          </p>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-foreground">
            Welcome, {user.name}
          </h1>
          <p className="text-sm text-muted">{ROLE_SUBTITLE[roleKey]}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant={roleBadgeVariant}>{user.role}</Badge>
          <Badge variant={user.status === 'SUSPENDED' ? 'danger' : 'success'}>
            {user.status}
          </Badge>
        </div>
      </div>

      {/* Verified account details (real data from GET /api/auth/me) */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Account Details</CardTitle>
          <CardDescription>
            Loaded fresh from PostgreSQL via GET /api/auth/me on this request.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
          <div className="rounded-[14px] border border-border bg-surface-raised/60 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-muted text-xs font-medium uppercase tracking-[0.06em]">
              <Mail className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
              <span>Email</span>
            </div>
            <p className="font-medium text-foreground break-all">{user.email}</p>
          </div>

          <div className="rounded-[14px] border border-border bg-surface-raised/60 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-muted text-xs font-medium uppercase tracking-[0.06em]">
              <Shield className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
              <span>Role</span>
            </div>
            <p className="font-medium text-foreground">{user.role}</p>
          </div>

          <div className="rounded-[14px] border border-border bg-surface-raised/60 p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-muted text-xs font-medium uppercase tracking-[0.06em]">
              <UserCheck className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
              <span>Account Status</span>
            </div>
            <p className="font-medium text-foreground">{user.status}</p>
          </div>
        </CardContent>
      </Card>

      {/* Role-aware EmptyState cards (zero fake numbers; C5 empty-state chart/sparkline previews) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-medium tracking-tight text-foreground">
            {roleKey === 'ADMIN'
              ? 'Admin Overview'
              : roleKey === 'HOST'
                ? 'Host Workspace'
                : 'Member Workspace'}
          </h2>
          <Badge variant="outline">Waiting for live API data</Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {cards.map((item) => (
            <EmptyState
              key={item.title}
              icon={item.icon}
              title={item.title}
              description={item.description}
              action={
                item.preview === 'bar' ? (
                  <EmptyBarPreview />
                ) : item.preview === 'sparkline' ? (
                  <EmptySparklinePreview />
                ) : null
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}
