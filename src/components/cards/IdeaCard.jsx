import { ArrowUpRight, ChevronUp, MessageSquare, Sparkles } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { cn, formatCount, timeAgo, toneFor } from '../../lib/utils';

export default function IdeaCard({ idea, index, onOpen, className, variant = 'default' }) {
  if (variant === 'row') {
    return (
      <button
        type="button"
        onClick={() => onOpen?.(idea)}
        className={cn(
          'group grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-white/[0.07] px-1 py-5 text-left transition-colors hover:bg-white/[0.02] sm:gap-6',
          className,
        )}
      >
        <span className="font-mono text-[11px] text-white/25 transition-colors group-hover:text-orange">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className={cn('rounded-full border px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider', toneFor(idea.category))}>
              {idea.category}
            </span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/25">{idea.stage}</span>
          </div>
          <h3 className="text-[15px] font-semibold leading-snug tracking-tight text-white/85 transition-colors group-hover:text-orange sm:text-[17px]">
            {idea.title}
          </h3>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-white/35">
            <span>by {idea.author}</span>
            <span className="h-0.5 w-0.5 rounded-full bg-white/30" />
            <span>{timeAgo(idea.days)}</span>
            <span className="hidden items-center gap-1 sm:flex">
              <MessageSquare className="h-3 w-3" /> {idea.comments}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden text-right sm:block">
            <p className="font-mono text-lg text-bone">{idea.score}</p>
            <p className="font-mono text-[8px] uppercase tracking-widest text-white/25">score</p>
          </div>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/30 transition-all group-hover:border-orange group-hover:bg-orange group-hover:text-ink-950">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </button>
    );
  }

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/20',
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-orange/[0.06] blur-2xl transition-opacity duration-500 group-hover:bg-orange/[0.12]" />
      <div className="mb-5 flex items-center justify-between">
        <span className={cn('rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em]', toneFor(idea.category))}>
          {idea.category}
        </span>
        <span className="font-mono text-[10px] text-white/20">
          {String((index ?? 0) + 1).padStart(2, '0')}
        </span>
      </div>

      <button type="button" onClick={() => onOpen?.(idea)} className="text-left">
        <h3 className="text-[17px] font-semibold leading-[1.25] tracking-tight text-bone transition-colors group-hover:text-orange">
          {idea.title}
        </h3>
        <p className="mt-2.5 line-clamp-3 text-[12.5px] leading-relaxed text-white/45">{idea.summary}</p>
      </button>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {idea.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-md bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-white/35">
            #{tag.toLowerCase()}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
        <div className="flex -space-x-1.5">
          <Avatar name={idea.author} size={22} />
        </div>
        <span className="truncate text-[11px] text-white/50">{idea.author}</span>
        <span className="ml-auto flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/30">
          <Sparkles className="h-2.5 w-2.5 text-orange" /> {idea.stage}
        </span>
      </div>

      <div className="mt-auto flex items-end justify-between pt-5">
        <div className="flex items-center gap-3 text-[10.5px] text-white/35">
          <span className="flex items-center gap-1">
            <ChevronUp className="h-3.5 w-3.5 text-teal" /> {formatCount(idea.votes)}
          </span>
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3 w-3" /> {idea.comments}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onOpen?.(idea)}
          className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.12em] text-white/35 transition-colors hover:text-orange"
        >
          Open <ArrowUpRight className="h-3 w-3" />
        </button>
      </div>
    </article>
  );
}
