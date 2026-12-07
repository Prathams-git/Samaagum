import React from 'react';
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
    gradient:
      'bg-[radial-gradient(circle_at_25%_20%,rgba(240,97,7,0.45),transparent_55%),linear-gradient(135deg,#181210_0%,#0f0e11_60%,#1a1520_100%)]',
  },
  {
    tag: 'Culture · Live Music',
    title: 'Acoustic Sunset Sessions',
    description:
      'Early-bird and VIP passes with instant Razorpay checkout and fast phone-camera check-in.',
    gradient:
      'bg-[radial-gradient(circle_at_75%_25%,rgba(241,144,91,0.4),transparent_55%),linear-gradient(135deg,#131118_0%,#19100c_55%,#0b0b10_100%)]',
  },
  {
    tag: 'Workshop · Design',
    title: 'Product & Systems Critique',
    description:
      'Private guild workshops with host-approved membership, shared chat, and timed reminders.',
    gradient:
      'bg-[radial-gradient(circle_at_50%_15%,rgba(240,97,7,0.35),transparent_60%),linear-gradient(135deg,#0f0e13_0%,#171316_55%,#0c0c10_100%)]',
  },
];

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
              {/* Gradient visual that scales to 1.04 on hover */}
              <div
                className={`absolute inset-0 transition-transform duration-300 ease-out group-hover:scale-[1.04] ${ev.gradient}`}
              />

              {/* Top bar: tag + rotating corner arrow */}
              <div className="relative z-10 flex items-center justify-between p-5">
                <Badge variant="outline" className="bg-[rgba(7,8,13,0.72)] backdrop-blur-md">
                  {ev.tag}
                </Badge>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border-strong bg-[rgba(7,8,13,0.75)] text-foreground transition-transform duration-200 ease-out group-hover:rotate-45">
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
                </span>
              </div>

              {/* Bottom caption panel: slides up translateY(100% -> 0) in 220ms on hover; always visible on touch */}
              <div className="absolute inset-x-0 bottom-0 z-10 p-5 bg-[linear-gradient(180deg,rgba(11,10,14,0.05)_0%,rgba(11,10,14,0.92)_24%,rgba(11,10,14,0.98)_100%)] border-t border-border transition-transform duration-[220ms] ease-out translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 [@media(hover:none)]:translate-y-0">
                <h3 className="text-lg font-medium tracking-tight text-foreground">{ev.title}</h3>
                <p className="mt-1.5 text-sm text-muted leading-relaxed">{ev.description}</p>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
