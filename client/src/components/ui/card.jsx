import React from 'react';
import { cn } from '../../lib/utils.js';

export function Card({ className, highlighted = false, onMouseMove, ...props }) {
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
    if (onMouseMove) onMouseMove(e);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        'surface-card text-foreground',
        highlighted &&
          'surface-card-highlighted border-accent/50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_44px_-12px_rgba(240,97,7,0.4)]',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('flex flex-col space-y-1.5 p-6', className)} {...props} />;
}

export function CardTitle({ className, ...props }) {
  return (
    <h3
      className={cn('text-xl font-medium leading-snug tracking-[-0.02em] text-foreground', className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return <p className={cn('text-sm text-muted leading-relaxed', className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return <div className={cn('flex items-center p-6 pt-0', className)} {...props} />;
}
