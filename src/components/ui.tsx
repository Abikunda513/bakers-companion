// Small, accessible UI primitives in the spirit of shadcn/ui, styled with
// Tailwind and sized for kitchen use (big touch targets, high contrast).

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Check, Minus, Plus } from 'lucide-react';

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(' ');
}

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg' | 'xl';

const VARIANT: Record<Variant, string> = {
  primary: 'bg-accent text-accent-ink shadow-sm hover:brightness-110 active:brightness-95',
  secondary: 'bg-surface-2 text-ink border border-line hover:border-muted/40',
  ghost: 'text-ink hover:bg-surface-2',
  danger: 'bg-danger text-danger-ink hover:brightness-110',
};

const SIZE: Record<Size, string> = {
  sm: 'h-9 px-3 text-sm gap-1.5 rounded-xl',
  md: 'h-11 px-4 text-base gap-2 rounded-2xl',
  lg: 'h-14 px-6 text-lg gap-2 rounded-2xl',
  xl: 'h-16 px-6 text-xl gap-3 rounded-3xl',
};

export function buttonClass(variant: Variant = 'primary', size: Size = 'md', extra?: string): string {
  return cn(
    'inline-flex items-center justify-center font-semibold transition select-none whitespace-nowrap',
    'disabled:opacity-50 disabled:pointer-events-none',
    'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent',
    VARIANT[variant],
    SIZE[size],
    extra,
  );
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; size?: Size }) {
  return <button type={type} className={buttonClass(variant, size, className)} {...props} />;
}

export function IconButton({
  label,
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex size-11 shrink-0 items-center justify-center rounded-full transition hover:bg-surface-2',
        'focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn('rounded-3xl border border-line bg-surface p-4 sm:p-5', className)}>{children}</section>;
}

export function SectionTitle({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="font-display text-xl font-bold">{children}</h2>
      {action}
    </div>
  );
}

export function Segmented<T extends string>({
  value,
  onChange,
  options,
  label,
  size = 'md',
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: ReactNode }[];
  label: string;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={cn('inline-flex rounded-2xl border border-line bg-surface-2 p-1', className)}
    >
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'flex-1 rounded-xl font-semibold whitespace-nowrap transition',
              size === 'sm' ? 'h-8 px-2.5 text-sm' : 'h-10 px-4',
              active ? 'bg-surface text-ink shadow-sm' : 'text-muted hover:text-ink',
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

export function Chip({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        'h-10 shrink-0 rounded-full border px-4 text-sm font-semibold transition',
        active ? 'border-accent bg-accent text-accent-ink' : 'border-line bg-surface text-ink hover:border-muted/50',
      )}
    >
      {children}
    </button>
  );
}

export function Switch({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-2">
      <span>
        <span className="block font-semibold">{label}</span>
        {description && <span className="block text-sm text-muted">{description}</span>}
      </span>
      <input
        type="checkbox"
        role="switch"
        className="peer sr-only"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      <span
        aria-hidden
        className={cn(
          'relative h-8 w-14 shrink-0 rounded-full transition peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
          checked ? 'bg-accent' : 'bg-line',
        )}
      >
        <span
          className={cn(
            'absolute top-1 size-6 rounded-full bg-white shadow transition-all',
            checked ? 'left-7' : 'left-1',
          )}
        />
      </span>
    </label>
  );
}

/** A big, tappable checkbox. */
export function CheckBox({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <span className="relative inline-flex">
      <input type="checkbox" className="peer sr-only" checked={checked} onChange={onChange} aria-label={label} />
      <span
        aria-hidden
        className={cn(
          'flex size-8 items-center justify-center rounded-xl border-2 transition peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
          checked ? 'border-ok bg-ok text-white' : 'border-line bg-surface',
        )}
      >
        {checked && <Check className="size-5" strokeWidth={3} />}
      </span>
    </span>
  );
}

export function Stepper({
  value,
  onChange,
  min,
  max,
  step,
  format = (v) => String(v),
  label,
}: {
  value: number;
  onChange: (v: number) => void;
  min: number;
  max: number;
  step: number;
  format?: (v: number) => string;
  label: string;
}) {
  const set = (v: number) => onChange(Math.min(max, Math.max(min, Math.round(v / step) * step)));
  return (
    <div className="inline-flex items-center gap-1 rounded-2xl border border-line bg-surface-2 p-1" aria-label={label} role="group">
      <IconButton label={`Decrease ${label}`} onClick={() => set(value - step)} disabled={value <= min} className="size-10 disabled:opacity-40">
        <Minus className="size-5" />
      </IconButton>
      <span className="min-w-14 text-center text-lg font-bold tabular-nums" aria-live="polite">
        {format(value)}
      </span>
      <IconButton label={`Increase ${label}`} onClick={() => set(value + step)} disabled={value >= max} className="size-10 disabled:opacity-40">
        <Plus className="size-5" />
      </IconButton>
    </div>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold', className)}>
      {children}
    </span>
  );
}

export function EmptyState({ icon, title, children }: { icon: ReactNode; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-line px-6 py-12 text-center">
      <div className="mb-3 text-muted">{icon}</div>
      <h2 className="font-display text-xl font-bold">{title}</h2>
      {children && <div className="mt-2 max-w-sm text-muted">{children}</div>}
    </div>
  );
}
