import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { cn } from '../../lib/utils';

export default function Accordion({ items, className, defaultOpen = 0, tone = 'dark' }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className={cn('divide-y', tone === 'dark' ? 'divide-white/10' : 'divide-ink-950/10', className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : index)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-6 py-6 text-left"
            >
              <span className="flex items-start gap-4 sm:gap-6">
                <span
                  className={cn(
                    'mt-0.5 font-mono text-[11px] tracking-widest',
                    isOpen ? 'text-orange' : tone === 'dark' ? 'text-white/30' : 'text-ink-950/35',
                  )}
                >
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={cn(
                    'text-[16px] font-semibold tracking-tight transition-colors sm:text-lg',
                    tone === 'dark'
                      ? isOpen
                        ? 'text-bone'
                        : 'text-white/75 group-hover:text-white'
                      : 'text-ink-950',
                  )}
                >
                  {item.q}
                </span>
              </span>
              <span
                className={cn(
                  'mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border transition-all duration-300',
                  isOpen
                    ? 'rotate-45 border-orange bg-orange text-ink-950'
                    : tone === 'dark'
                      ? 'border-white/15 text-white/60 group-hover:border-white/35'
                      : 'border-ink-950/20 text-ink-950/60',
                )}
              >
                <Plus className="h-3.5 w-3.5" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p
                    className={cn(
                      'max-w-2xl pb-7 pl-10 pr-10 text-[14px] leading-relaxed sm:pl-16',
                      tone === 'dark' ? 'text-white/50' : 'text-ink-950/65',
                    )}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
