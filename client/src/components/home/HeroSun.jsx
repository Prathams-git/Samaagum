import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Layered CSS-only planet-eclipse sun arc (Requirement A + C1 load rise + C3 scroll parallax).
 * No filter: blur is used on large elements; outer halo uses box-shadow.
 */
export function HeroSun() {
  const prefersReduced = useReducedMotion();
  const { scrollY } = useScroll();
  // Moves downward relative to its scrolling parent at half scroll speed over first 600px
  const parallaxY = useTransform(scrollY, [0, 600], [0, 240]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 flex justify-center overflow-visible"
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
              : { duration: 0.9, delay: 0.6, ease: [0.16, 1, 0.3, 1] }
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

          {/* Layer 2: Asymmetric rim light (silver-white left -> bright orange-peach upper-right) */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 0deg, #fff5ec 0deg, #ffb485 14deg, #f1905b 26deg, #f06107 44deg, rgba(240,97,7,0.22) 66deg, transparent 88deg, transparent 275deg, rgba(203,213,225,0.28) 304deg, rgba(226,232,240,0.82) 334deg, #f8fafc 350deg, #fff5ec 360deg)',
              WebkitMaskImage:
                'linear-gradient(90deg, transparent 5%, rgba(0,0,0,0.85) 26%, #000 50%, rgba(0,0,0,0.92) 74%, transparent 95%)',
              maskImage:
                'linear-gradient(90deg, transparent 5%, rgba(0,0,0,0.85) 26%, #000 50%, rgba(0,0,0,0.92) 74%, transparent 95%)',
            }}
          />

          {/* Layer 3: Dark body circle shifted down 16px so Layer 2 shows as a 16px tapering crescent */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              transform: 'translateY(16px)',
              background:
                'radial-gradient(620px 120px at 54% 0px, rgba(240, 97, 7, 0.22), rgba(241, 144, 91, 0.08) 45%, var(--background) 100%), var(--background)',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
