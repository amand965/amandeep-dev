import { useRef, type HTMLAttributes, type PointerEvent, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface LiquidGlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  accentFrom?: string;
  accentTo?: string;
  as?: 'article' | 'div';
}

/**
 * Interactive liquid-glass surface that tracks pointer position and velocity to
 * render a chromatic border refraction, specular glass sheen, and multicolor glow.
 */
export function LiquidGlassCard({
  children,
  accentFrom = '#22d3ee',
  accentTo = '#ff4829',
  as = 'article',
  className,
  style,
  onPointerMove,
  onPointerLeave,
  ...rest
}: LiquidGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / Math.max(1, rect.width) - 0.5) * 2;
      const py = (y / Math.max(1, rect.height) - 0.5) * 2;

      el.style.setProperty('--lg-x', `${x}px`);
      el.style.setProperty('--lg-y', `${y}px`);
      el.style.setProperty('--lg-tilt-x', `${(-py * 2.5).toFixed(2)}deg`);
      el.style.setProperty('--lg-tilt-y', `${(px * 2.5).toFixed(2)}deg`);
      el.style.setProperty('--lg-active', '1');
    }
    onPointerMove?.(e);
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (el) {
      el.style.setProperty('--lg-active', '0');
      el.style.setProperty('--lg-tilt-x', '0deg');
      el.style.setProperty('--lg-tilt-y', '0deg');
    }
    onPointerLeave?.(e);
  };

  const Tag = as;

  return (
    <Tag
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        ['--lg-from' as string]: accentFrom,
        ['--lg-to' as string]: accentTo,
        ...style,
      }}
      className={cn('liquid-glass-card group relative min-w-0 overflow-hidden rounded-2xl', className)}
      {...rest}
    >
      {/* Chromatic refraction border layer */}
      <span aria-hidden className="liquid-glass-border" />
      {/* Liquid cursor glow & specular highlight */}
      <span aria-hidden className="liquid-glass-sheen" />
      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </Tag>
  );
}
