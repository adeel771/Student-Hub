import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Command, CornerDownLeft, Hash, Search, UserRound, X } from 'lucide-react';
import { communities, ideas, people, projects } from '../../lib/data';
import { cn } from '../../lib/utils';

const quickLinks = [
  { label: 'Explore the network', to: '/explore', hint: 'Discover' },
  { label: 'Generate an idea with AI', to: '/ai-lab', hint: 'AI Lab' },
  { label: 'Browse FYP projects', to: '/fyp', hint: 'FYP' },
  { label: 'Open your dashboard', to: '/dashboard', hint: 'Student' },
];

function useResults(query) {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return { ideas: [], projects: [], communities: [], people: [], quick: quickLinks };
    return {
      ideas: ideas.filter((i) => `${i.title} ${i.category} ${i.tags.join(' ')}`.toLowerCase().includes(q)).slice(0, 3),
      projects: projects.filter((p) => `${p.title} ${p.subtitle} ${p.tech.join(' ')}`.toLowerCase().includes(q)).slice(0, 3),
      communities: communities.filter((c) => `${c.name} ${c.tagline}`.toLowerCase().includes(q)).slice(0, 2),
      people: people.filter((p) => `${p.name} ${p.school} ${p.skills.join(' ')}`.toLowerCase().includes(q)).slice(0, 3),
      quick: [],
    };
  }, [query]);
}

const groupIcon = {
  Ideas: Hash,
  Projects: ArrowUpRight,
  Communities: Hash,
  Builders: UserRound,
};

export default function SearchPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const results = useResults(query);

  const flat = useMemo(
    () => [
      ...results.quick.map((r) => ({ label: r.label, to: r.to, kind: 'Quick' })),
      ...results.ideas.map((r) => ({ label: r.title, to: '/ideas', kind: 'Idea' })),
      ...results.projects.map((r) => ({ label: r.title, to: '/projects', kind: 'Project' })),
      ...results.communities.map((r) => ({ label: r.name, to: '/community', kind: 'Community' })),
      ...results.people.map((r) => ({ label: r.name, to: '/leaderboard', kind: 'Builder' })),
    ],
    [results],
  );

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'Enter' && flat[0]) {
        navigate(flat[0].to);
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    window.__lenis?.stop();
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      window.__lenis?.start();
    };
  }, [open, onClose, flat, navigate]);

  const go = (to) => {
    navigate(to);
    onClose();
  };

  const total = results.ideas.length + results.projects.length + results.communities.length + results.people.length;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[95] flex items-start justify-center px-4 pt-[12vh] sm:pt-[16vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.99 }}
            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            className="relative z-10 w-full max-w-2xl overflow-hidden rounded-2xl border border-white/12 bg-ink-900/95 shadow-lift backdrop-blur-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-orange" />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search ideas, projects, communities, builders…"
                className="w-full bg-transparent text-[15px] text-bone placeholder:text-white/30"
              />
              <button
                type="button"
                onClick={onClose}
                className="rounded-md border border-white/10 px-1.5 py-1 font-mono text-[10px] text-white/40 hover:text-white"
              >
                ESC
              </button>
            </div>

            <div data-lenis-prevent className="max-h-[58vh] overflow-y-auto p-2.5">
              {!query && (
                <>
                  <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">Jump to</p>
                  {results.quick.map((item) => (
                    <button
                      key={item.to}
                      type="button"
                      onClick={() => go(item.to)}
                      className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/[0.05]"
                    >
                      <span className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.03] text-white/40 transition-colors group-hover:border-orange/40 group-hover:text-orange">
                        <Command className="h-3.5 w-3.5" />
                      </span>
                      <span className="flex-1 text-[13.5px] text-white/75 group-hover:text-white">{item.label}</span>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-white/25">{item.hint}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-white/20" />
                    </button>
                  ))}
                  <div className="mx-3 my-2 h-px bg-white/[0.06]" />
                  <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">Try</p>
                  <div className="flex flex-wrap gap-1.5 px-3 pb-2">
                    {['AI agents', 'climate', 'FYP', 'design', 'accessibility'].map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => setQuery(term)}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/50 transition-colors hover:border-white/25 hover:text-white"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {query && total === 0 && (
                <div className="px-4 py-14 text-center">
                  <p className="text-[14px] text-white/55">No results for “{query}”.</p>
                  <p className="mt-1 text-[12px] text-white/30">Try an idea, a project name, or a builder.</p>
                </div>
              )}

              {query && total > 0 && (
                <div className="space-y-1">
                  {[
                    ['Ideas', results.ideas, (r) => r.title, '/ideas', (r) => r.category],
                    ['Projects', results.projects, (r) => `${r.title} — ${r.subtitle}`, '/projects', (r) => r.author],
                    ['Communities', results.communities, (r) => r.name, '/community', (r) => `${r.members.toLocaleString()} members`],
                    ['Builders', results.people, (r) => r.name, '/leaderboard', (r) => r.school],
                  ].map(([label, rows, getLabel, to, getMeta]) =>
                    rows.length > 0 ? (
                      <div key={label}>
                        <p className="px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">{label}</p>
                        {rows.map((row) => {
                          const Icon = groupIcon[label] || Hash;
                          return (
                            <button
                              key={row.id}
                              type="button"
                              onClick={() => go(to)}
                              className="group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-colors hover:bg-white/[0.05]"
                            >
                              <span className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-white/[0.03] text-white/40 group-hover:text-orange">
                                <Icon className="h-3.5 w-3.5" />
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[13.5px] text-white/75 group-hover:text-white">
                                {getLabel(row)}
                              </span>
                              <span className="shrink-0 font-mono text-[9px] uppercase tracking-wider text-white/25">
                                {getMeta(row)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : null,
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.08] px-4 py-2.5 text-white/25">
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em]">
                <CornerDownLeft className="h-3 w-3" /> open first result
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em]">
                <X className="h-3 w-3" /> esc to close
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
