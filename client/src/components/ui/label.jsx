import React from 'react';
import { cn } from '../../lib/utils.js';

export function Label({ className, uppercase = false, ...props }) {
  return (
    <label
      className={cn(
        'text-[13px] font-medium leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-60',
        uppercase && 'uppercase tracking-[0.06em] text-muted',
        className
      )}
      {...props}
    />
  );
}
