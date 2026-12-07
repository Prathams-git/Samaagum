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
        'h-full p-5 flex flex-col justify-between gap-4 transition-[transform,border-color,opacity] duration-200',
        tile.enabled
          ? 'cursor-pointer hover:-translate-y-[1px] hover:border-border-strong'
          : 'opacity-60 cursor-not-allowed hover:border-border'
      )}
      aria-disabled={!tile.enabled ? 'true' : undefined}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[12px] border border-border-strong bg-surface-raised text-accent">
          <Icon className="w-5 h-5" strokeWidth={1.75} />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-1.5">
          {isHostOnly && <Badge variant="host">Hosts</Badge>}
          {!tile.enabled && <Badge variant="neutral">Soon</Badge>}
        </div>
      </div>

      <div className="flex items-end justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="text-base font-medium tracking-tight text-foreground">{tile.title}</h3>
          <p className="text-xs text-muted leading-relaxed line-clamp-2">{tile.description}</p>
        </div>
        <ArrowRight
          className={cn(
            'w-4 h-4 shrink-0 transition-transform duration-200',
            tile.enabled ? 'text-accent-soft group-hover:translate-x-0.5' : 'text-muted/60'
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
 * D: Framed Quick Actions panel replacing the old fake-metrics dashboard mockup.
 * - C4: scroll-linked 3D tilt (rotateX 20deg -> 0deg, scale 0.92 -> 1, opacity 0.6 -> 1)
 * - Overlaps the lower part of the visible HeroSun disc and has a 1px orange-to-transparent top border.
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
        className="relative rounded-[22px] border border-border-strong bg-[linear-gradient(180deg,#131218_0%,#09080c_100%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_32px_90px_-24px_rgba(0,0,0,0.98)] overflow-hidden"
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

        {/* Welcome header row (no duplicate Samaagum wordmark) */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-border bg-[#0b0a0e]">
          <div className="flex items-center gap-3 text-left">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] border border-accent/35 bg-accent/15 text-accent">
              <Ticket className="w-4 h-4" strokeWidth={1.75} />
            </span>
            <div>
              <h2 className="text-base sm:text-lg font-medium tracking-tight text-foreground">
                {user ? `Welcome, ${user.name}` : 'Welcome'}
              </h2>
              <p className="text-xs text-muted">Quick Actions &middot; Choose a workspace flow</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <Badge variant={user.role.toLowerCase()}>{user.role}</Badge>
            ) : (
              <Badge variant="outline">Quick Actions</Badge>
            )}
          </div>
        </div>

        {/* Panel body: 6 Quick Action tiles + 2 compact EmptyState lists */}
        <div className="p-5 sm:p-7 space-y-6 text-left">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {QUICK_ACTION_TILES.map((tile) => (
              <QuickActionTile key={tile.id} tile={tile} user={user} />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-1">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between gap-2">
                  <CardTitle className="text-base">Upcoming events</CardTitle>
                  <Calendar className="w-4 h-4 text-accent" strokeWidth={1.75} />
                </div>
                <CardDescription className="text-xs">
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
                  <CardTitle className="text-base">Popular clubs</CardTitle>
                  <Users className="w-4 h-4 text-accent" strokeWidth={1.75} />
                </div>
                <CardDescription className="text-xs">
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
    </div>
  );
}
