import { AnimatedHeading, Reveal } from './Motion';
import { cn } from '../../lib/utils';

export default function SectionHead({
  index,
  eyebrow,
  title,
  description,
  action,
  align = 'left',
  className,
  titleClassName,
  descriptionClassName,
  tone = 'dark',
  animated = true,
}) {
  const centered = align === 'center';
  return (
    <div
      className={cn(
        'flex flex-col gap-8 md:flex-row md:items-end md:justify-between',
        centered && 'md:flex-col md:items-center md:text-center',
        className,
      )}
    >
      <div className={cn('max-w-3xl', centered && 'flex flex-col items-center')}>
        {eyebrow && (
          <Reveal y={16} className="mb-5 flex items-center gap-3">
            {index && (
              <span className="font-mono text-[11px] tracking-[0.2em] text-orange">{index}</span>
            )}
            <span
              className={cn(
                'h-px w-8',
                tone === 'dark' ? 'bg-white/20' : 'bg-ink-950/25',
              )}
            />
            <span
              className={cn(
                'eyebrow',
                tone === 'light' && 'text-ink-950/60',
                tone === 'teal' && 'text-teal-300/80',
              )}
            >
              {eyebrow}
            </span>
          </Reveal>
        )}
        {animated ? (
          <AnimatedHeading
            as="h2"
            parts={typeof title === 'string' ? [{ text: title }] : title}
            className={cn(
              'display text-[clamp(2.35rem,5vw,4.5rem)]',
              tone === 'light' ? 'text-ink-950' : 'text-bone',
              titleClassName,
            )}
          />
        ) : (
          <h2
            className={cn(
              'display text-[clamp(2.35rem,5vw,4.5rem)]',
              tone === 'light' ? 'text-ink-950' : 'text-bone',
              titleClassName,
            )}
          >
            {typeof title === 'string' ? title : title.map((p) => p.text).join(' ')}
          </h2>
        )}
        {description && (
          <Reveal delay={0.15}>
            <p
              className={cn(
                'mt-6 max-w-xl text-[15px] leading-relaxed text-white/55',
                tone === 'light' && 'text-ink-950/65',
                centered && 'mx-auto',
                descriptionClassName,
              )}
            >
              {description}
            </p>
          </Reveal>
        )}
      </div>
      {action && (
        <Reveal delay={0.2} className={cn('shrink-0', centered && 'mt-2')}>
          {action}
        </Reveal>
      )}
    </div>
  );
}
