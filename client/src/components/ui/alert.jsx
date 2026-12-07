import React from 'react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  default: 'bg-surface-raised border-border-strong text-foreground',
  accent: 'bg-accent/10 border-accent/30 text-accent-soft',
  success: 'bg-[#34d399]/10 border-[#34d399]/30 text-success',
  danger: 'bg-[#f87171]/10 border-[#f87171]/30 text-danger',
  destructive: 'bg-[#f87171]/10 border-[#f87171]/30 text-danger',
};

export function Alert({ className, variant = 'default', ...props }) {
  return (
    <div
      role="alert"
      className={cn(
        'relative w-full rounded-[14px] border px-4 py-3 text-sm flex items-start gap-3',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.default,
        className
      )}
      {...props}
    />
  );
}

export function AlertTitle({ className, ...props }) {
  return <h4 className={cn('text-sm font-semibold leading-snug mb-0.5', className)} {...props} />;
}

export function AlertDescription({ className, ...props }) {
  return <div className={cn('text-sm leading-relaxed opacity-95', className)} {...props} />;
}
