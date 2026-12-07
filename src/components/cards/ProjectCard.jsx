import { Heart, Bookmark, ArrowUpRight, Eye, MessageCircle } from 'lucide-react';
import ProjectArt from '../visuals/ProjectArt';
import Avatar from '../ui/Avatar';
import { cn, formatCount, toneFor } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

export default function ProjectCard({ project, onOpen, className, compact = false, index }) {
  const { likedProjects, toggleLikeProject, savedProjects, toggleSaveProject } = useApp();
  const liked = likedProjects.includes(project.id);
  const saved = savedProjects.includes(project.id);

  return (
    <article
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:shadow-lift',
        className,
      )}
    >
      <button
        type="button"
        onClick={() => onOpen?.(project)}
        className="text-left"
        aria-label={`Open project ${project.title}`}
      >
        <div className="relative overflow-hidden">
          <ProjectArt
            variant={project.variant}
            hue={project.hue}
            compact={compact}
            className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.035]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-70" />
          {project.award && (
            <span className="absolute left-3.5 top-3.5 z-10 inline-flex items-center gap-1.5 rounded-full bg-orange px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-ink-950">
              <span className="h-1 w-1 rounded-full bg-ink-950" />
              {project.award}
            </span>
          )}
          <div className="absolute right-3.5 top-3.5 z-10 flex gap-1.5">
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full border bg-black/55 px-2 py-1 font-mono text-[9px] uppercase tracking-wider backdrop-blur',
                toneFor(project.category),
              )}
            >
              {project.category}
            </span>
          </div>
          <div className="absolute bottom-3 left-4 z-10 flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
            <span>{String((index ?? 0) + 1).padStart(2, '0')}</span>
            <span className="h-px w-5 bg-white/30" />
            <span>{project.tech?.[0] || 'Product'}</span>
          </div>
        </div>

        <div className={cn('px-5 pb-4 pt-4', compact && 'px-4')}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-[19px] font-semibold leading-tight tracking-tight text-bone transition-colors group-hover:text-orange">
                {project.title}
              </h3>
              <p className="mt-1 text-[12.5px] text-white/45">{project.subtitle}</p>
            </div>
            <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-white/10 text-white/40 transition-all duration-300 group-hover:border-orange group-hover:bg-orange group-hover:text-ink-950">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>

      <div className={cn('mt-auto flex items-center justify-between border-t border-white/[0.06] px-5 py-3', compact && 'px-4')}>
        <div className="flex items-center gap-2.5">
          <Avatar name={project.author} size={26} />
          <div className="leading-none">
            <p className="text-[11.5px] font-medium text-white/70">{project.author}</p>
            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-white/25">Builder</p>
          </div>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            onClick={() => toggleLikeProject(project.id)}
            className={cn(
              'flex items-center gap-1 rounded-full px-2 py-1.5 text-[11px] transition-colors',
              liked ? 'text-orange' : 'text-white/40 hover:text-white',
            )}
            aria-label="Like project"
          >
            <Heart className={cn('h-3.5 w-3.5', liked && 'fill-current')} />
            {formatCount(project.likes + (liked ? 1 : 0))}
          </button>
          <span className="hidden items-center gap-1 px-1.5 text-[11px] text-white/30 sm:flex">
            <MessageCircle className="h-3.5 w-3.5" /> {project.comments}
          </span>
          <button
            type="button"
            onClick={() => toggleSaveProject(project.id)}
            className={cn(
              'rounded-full p-1.5 transition-colors',
              saved ? 'text-teal' : 'text-white/40 hover:text-white',
            )}
            aria-label="Save project"
          >
            <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProjectRow({ project, onOpen }) {
  return (
    <button
      type="button"
      onClick={() => onOpen?.(project)}
      className="group flex w-full items-center gap-4 border-b border-white/[0.07] px-2 py-4 text-left transition-colors hover:bg-white/[0.02]"
    >
      <div className="w-16 shrink-0 overflow-hidden rounded-md sm:w-24">
        <ProjectArt variant={project.variant} hue={project.hue} compact className="aspect-[16/10]" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[13.5px] font-semibold text-white/90 transition-colors group-hover:text-orange">{project.title}</p>
        <p className="mt-0.5 truncate text-[11.5px] text-white/40">{project.subtitle}</p>
      </div>
      <div className="hidden items-center gap-4 font-mono text-[10px] text-white/35 sm:flex">
        <span className="flex items-center gap-1"><Heart className="h-3 w-3" /> {formatCount(project.likes)}</span>
        <span className="flex items-center gap-1"><Eye className="h-3 w-3" /> {formatCount(project.views)}</span>
      </div>
      <ArrowUpRight className="h-4 w-4 shrink-0 text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:text-orange" />
    </button>
  );
}
