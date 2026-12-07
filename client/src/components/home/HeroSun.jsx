import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Layered CSS-only planet-eclipse sun arc (Requirement A + C1 load rise + C3 scroll parallax).
 * No filter: blur is used on large elements; outer halo uses box-shadow.
 */
export function HeroSun() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  // C3: Moves downward relative to its scrolling parent at half scroll speed over first 600px
  const parallaxY = useTransform(scrollY, [0, 600], [0, 300]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 flex justify-center overflow-visible"
    >
      <motion.div
        style={
          prefersReduced
            ? { width: 'min(1500px, 140vw)' }
            : { width: 'min(1500px, 140vw)', y: parallaxY }
        }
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
          {/* Layer 1: Outer halo via box-shadow */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow: '0 -30px 120px 10px rgba(240, 97, 7, 0.35)',
            }}
          />

          {/* Layer 2: Asymmetric rim light (silver-white left -> brightest orange-white at upper-right -> hot orange) */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, #fff5ec 0deg, #ffe0c7 10deg, #ffb485 18deg, #f1905b 28deg, #f06107 46deg, rgba(240,97,7,0.22) 68deg, transparent 88deg, transparent 274deg, rgba(203,213,225,0.24) 302deg, rgba(226,232,240,0.78) 332deg, #f1f5f9 348deg, #fff5ec 360deg)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 6%, rgba(0,0,0,0.85) 26%, #000 50%, rgba(0,0,0,0.94) 74%, transparent 94%)',
              maskImage:
                'linear-gradient(90deg, transparent 6%, rgba(0,0,0,0.85) 26%, #000 50%, rgba(0,0,0,0.94) 74%, transparent 94%)',
              boxShadow: '0 -8px 36px 2px rgba(241, 144, 91, 0.22)',
            }}
          />

          {/* Layer 3: Dark body circle shifted down ~14px so Layer 2 shows only as a tapering crescent */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              transform: 'translateY(14px)',
              background:
                'radial-gradient(640px 120px at 56% 0px, rgba(240, 97, 7, 0.22), rgba(241, 144, 91, 0.08) 45%, var(--background) 100%), var(--background)',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
