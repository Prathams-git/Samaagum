import React, { useId } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { Card } from './card.jsx';

function buildSparklinePaths(points, width, height) {
  if (!Array.isArray(points) || points.length < 2) return null;
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const padY = 3;
  const innerH = height - padY * 2;

  const coords = points.map((val, idx) => {
    const x = (idx / (points.length - 1)) * width;
    const y = padY + innerH - ((val - min) / range) * innerH;
    return [Number(x.toFixed(1)), Number(y.toFixed(1))];
  });

  const line = coords.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ');
  const area = `${line} L${width},${height} L0,${height} Z`;
  return { line, area };
}

/**
 * Metric card with uppercase label, tabular-nums value, delta, and self-drawing sparkline.
 */
export function StatCard({
  label,
  value,
  delta,
  deltaTone,
  sparkline,
  icon: Icon,
  className,
}) {
  const gradientId = useId();
  const prefersReduced = useReducedMotion();
  const paths = buildSparklinePaths(sparkline, 76, 28);

  const resolvedTone =
    deltaTone ||
    (typeof delta === 'string' && delta.trim().startsWith('-')
      ? 'negative'
      : typeof delta === 'string' && delta.trim().startsWith('+')
        ? 'positive'
        : 'neutral');

  const deltaColor =
    resolvedTone === 'positive'
      ? 'text-success'
      : resolvedTone === 'negative'
        ? 'text-danger'
        : 'text-muted';

  return (
    <Card className={cn('p-5 flex flex-col justify-between gap-4', className)}>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {Icon && <Icon className="w-4 h-4 text-accent shrink-0" strokeWidth={1.75} />}
          <span className="text-[12px] sm:text-[13px] font-medium uppercase tracking-[0.06em] text-muted truncate">
            {label}
          </span>
        </div>

        {delta && (
          <span
            className={cn(
              'inline-flex items-center gap-1 text-xs font-medium tabular-nums shrink-0',
              deltaColor
            )}
          >
            {resolvedTone === 'positive' && <TrendingUp className="w-3.5 h-3.5" strokeWidth={1.75} />}
            {resolvedTone === 'negative' && <TrendingDown className="w-3.5 h-3.5" strokeWidth={1.75} />}
            <span>{delta}</span>
          </span>
        )}
      </div>

      <div className="flex items-end justify-between gap-3">
        <span className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground tabular-nums leading-none">
          {value}
        </span>

        {paths && (
          <svg
            width="76"
            height="28"
            viewBox="0 0 76 28"
            fill="none"
            aria-hidden="true"
            className="shrink-0 overflow-visible"
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f06107" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#f06107" stopOpacity="0" />
              </linearGradient>
            </defs>
            {prefersReduced ? (
              <>
                <path d={paths.area} fill={`url(#${gradientId})`} />
                <path
                  d={paths.line}
                  stroke="#f06107"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </>
            ) : (
              <>
                <motion.path
                  d={paths.area}
                  fill={`url(#${gradientId})`}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
                />
                <motion.path
                  d={paths.line}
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
        )}
      </div>
    </Card>
  );
}
