import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Layered CSS-only planet-eclipse sun arc (Requirement A + C1 load rise).
 * Scrolls with the page at normal speed (no scroll-linked parallax transform).
 */
export function HeroSun() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center overflow-visible"
    >
      {/* Layer 1: Static bounded outer halo (no 120px box-shadow; radial-gradient smaller than hero) */}
      <div
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[min(1100px,100%)] h-[360px]"
        style={{
          background:
            'radial-gradient(50% 50% at 50% 56%, rgba(241, 144, 91, 0.16) 0%, rgba(240, 97, 7, 0.26) 30%, rgba(240, 97, 7, 0.08) 56%, transparent 74%)',
        }}
      />

      {/* Single sun wrapper promoted to its own compositor layer */}
      <div
        style={{
          width: 'min(1500px, 140vw)',
          transform: 'translateZ(0)',
          backfaceVisibility: 'hidden',
          willChange: 'transform',
        }}
        className="aspect-square shrink-0"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 120, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.9, delay: 0.6, ease: 'easeOut' }
          }
          className="relative w-full h-full rounded-full"
        >
          {/* Small separate 6s opacity-only pulse layer (no box-shadow) */}
          <div className="pointer-events-none absolute -top-14 left-1/2 -translate-x-1/2 w-[min(560px,90vw)] h-[160px]">
            <div
              className="sun-crest-pulse w-full h-full"
              style={{
                background:
                  'radial-gradient(50% 50% at 50% 50%, rgba(241, 144, 91, 0.28) 0%, rgba(240, 97, 7, 0.1) 46%, transparent 72%)',
              }}
            />
          </div>

          {/* Layer 2: Asymmetric rim light faded at both ends via alpha gradient stops (no mask-image or box-shadow) */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, #fff5ec 0deg, #ffe0c7 10deg, #ffb485 18deg, #f1905b 28deg, #f06107 42deg, rgba(240,97,7,0.45) 52deg, rgba(240,97,7,0.12) 62deg, transparent 72deg, transparent 292deg, rgba(203,213,225,0.1) 302deg, rgba(203,213,225,0.35) 316deg, rgba(226,232,240,0.78) 334deg, #f1f5f9 348deg, #fff5ec 360deg)',
            }}
          />

          {/* Layer 3: Dark body circle shifted down 14px so Layer 2 shows only as a tapering crescent */}
          <div
            className="absolute inset-x-0 top-[14px] h-full rounded-full"
            style={{
              background:
                'radial-gradient(640px 120px at 56% 0px, rgba(240, 97, 7, 0.22), rgba(241, 144, 91, 0.08) 45%, var(--background) 100%), var(--background)',
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
