import { ArrowUpRight } from 'lucide-react';
import { AnimatedHeading, Reveal } from './Motion';
import { cn } from '../../lib/utils';

export function Tag({ children, className, dot = false }) {
  return (
    <span className={cn('chip', className)}>
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" />}
      {children}
    </span>
  );
}

export function Progress({ value = 0, tone = 'orange', className, height = 'h-1.5' }) {
  const tones = {
    orange: 'bg-orange',
    teal: 'bg-teal',
    violet: 'bg-[#9b6bff]',
    amber: 'bg-[#ffc85c]',
    blue: 'bg-[#6ea8ff]',
  };
  return (
    <div className={cn('w-full overflow-hidden rounded-full bg-white/[0.08]', height, className)}>
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-out', tones[tone] || tones.orange)}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}

export function StatusDot({ status }) {
  const tone =
    status === 'Active' || status === 'Live' || status === 'live'
      ? 'bg-teal'
      : status === 'Suspended' || status === 'Flagged' || status === 'high'
        ? 'bg-orange'
        : status === 'Pending' || status === 'In review' || status === 'medium'
          ? 'bg-[#ffc85c]'
          : 'bg-white/40';
  return <span className={cn('inline-block h-1.5 w-1.5 rounded-full', tone)} />;
}

export function Stat({ value, label, note, tone = 'dark', className }) {
  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <span
        className={cn(
          'font-mono text-2xl font-medium tracking-tight sm:text-3xl',
          tone === 'dark' ? 'text-bone' : 'text-ink-950',
        )}
      >
        {value}
      </span>
      <span className={cn('text-[12.5px] font-medium', tone === 'dark' ? 'text-white/55' : 'text-ink-950/60')}>
        {label}
      </span>
      {note && <span className="text-[11px] text-white/30">{note}</span>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  index,
  title,
  description,
  actions,
  aside,
  meta,
  children,
  className,
}) {
  return (
    <section className={cn('relative overflow-hidden border-b border-white/[0.07] pt-32 pb-14 sm:pt-36 lg:pt-40 lg:pb-20', className)}>
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]" />
        <div className="glow-orange absolute -top-40 left-1/2 h-[440px] w-[820px] -translate-x-1/2 opacity-50 blur-2xl" />
        <div className="absolute right-8 top-24 hidden font-mono text-[10px] tracking-[0.25em] text-white/20 lg:block">
          STUDENT HUB / {index || '01'}
        </div>
      </div>

      <div className="container-x relative z-10">
        <div className="grid items-end gap-10 lg:grid-cols-[1.35fr_0.65fr]">
          <div>
            {eyebrow && (
              <Reveal y={14} className="mb-6 flex items-center gap-3">
                <span className="h-1.5 w-1.5 rounded-full bg-orange shadow-[0_0_12px_rgba(255,90,31,0.8)]" />
                <span className="eyebrow text-white/60">{eyebrow}</span>
              </Reveal>
            )}
            <AnimatedHeading
              as="h1"
              scroll={false}
              delay={0.05}
              parts={title}
              className="display max-w-4xl text-[clamp(2.6rem,6.4vw,5.6rem)] text-bone"
            />
            {description && (
              <Reveal delay={0.35} y={24}>
                <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-white/55 sm:text-base">
                  {description}
                </p>
              </Reveal>
            )}
            {actions && (
              <Reveal delay={0.45} y={20} className="mt-8 flex flex-wrap items-center gap-3">
                {actions}
              </Reveal>
            )}
            {meta && (
              <Reveal delay={0.5} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-white/[0.08] pt-6">
                {meta.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <span className="text-xl font-semibold tracking-tight text-bone">{item.value}</span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/35">{item.label}</span>
                  </div>
                ))}
              </Reveal>
            )}
          </div>
          {aside && <div className="hidden lg:block">{aside}</div>}
        </div>
        {children}
      </div>
    </section>
  );
}

export function ArrowCardLink({ children, className }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-[13px] font-semibold text-white/70 transition-colors group-hover:text-orange', className)}>
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  );
}
