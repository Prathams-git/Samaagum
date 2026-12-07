import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../lib/utils.js';

const OFFSET_BY_DIRECTION = {
  up: { x: 0, y: 16 },
  left: { x: -80, y: 0 },
  right: { x: 80, y: 0 },
};

/**
 * Reusable scroll-triggered entrance animation.
 */
export function Reveal({
  children,
  from = 'up',
  distance,
  delay = 0,
  duration = 0.6,
  className,
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const base = OFFSET_BY_DIRECTION[from] || OFFSET_BY_DIRECTION.up;
  const offset =
    typeof distance === 'number'
      ? {
          x: base.x === 0 ? 0 : Math.sign(base.x) * distance,
          y: base.y === 0 ? 0 : Math.sign(base.y) * distance,
        }
      : base;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{
        duration,
        ease: [0.16, 1, 0.3, 1],
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * C8: Section heading "light up" reveal (opacity 0.15 -> 1, y 24 -> 0 over 700ms; subtitle +120ms).
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className,
}) {
  const prefersReduced = useReducedMotion();
  const centered = align === 'center';

  return (
    <div className={cn(centered ? 'text-center max-w-2xl mx-auto' : 'max-w-xl', 'space-y-3', className)}>
      {eyebrow && (
        <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-accent-soft">
          {eyebrow}
        </p>
      )}

      {prefersReduced ? (
        <h2 className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground">
          {title}
        </h2>
      ) : (
        <motion.h2
          className="text-[clamp(1.75rem,3.5vw,2.75rem)] font-medium tracking-[-0.02em] leading-[1.12] text-foreground"
          initial={{ opacity: 0.15, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {title}
        </motion.h2>
      )}

      {subtitle &&
        (prefersReduced ? (
          <p className="text-base text-muted leading-relaxed">{subtitle}</p>
        ) : (
          <motion.p
            className="text-base text-muted leading-relaxed"
            initial={{ opacity: 0.15, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          >
            {subtitle}
          </motion.p>
        ))}
    </div>
  );
}
