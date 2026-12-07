import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

export default function Tabs({ tabs, value, onChange, className, size = 'md', tone = 'dark' }) {
  return (
    <div
      className={cn(
        'no-scrollbar flex w-full items-center gap-1 overflow-x-auto rounded-full border p-1',
        tone === 'dark' ? 'border-white/10 bg-white/[0.03]' : 'border-ink-950/10 bg-ink-950/[0.04]',
        className,
      )}
      role="tablist"
    >
      {tabs.map((tab) => {
        const key = typeof tab === 'string' ? tab : tab.value;
        const label = typeof tab === 'string' ? tab : tab.label;
        const count = typeof tab === 'string' ? undefined : tab.count;
        const active = value === key;
        return (
          <button
            key={key}
            role="tab"
            aria-selected={active}
            onClick={() => onChange(key)}
            className={cn(
              'relative flex shrink-0 items-center gap-1.5 rounded-full font-medium transition-colors duration-300',
              size === 'sm' ? 'px-3.5 py-2 text-[12px]' : 'px-4 py-2.5 text-[13px]',
              active
                ? tone === 'dark'
                  ? 'text-ink-950'
                  : 'text-bone'
                : tone === 'dark'
                  ? 'text-white/50 hover:text-white'
                  : 'text-ink-950/55 hover:text-ink-950',
            )}
          >
            {active && (
              <motion.span
                layoutId={`tab-pill-${tone}`}
                className={cn(
                  'absolute inset-0 rounded-full',
                  tone === 'dark' ? 'bg-bone' : 'bg-ink-950',
                )}
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            )}
            <span className="relative z-10">{label}</span>
            {typeof count === 'number' && (
              <span
                className={cn(
                  'relative z-10 rounded-full px-1.5 py-0.5 font-mono text-[10px]',
                  active ? 'bg-ink-950/10' : 'bg-white/10',
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
