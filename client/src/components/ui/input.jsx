import React from 'react';
import { cn } from '../../lib/utils.js';

const FIELD_BASE_CLASSES = cn(
  'flex w-full rounded-[12px] border border-border bg-surface-raised px-3.5 py-2 text-sm text-foreground',
  'placeholder:text-muted',
  'hover:border-border-strong',
  'focus-visible:outline-none focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  'disabled:cursor-not-allowed disabled:opacity-50',
  'aria-[invalid=true]:border-danger aria-[invalid=true]:focus-visible:border-danger aria-[invalid=true]:focus-visible:ring-danger',
  'transition-colors duration-200'
);

export const Input = React.forwardRef(function Input({ className, type = 'text', ...props }, ref) {
  return (
    <input
      ref={ref}
      type={type}
      className={cn('h-10', FIELD_BASE_CLASSES, className)}
      {...props}
    />
  );
});

export const Textarea = React.forwardRef(function Textarea({ className, rows = 3, ...props }, ref) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn('min-h-[88px] py-2.5 resize-y', FIELD_BASE_CLASSES, className)}
      {...props}
    />
  );
});

export const Select = React.forwardRef(function Select({ className, children, ...props }, ref) {
  return (
    <select
      ref={ref}
      className={cn('h-10 pr-8', FIELD_BASE_CLASSES, className)}
      {...props}
    >
      {children}
    </select>
  );
});
