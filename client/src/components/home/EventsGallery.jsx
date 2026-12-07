import React, { useId } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext.jsx';
import { Reveal, SectionHeading } from '../motion/Reveal.jsx';
import { Badge } from '../ui/badge.jsx';
import { Button } from '../ui/button.jsx';
import { Card } from '../ui/card.jsx';

const GALLERY_EVENTS = [
  {
    tag: 'Hackathon · Demo Day',
    title: 'Campus Build & Ship Weekend',
    description:
      'Team registration, free builder passes, and live room updates across a 24-hour sprint.',
    // Optional image URL (e.g. '/images/hackathon.jpg'); falls back to designed SVG/CSS visual
    image: null,
    variant: 'steel',
  },
  {
    tag: 'Culture · Live Music',
    title: 'Acoustic Sunset Sessions',
    description:
      'Early-bird and VIP passes with instant Razorpay checkout and fast phone-camera check-in.',
    // Optional image URL (e.g. '/images/acoustic.jpg'); falls back to designed SVG/CSS visual
    image: null,
    variant: 'warm',
  },
  {
    tag: 'Workshop · Design',
    title: 'Product & Systems Critique',
    description:
      'Private guild workshops with host-approved membership, shared chat, and timed reminders.',
    // Optional image URL (e.g. '/images/workshop.jpg'); falls back to designed SVG/CSS visual
    image: null,
    variant: 'teal',
  },
];

function GalleryFallbackVisual({ variant }) {
  const idPrefix = useId();
  const noiseId = `${idPrefix}-noise`;
  const gradA = `${idPrefix}-grad-a`;
  const gradB = `${idPrefix}-grad-b`;

  if (variant === 'steel') {
    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 20% 25%, rgba(125, 179, 232, 0.34), transparent 55%), radial-gradient(circle at 82% 72%, rgba(186, 214, 247, 0.2), transparent 52%), linear-gradient(135deg, #0d1624 0%, #15253d 55%, #0c121c 100%)',
        }}
      >
        <svg
          viewBox="0 0 400 320"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradA} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#b8d7f5" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#4f8bc9" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id={gradB} x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9cc7f0" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#264166" stopOpacity="0.04" />
            </linearGradient>
            <filter id={noiseId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            </filter>
          </defs>
          <path
            d="M-30,220 C80,145 190,260 430,115 L430,205 C205,315 85,220 -30,285 Z"
            fill={`url(#${gradA})`}
          />
          <path
            d="M-20,120 C110,60 230,170 420,55 L420,110 C225,215 110,115 -20,175 Z"
            fill={`url(#${gradB})`}
          />
          <rect
            x="236"
            y="84"
            width="108"
            height="68"
            rx="22"
            fill="rgba(184, 215, 245, 0.12)"
            stroke="rgba(184, 215, 245, 0.28)"
            strokeWidth="1.2"
          />
          <circle
            cx="104"
            cy="192"
            r="38"
            fill="rgba(125, 179, 232, 0.14)"
            stroke="rgba(184, 215, 245, 0.24)"
            strokeWidth="1.2"
          />
          <rect width="400" height="320" filter={`url(#${noiseId})`} opacity="0.045" />
        </svg>
      </div>
    );
  }

  if (variant === 'warm') {
    return (
      <div
        className="relative h-full w-full overflow-hidden"
        style={{
          background:
            'radial-gradient(circle at 78% 22%, rgba(241, 144, 91, 0.38), transparent 55%), radial-gradient(circle at 24% 75%, rgba(255, 205, 168, 0.2), transparent 52%), linear-gradient(135deg, #1b110d 0%, #2d1810 52%, #130f14 100%)',
        }}
      >
        <svg
          viewBox="0 0 400 320"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradA} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f06107" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#ffd2b3" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id={gradB} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffb88c" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#f06107" stopOpacity="0.04" />
            </linearGradient>
            <filter id={noiseId}>
              <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
            </filter>
          </defs>
          <path
            d="M-30,245 C95,135 235,245 430,130 L430,195 C230,295 95,195 -30,295 Z"
            fill={`url(#${gradA})`}
          />
          <path
            d="M-20,155 C120,75 245,165 420,80 L420,122 C245,205 115,120 -20,195 Z"
            fill={`url(#${gradB})`}
          />
          <circle
            cx="296"
            cy="126"
            r="52"
            fill="rgba(255, 210, 179, 0.12)"
            stroke="rgba(255, 210, 179, 0.28)"
            strokeWidth="1.2"
          />
          <circle
            cx="296"
            cy="126"
            r="28"
            fill="rgba(241, 144, 91, 0.18)"
          />
          <rect width="400" height="320" filter={`url(#${noiseId})`} opacity="0.045" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 30% 24%, rgba(79, 195, 185, 0.34), transparent 55%), radial-gradient(circle at 78% 76%, rgba(167, 235, 227, 0.18), transparent 52%), linear-gradient(135deg, #0b181a 0%, #112a2e 55%, #0c1417 100%)',
      }}
    >
      <svg
        viewBox="0 0 400 320"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradA} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a7ebe3" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#2d8c84" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={gradB} x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#6fd6cd" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#143338" stopOpacity="0.04" />
          </linearGradient>
          <filter id={noiseId}>
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          </filter>
        </defs>
        <path
          d="M-30,195 C95,105 215,235 430,145 L430,215 C220,295 100,175 -30,255 Z"
          fill={`url(#${gradA})`}
        />
        <rect
          x="64"
          y="96"
          width="136"
          height="82"
          rx="26"
          fill={`url(#${gradB})`}
          stroke="rgba(167, 235, 227, 0.28)"
          strokeWidth="1.2"
        />
        <rect
          x="218"
          y="132"
          width="116"
          height="66"
          rx="20"
          fill="rgba(79, 195, 185, 0.14)"
          stroke="rgba(167, 235, 227, 0.22)"
          strokeWidth="1.2"
        />
        <rect width="400" height="320" filter={`url(#${noiseId})`} opacity="0.045" />
      </svg>
    </div>
  );
}

/**
 * C11: Events gallery.
 * Cards fade up staggered; hover slides caption up 220ms, scales visual to 1.04, rotates corner arrow 45deg.
 * Caption remains visible on touch devices.
 */
export function EventsGallery() {
  const { user } = useAuth();

  return (
    <section className="section-contain max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24 space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Event Formats"
          title="Ready for every kind of gathering"
          align="left"
        />
        <Link to={user ? '/dashboard' : '/register'} className="shrink-0">
          <Button variant="secondary" arrow>
            {user ? 'Go to Dashboard' : 'Launch a club'}
          </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {GALLERY_EVENTS.map((ev, idx) => (
          <Reveal key={ev.title} from="up" distance={40} delay={idx * 0.12} className="h-full">
            <Card tabIndex={0} className="group relative h-80 overflow-hidden cursor-pointer">
              {/* Event photo if provided, otherwise designed CSS/SVG gradient mesh visual; scales to 1.04 on hover */}
              <div className="absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.04]">
                {ev.image ? (
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <GalleryFallbackVisual variant={ev.variant} />
                )}
              </div>

              {/* Top bar: tag + rotating corner arrow */}
              <div className="relative z-10 flex items-center justify-between p-5">
                <Badge
                  variant="outline"
                  className="bg-[rgba(7,8,13,0.75)] backdrop-blur-md text-[13px]"
                >
                  {ev.tag}
                </Badge>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-[rgba(7,8,13,0.78)] text-foreground transition-transform duration-200 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </div>

              {/* Bottom caption panel: slides up translateY(100% -> 0) in 220ms on hover; always visible on touch */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 bg-[linear-gradient(180deg,rgba(11,10,14,0.12)_0%,rgba(11,10,14,0.92)_24%,rgba(11,10,14,0.98)_100%)] border-t border-border transition-transform duration-[220ms] ease-out translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0">
                <h3 className="text-lg font-medium tracking-tight text-foreground">{ev.title}</h3>
                <p className="mt-1.5 text-sm text-[#a0a2ad] leading-relaxed">{ev.description}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
