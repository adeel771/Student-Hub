import { Sparkline } from '../visuals/Charts';
import { cn } from '../../lib/utils';

const toneMap = {
  orange: { text: 'text-orange', bg: 'bg-orange/10', border: 'border-orange/25', hex: '#ff5a1f' },
  teal: { text: 'text-teal', bg: 'bg-teal/10', border: 'border-teal/25', hex: '#1fe3a6' },
  violet: { text: 'text-[#c4a5ff]', bg: 'bg-[#9b6bff]/10', border: 'border-[#9b6bff]/25', hex: '#9b6bff' },
  amber: { text: 'text-[#ffc85c]', bg: 'bg-[#ffc85c]/10', border: 'border-[#ffc85c]/25', hex: '#ffc85c' },
  blue: { text: 'text-[#8fb5ff]', bg: 'bg-[#3d6bff]/10', border: 'border-[#3d6bff]/25', hex: '#6ea8ff' },
};

export function PageHead({ eyebrow, title, description, actions, meta }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:mb-7 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && (
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-orange/70">
            <span className="h-1 w-1 rounded-full bg-orange" /> {eyebrow}
          </p>
        )}
        <h1 className="mt-2 text-[clamp(1.6rem,3vw,2.15rem)] font-semibold leading-tight tracking-tight text-bone">
          {title}
        </h1>
        {description && <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-white/40">{description}</p>}
        {meta && <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5">{meta}</div>}
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, note, delta, trend, tone = 'orange', className }) {
  const colors = toneMap[tone] || toneMap.orange;
  const positive = delta !== undefined && delta >= 0;
  return (
    <div className={cn('relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 p-4', className)}>
      <div className="flex items-start justify-between gap-2">
        <span className={cn('grid h-8 w-8 place-items-center rounded-lg border', colors.bg, colors.border, colors.text)}>
          {Icon && <Icon className="h-3.5 w-3.5" />}
        </span>
        {trend && <Sparkline data={trend} color={colors.hex} width={72} height={24} />}
      </div>
      <p className="mt-4 font-mono text-[26px] leading-none tracking-tight text-bone">{value}</p>
      <div className="mt-1.5 flex items-center justify-between gap-2">
        <p className="text-[11.5px] font-medium text-white/45">{label}</p>
        {delta !== undefined && (
          <span className={cn('font-mono text-[9px]', positive ? 'text-teal' : 'text-orange')}>
            {positive ? '+' : ''}{delta}%
          </span>
        )}
      </div>
      {note && <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/20">{note}</p>}
    </div>
  );
}

export function Panel({ title, description, action, children, className, bodyClassName, noPadding = false }) {
  return (
    <section className={cn('overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-3 border-b border-white/[0.06] px-4 py-3.5 sm:px-5">
          <div>
            {title && <h2 className="text-[12.5px] font-semibold tracking-tight text-white/80">{title}</h2>}
            {description && <p className="mt-0.5 text-[10.5px] text-white/30">{description}</p>}
          </div>
          {action}
        </div>
      )}
      <div className={cn(!noPadding && 'p-4 sm:p-5', bodyClassName)}>{children}</div>
    </section>
  );
}

export function MiniMeta({ icon: Icon, children, className }) {
  return (
    <span className={cn('flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-white/25', className)}>
      {Icon && <Icon className="h-3 w-3" />}
      {children}
    </span>
  );
}

export function StatusPill({ children, tone = 'neutral' }) {
  const tones = {
    positive: 'border-teal/25 bg-teal/[0.07] text-teal',
    warning: 'border-[#ffc85c]/25 bg-[#ffc85c]/[0.07] text-[#ffc85c]',
    danger: 'border-orange/30 bg-orange/[0.08] text-orange',
    neutral: 'border-white/10 bg-white/[0.03] text-white/45',
    accent: 'border-orange/25 bg-orange/[0.07] text-orange',
  };
  return (
    <span className={cn('inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider', tones[tone])}>
      {children}
    </span>
  );
}
