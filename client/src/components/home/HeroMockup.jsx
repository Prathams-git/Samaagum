import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Compass,
  FolderPlus,
  QrCode,
  ScanLine,
  Sparkles,
  Ticket,
  Users,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { cn } from '../../lib/utils.js';
import { Badge } from '../ui/badge.jsx';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card.jsx';
import { EmptyState } from '../ui/empty-state.jsx';

/**
 * Config array driving the 6 Quick Actions tiles.
 * Set `enabled: true` when a page route is wired up in App.jsx
 * (guard host-only routes with <ProtectedRoute allowedRoles={['HOST', 'ADMIN']}>).
 */
export const QUICK_ACTION_TILES = [
  {
    id: 'create-club',
    title: 'Create a club',
    description: 'Launch a public society or private approval-gated campus club.',
    icon: FolderPlus,
    path: '/clubs/new',
    requiredRole: 'HOST',
    enabled: false,
  },
  {
    id: 'create-event',
    title: 'Create an event',
    description: 'Draft schedule, capacity, and ticket waves in one line with the AI assistant.',
    icon: Sparkles,
    path: '/events/new',
    requiredRole: 'HOST',
    enabled: false,
  },
  {
    id: 'discover-clubs',
    title: 'Discover clubs',
    description: 'Explore active student communities, guilds, and interest groups.',
    icon: Compass,
    path: '/clubs',
    requiredRole: null,
    enabled: false,
  },
  {
    id: 'browse-events',
    title: 'Browse events',
    description: 'Find upcoming hackathons, workshops, and cultural sessions.',
    icon: Calendar,
    path: '/events',
    requiredRole: null,
    enabled: false,
  },
  {
    id: 'my-tickets',
    title: 'My tickets (QR pass)',
    description: 'Open your booked passes and 30-second rotating door QR codes.',
    icon: QrCode,
    path: '/tickets',
    requiredRole: null,
    enabled: false,
  },
  {
    id: 'scan-tickets',
    title: 'Scan tickets',
    description: 'Verify attendee QR passes in real time with your phone camera.',
    icon: ScanLine,
    path: '/scan',
    requiredRole: 'HOST',
    enabled: false,
  },
];

function QuickActionTile({ tile, user }) {
  const Icon = tile.icon;
  const isHostOnly = tile.requiredRole === 'HOST';

  const content = (
    <Card
      className={cn(
        'h-full p-5 flex flex-col justify-between gap-4 transition-[transform,border-color,background-color] duration-200',
        tile.enabled
          ? 'cursor-pointer hover:-translate-y-[1px] hover:border-border-strong'
          : 'cursor-not-allowed bg-[#0d0c11] hover:border-border'
      )}
      aria-disabled={!tile.enabled ? 'true' : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            'flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-border-strong bg-surface-raised',
            tile.enabled ? 'text-accent' : 'text-accent-soft/85'
          )}
        >
          <Icon className="w-[22px] h-[22px]" strokeWidth={1.75} />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {isHostOnly && (
            <Badge
              variant="host"
              className="text-[12px] font-medium px-2.5 py-0.5 border-[#f06107]/45 bg-[#f06107]/20 text-[#ffb085]"
            >
              Hosts
            </Badge>
          )}
          {!tile.enabled && (
            <Badge
              variant="neutral"
              className="text-[12px] font-medium px-2.5 py-0.5 border-white/15 bg-[#1b1a23] text-[#c8cad4]"
            >
              Soon
            </Badge>
          )}
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0 space-y-1.5">
          <h3 className="text-[17px] font-semibold leading-snug tracking-tight text-[#f5f5f7]">
            {tile.title}
          </h3>
          <p className="text-[14px] leading-relaxed text-[#a0a2ad]">{tile.description}</p>
        </div>
        <ArrowRight
          className={cn(
            'w-4 h-4 shrink-0 mb-0.5 transition-transform duration-200',
            tile.enabled ? 'text-accent-soft group-hover:translate-x-0.5' : 'text-[#a0a2ad]/70'
          )}
          strokeWidth={1.75}
        />
      </div>
    </Card>
  );

  if (!tile.enabled) {
    return <div className="h-full select-none">{content}</div>;
  }

  const targetPath = user ? tile.path : `/login?next=${encodeURIComponent(tile.path)}`;

  return (
    <Link to={targetPath} className="group block h-full rounded-[20px]">
      {content}
    </Link>
  );
}

/**
 * D: Solid, opaque Quick Actions panel replacing the old fake-metrics dashboard mockup.
 * - Opaque background gradient (#0f0e11 -> #0b0a0e) and z-20 above HeroSun (z-0) so the sun never shows through.
 * - C4: scroll-linked 3D tilt (rotateX 20deg -> 0deg, scale 0.92 -> 1) on the solid shell,
 *   and opacity 0.6 -> 1 on the inner content wrapper so the panel background remains 100% opaque.
 * - Has a 1px orange-to-transparent top border and overlaps the lower part of the visible HeroSun disc.
 */
export function HeroMockup({ scrollLinked = true }) {
  const { user } = useAuth();
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 95%', 'center 52%'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 1], [0.6, 1]);

  const useTilt = scrollLinked && !prefersReduced;

  return (
    <div
      ref={containerRef}
      className="relative z-20 mx-auto w-full max-w-[1000px]"
      style={useTilt ? { perspective: 1200 } : undefined}
    >
      <motion.div
        style={{
          background: 'linear-gradient(180deg, #0f0e11 0%, #0b0a0e 100%)',
          ...(useTilt ? { rotateX, scale, transformStyle: 'preserve-3d' } : {}),
        }}
        className="relative isolate rounded-[20px] border border-white/[0.1] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_-24px_rgba(0,0,0,0.98)] overflow-hidden"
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

        <motion.div style={useTilt ? { opacity: contentOpacity } : undefined}>
          {/* Welcome header row (no duplicate Samaagum wordmark) */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-border bg-[#0f0e11]">
            <div className="flex items-center gap-3 text-left">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-[12px] border border-accent/35 bg-accent/15 text-accent">
                <Ticket className="w-[22px] h-[22px]" strokeWidth={1.75} />
              </span>
              <div>
                <h2 className="text-[20px] font-semibold tracking-tight text-[#f5f5f7]">
                  {user ? `Welcome, ${user.name}` : 'Welcome'}
                </h2>
                <p className="text-[13px] text-[#a0a2ad]">
                  Quick Actions &middot; Choose a workspace flow
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {user ? (
                <Badge variant={user.role.toLowerCase()} className="text-[13px]">
                  {user.role}
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="text-[13px] border-white/15 text-[#c8cad4] bg-[#15141a]"
                >
                  Quick Actions
                </Badge>
              )}
            </div>
          </div>

          {/* Panel body: 6 Quick Action tiles (3 cols desktop, 2 tablet, 1 phone) + 2 EmptyState lists */}
          <div className="p-5 sm:p-7 space-y-6 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {QUICK_ACTION_TILES.map((tile) => (
                <QuickActionTile key={tile.id} tile={tile} user={user} />
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base text-[#f5f5f7]">Upcoming events</CardTitle>
                    <Calendar className="w-4 h-4 text-accent" strokeWidth={1.75} />
                  </div>
                  <CardDescription className="text-[13px] text-[#a0a2ad]">
                    Published campus events will appear here automatically.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <EmptyState
                    icon={Calendar}
                    title="No events yet. Create the first one."
                    description="Once hosts publish events, upcoming schedules and ticket tiers will list here."
                    className="py-6"
                  />
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between gap-2">
                    <CardTitle className="text-base text-[#f5f5f7]">Popular clubs</CardTitle>
                    <Users className="w-4 h-4 text-accent" strokeWidth={1.75} />
                  </div>
                  <CardDescription className="text-[13px] text-[#a0a2ad]">
                    Public and private campus clubs open for discovery.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <EmptyState
                    icon={Users}
                    title="No clubs yet. Create the first one."
                    description="Active clubs and societies will appear here as soon as hosts launch them."
                    className="py-6"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
