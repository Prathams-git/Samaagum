import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Bell,
  Calendar,
  MessageSquare,
  Plus,
  QrCode,
  Settings,
  Ticket,
  User,
  Users,
} from 'lucide-react';
import { Badge } from '../ui/badge.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card.jsx';
import { StatCard } from '../ui/stat-card.jsx';

const MOCK_TABS = [
  { label: 'Events', icon: Calendar, active: true },
  { label: 'Clubs', icon: Users },
  { label: 'Tickets', icon: Ticket },
  { label: 'Chat', icon: MessageSquare },
  { label: 'Settings', icon: Settings },
];

const MOCK_EVENTS = [
  {
    title: 'Robotics & AI Build Night',
    subtitle: 'Robotics Society · 120 seats',
    action: 'Open event',
    icon: Users,
  },
  {
    title: 'Indie Acoustic Sunset',
    subtitle: 'Music Collective · Early-Bird',
    action: 'View passes',
    icon: Ticket,
  },
];

const MONTHLY_BARS = [
  { month: 'Aug', height: '32%' },
  { month: 'Sep', height: '58%' },
  { month: 'Oct', height: '48%' },
  { month: 'Nov', height: '82%', peak: true },
  { month: 'Dec', height: '66%' },
  { month: 'Jan', height: '92%', peak: true },
];

/**
 * Framed product preview built from real StatCard and Card components.
 * - C4: scroll-linked 3D tilt (rotateX 20deg -> 0deg, scale 0.92 -> 1, opacity 0.6 -> 1)
 * - C5: bar chart grows scaleY(0.05 -> 1) staggered 50ms over 700ms; StatCard sparklines draw themselves
 */
export function HeroMockup({ scrollLinked = true, compact = false }) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 95%', 'center 52%'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const opacity = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const useTilt = scrollLinked && !prefersReduced;

  return (
    <div
      ref={containerRef}
      className="relative z-10 w-full"
      style={useTilt ? { perspective: 1200 } : undefined}
    >
      <motion.div
        style={
          useTilt
            ? { rotateX, scale, opacity, transformStyle: 'preserve-3d' }
            : undefined
        }
        className="relative rounded-[22px] border border-border-strong bg-[linear-gradient(180deg,rgba(19,18,24,0.94)_0%,rgba(9,8,12,0.97)_100%)] backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_-24px_rgba(0,0,0,0.98)] overflow-hidden"
      >
        {/* Requirement A: 1px top border with orange-to-transparent gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[1px] z-20"
          style={{
            background:
              'linear-gradient(90deg, rgba(240,97,7,0.12) 0%, #f06107 35%, #f1905b 55%, transparent 94%)',
          }}
        />

        {/* Top app bar inside frame */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-border bg-[rgba(11,10,14,0.9)]">
          <div className="inline-flex items-baseline gap-1 text-sm font-semibold tracking-tight text-foreground">
            <span>Samaagum</span>
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          </div>

          <div className="hidden md:flex items-center gap-1.5">
            {MOCK_TABS.map(({ label, icon: Icon, active }) => (
              <span
                key={label}
                className={
                  active
                    ? 'inline-flex items-center gap-1.5 rounded-full bg-surface-raised border border-border-strong px-3 py-1 text-xs font-medium text-foreground'
                    : 'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-muted'
                }
              >
                <Icon className={active ? 'w-3.5 h-3.5 text-accent' : 'w-3.5 h-3.5'} strokeWidth={1.75} />
                <span>{label}</span>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <Badge variant="accent">Sample data</Badge>
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface-raised text-muted"
            >
              <Bell className="w-3.5 h-3.5" strokeWidth={1.75} />
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline-flex h-7 w-7 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent-soft"
            >
              <User className="w-3.5 h-3.5" strokeWidth={1.75} />
            </span>
          </div>
        </div>

        {/* Mockup body */}
        <div className="p-4 sm:p-6 space-y-5 text-left">
          {!compact && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg sm:text-xl font-medium tracking-tight text-foreground">
                Dashboard
              </h2>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border-strong bg-surface-raised px-3 py-1 text-xs font-medium text-foreground">
                <Plus className="w-3.5 h-3.5 text-accent" strokeWidth={1.75} />
                <span>Sample preview</span>
              </span>
            </div>
          )}

          {/* 4 StatCards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <StatCard
              label="Active Clubs"
              value="14"
              delta="+16.7%"
              icon={Users}
              sparkline={[6, 8, 8, 10, 11, 13, 14]}
            />
            <StatCard
              label="Upcoming Events"
              value="9"
              delta="+12.5%"
              icon={Calendar}
              sparkline={[3, 4, 5, 5, 7, 8, 9]}
            />
            <StatCard
              label="Passes Issued"
              value="486"
              delta="+24.0%"
              icon={Ticket}
              sparkline={[180, 220, 260, 310, 370, 420, 486]}
            />
            <StatCard
              label="Check-in Rate"
              value="94.2%"
              delta="+3.1%"
              icon={QrCode}
              sparkline={[84, 86, 89, 90, 91, 93, 94.2]}
              className="border-accent/35"
            />
          </div>

          {!compact && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
              <Card className="lg:col-span-6">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">Manage clubs &amp; events (Sample)</CardTitle>
                  <CardDescription className="text-xs">
                    Sample club listings and ticket tiers from a host workspace.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-2.5">
                  {MOCK_EVENTS.map((ev) => {
                    const Icon = ev.icon;
                    return (
                      <div
                        key={ev.title}
                        className="flex items-center justify-between gap-3 rounded-[14px] border border-border bg-surface-raised/90 px-3.5 py-2.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-8 w-8 rounded-[10px] border border-border bg-surface flex items-center justify-center text-accent shrink-0">
                            <Icon className="w-4 h-4" strokeWidth={1.75} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">{ev.title}</p>
                            <p className="text-xs text-muted truncate">{ev.subtitle}</p>
                          </div>
                        </div>
                        <span className="shrink-0 rounded-full border border-border-strong bg-surface px-2.5 py-1 text-[11px] font-medium text-foreground">
                          {ev.action}
                        </span>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              <Card className="lg:col-span-6">
                <CardHeader className="pb-3 flex-row items-center justify-between space-y-0">
                  <CardTitle className="text-base">Monthly Passes (Sample)</CardTitle>
                  <span className="text-xs text-muted">Sample trend</span>
                </CardHeader>
                <CardContent>
                  <div className="relative h-36 flex items-end justify-between gap-2.5 pt-4 px-3 rounded-[14px] border border-border bg-[#0b0a0e] overflow-hidden">
                    {/* Subtle horizontal chart gridlines */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-3 inset-y-4 flex flex-col justify-between"
                    >
                      <div className="border-b border-white/[0.04]" />
                      <div className="border-b border-white/[0.04]" />
                      <div className="border-b border-white/[0.04]" />
                    </div>

                    {MONTHLY_BARS.map((bar, idx) => (
                      <div
                        key={bar.month}
                        className="relative z-10 flex-1 flex flex-col items-center gap-2 h-full justify-end pb-2"
                      >
                        <div className="w-full flex-1 flex items-end justify-center">
                          {prefersReduced ? (
                            <div
                              className={
                                bar.peak
                                  ? 'w-full max-w-[26px] rounded-t-[6px] bg-gradient-to-t from-accent to-accent-soft shadow-[0_0_20px_rgba(240,97,7,0.55)]'
                                  : 'w-full max-w-[26px] rounded-t-[6px] bg-gradient-to-t from-accent/40 to-accent/70'
                              }
                              style={{ height: bar.height }}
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
                              className={
                                bar.peak
                                  ? 'w-full max-w-[26px] rounded-t-[6px] bg-gradient-to-t from-accent to-accent-soft shadow-[0_0_20px_rgba(240,97,7,0.55)]'
                                  : 'w-full max-w-[26px] rounded-t-[6px] bg-gradient-to-t from-accent/40 to-accent/70'
                              }
                              style={{ height: bar.height, transformOrigin: 'bottom' }}
                            />
                          )}
                        </div>
                        <span className="text-[11px] text-muted">{bar.month}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
