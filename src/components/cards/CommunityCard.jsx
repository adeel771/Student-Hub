import { ArrowUpRight, Check, MessageSquare, Users } from 'lucide-react';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const tints = {
  orange: { border: 'border-orange/25', bg: 'bg-orange/[0.07]', text: 'text-orange', glow: 'bg-orange/20', icon: 'text-orange' },
  teal: { border: 'border-teal/25', bg: 'bg-teal/[0.06]', text: 'text-teal', glow: 'bg-teal/20', icon: 'text-teal' },
  violet: { border: 'border-[#9b6bff]/25', bg: 'bg-[#9b6bff]/[0.07]', text: 'text-[#c4a5ff]', glow: 'bg-[#9b6bff]/20' },
  amber: { border: 'border-[#ffc85c]/25', bg: 'bg-[#ffc85c]/[0.06]', text: 'text-[#ffc85c]', glow: 'bg-[#ffc85c]/20' },
  blue: { border: 'border-[#6ea8ff]/25', bg: 'bg-[#6ea8ff]/[0.06]', text: 'text-[#8fb5ff]', glow: 'bg-[#6ea8ff]/20' },
  pink: { border: 'border-[#ff6ea9]/25', bg: 'bg-[#ff6ea9]/[0.06]', text: 'text-[#ff9bc1]', glow: 'bg-[#ff6ea9]/20' },
};

export default function CommunityCard({ community, className, onOpen }) {
  const { joinedCommunities, toggleJoinCommunity } = useApp();
  const joined = joinedCommunities.includes(community.id);
  const tint = tints[community.tint] || tints.orange;

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 p-5 transition-all duration-500 hover:-translate-y-1 hover:border-white/20',
        className,
      )}
    >
      <div className={cn('pointer-events-none absolute -right-14 -top-14 h-36 w-36 rounded-full blur-3xl', tint.glow)} />
      <div className="relative flex items-start justify-between gap-3">
        <div className={cn('grid h-11 w-11 place-items-center rounded-xl border', tint.bg, tint.border)}>
          <span className={cn('font-mono text-[13px] font-semibold uppercase', tint.text)}>
            {community.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {community.active && (
            <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/30">
              <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> live
            </span>
          )}
          <button
            type="button"
            onClick={() => toggleJoinCommunity(community.id)}
            className={cn(
              'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] font-semibold transition-all',
              joined
                ? 'border-teal/30 bg-teal/10 text-teal'
                : 'border-white/15 bg-white/[0.04] text-white/65 hover:border-white/35 hover:text-white',
            )}
          >
            {joined ? <><Check className="h-2.5 w-2.5" /> Joined</> : 'Join'}
          </button>
        </div>
      </div>

      <button type="button" onClick={() => onOpen?.(community)} className="relative mt-5 text-left">
        <h3 className="text-[17px] font-semibold tracking-tight text-bone transition-colors group-hover:text-white">
          {community.name}
        </h3>
        <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-white/45">{community.tagline}</p>
      </button>

      <div className="relative mt-auto flex items-center justify-between pt-6">
        <div className="flex items-center gap-4 font-mono text-[10px] text-white/35">
          <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {formatCount(community.members)}</span>
          <span className="flex items-center gap-1"><MessageSquare className="h-3 w-3" /> {community.posts}</span>
        </div>
        <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/25">
          {community.campus}
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white/60" />
        </span>
      </div>
    </article>
  );
}
