import React from 'react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  default: 'bg-surface-raised border-border text-foreground',
  neutral: 'bg-surface-raised border-border text-muted',
  secondary: 'bg-surface-raised border-border text-muted',
  outline: 'bg-transparent border-border-strong text-foreground',
  accent: 'bg-accent/15 border-accent/35 text-accent',
  'accent-soft': 'bg-[#f1905b]/15 border-[#f1905b]/35 text-accent-soft',
  admin: 'bg-accent/15 border-accent/35 text-accent',
  host: 'bg-[#f1905b]/15 border-[#f1905b]/35 text-accent-soft',
  member: 'bg-surface-raised border-border text-muted',
  success: 'bg-[#34d399]/15 border-[#34d399]/30 text-success',
  danger: 'bg-[#f87171]/15 border-[#f87171]/30 text-danger',
  destructive: 'bg-[#f87171]/15 border-[#f87171]/30 text-danger',
};

export function Badge({ className, variant = 'neutral', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium tracking-wide transition-colors duration-200',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.neutral,
        className
      )}
      {...props}
    />
  );
}
