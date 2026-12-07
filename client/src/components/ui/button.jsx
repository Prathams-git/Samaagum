import React from 'react';
import { ArrowRight } from 'lucide-react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  primary:
    'bg-accent text-[#07080d] font-semibold shadow-[0_0_24px_-4px_rgba(240,97,7,0.45)] hover:bg-accent-soft hover:-translate-y-[1px] hover:shadow-[0_0_36px_0px_rgba(240,97,7,0.7)]',
  default:
    'bg-accent text-[#07080d] font-semibold shadow-[0_0_24px_-4px_rgba(240,97,7,0.45)] hover:bg-accent-soft hover:-translate-y-[1px] hover:shadow-[0_0_36px_0px_rgba(240,97,7,0.7)]',
  secondary:
    'bg-transparent text-foreground font-medium border border-border-strong hover:bg-surface-raised hover:border-white/25 hover:-translate-y-[1px]',
  outline:
    'bg-transparent text-foreground font-medium border border-border-strong hover:bg-surface-raised hover:border-white/25 hover:-translate-y-[1px]',
  ghost:
    'bg-transparent text-muted font-medium hover:text-foreground hover:bg-white/[0.04]',
  destructive:
    'bg-[#f87171]/15 text-danger border border-[#f87171]/30 font-medium hover:bg-[#f87171]/25 hover:-translate-y-[1px]',
};

const SIZE_CLASSES = {
  sm: 'h-8 px-4 text-xs',
  default: 'h-10 px-5 text-sm',
  lg: 'h-11 px-6 text-sm',
  icon: 'h-9 w-9 p-0',
};

export const Button = React.forwardRef(function Button(
  {
    className,
    variant = 'primary',
    size = 'default',
    type = 'button',
    arrow = false,
    children,
    ...props
  },
  ref
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full',
        'transition-[transform,opacity,background-color,border-color,box-shadow,color] duration-200',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:pointer-events-none disabled:opacity-50',
        VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
        SIZE_CLASSES[size] || SIZE_CLASSES.default,
        className
      )}
      {...props}
    >
      {children}
      {arrow && <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.75} />}
    </button>
  );
});
