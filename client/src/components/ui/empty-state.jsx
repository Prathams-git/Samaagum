import React from 'react';
import { Inbox } from 'lucide-react';
import { cn } from '../../lib/utils.js';

/**
 * Empty state placeholder shown when a list or panel has no real data yet.
 */
export function EmptyState({
  icon: Icon = Inbox,
  title,
  description,
  action,
  className,
}) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-[20px] border border-dashed border-border-strong bg-surface/60 px-6 py-10 text-center',
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-32 w-64 -translate-x-1/2 rounded-full"
        style={{
          background: 'radial-gradient(ellipse at center, rgba(240, 97, 7, 0.14), transparent 70%)',
        }}
      />
      <div className="relative z-10 flex flex-col items-center">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[14px] border border-border bg-surface-raised text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <Icon className="w-5 h-5" strokeWidth={1.75} />
        </div>
        {title && (
          <h3 className="text-base font-medium tracking-tight text-foreground">{title}</h3>
        )}
        {description && (
          <p className="mt-1.5 max-w-sm text-sm leading-relaxed text-muted">{description}</p>
        )}
        {action && <div className="mt-5">{action}</div>}
      </div>
    </div>
  );
}
