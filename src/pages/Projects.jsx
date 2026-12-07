import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  Filter,
  GitBranch,
  Heart,
  Plus,
  Search,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { PageHero } from '../components/ui/Bits';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import ProjectCard from '../components/cards/ProjectCard';
import ProjectArt from '../components/visuals/ProjectArt';
import Avatar, { AvatarStack } from '../components/ui/Avatar';
import { ProjectDetailModal } from '../components/app/DetailModals';
import { projectCategories, projects as seedProjects } from '../lib/data';
import { cn, formatCount, toneFor } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { Reveal } from '../components/ui/Motion';

const sorts = ['Trending', 'Most liked', 'Newest'];

export default function Projects() {
  const [projects, setProjects] = useState(seedProjects);
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Trending');
  const [selected, setSelected] = useState(null);
  const [submitOpen, setSubmitOpen] = useState(false);
  const [form, setForm] = useState({ title: '', subtitle: '', category: 'AI', live: '', github: '', description: '' });
  const { toast, likedProjects, toggleLikeProject, savedProjects, toggleSaveProject } = useApp();

  const featured = projects[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = projects.filter(
      (project) =>
        (category === 'All' || project.category === category) &&
        (!q || `${project.title} ${project.subtitle} ${project.tech.join(' ')} ${project.author}`.toLowerCase().includes(q)),
    );
    if (sort === 'Most liked') return [...rows].sort((a, b) => b.likes - a.likes);
    if (sort === 'Newest') return [...rows].reverse();
    return rows;
  }, [category, projects, query, sort]);

  const submit = (event) => {
    event.preventDefault();
    if (!form.title.trim()) return;
    const project = {
      id: `pr-${Date.now()}`,
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || 'A new student project',
      description: form.description.trim() || 'Description coming soon. Submitted through the Student Hub project form.',
      author: 'Aarav Mehta',
      authorId: 'p1',
      category: form.category,
      tech: ['React', 'Tailwind'],
      likes: 0,
      views: 0,
      comments: 0,
      variant: 'browser',
      hue: 28,
      live: form.live || 'https://example.com',
      github: form.github || 'https://github.com/studenthub-demo',
      team: ['Aarav Mehta'],
      mine: true,
    };
    setProjects((current) => [project, ...current]);
    setSubmitOpen(false);
    setForm({ title: '', subtitle: '', category: 'AI', live: '', github: '', description: '' });
    toast('Project submitted for review (demo)');
  };

  const liked = likedProjects.includes(featured.id);
  const saved = savedProjects.includes(featured.id);

  return (
    <>
      <PageHero
        eyebrow="Project showcase"
        index="05"
        title={[
          { text: 'Proof of work,' },
          { text: 'not promises.', className: 'text-orange' },
        ]}
        description="Live products, public repositories, and the students behind them. This is what a portfolio looks like when it is built in public."
        actions={
          <>
            <Button onClick={() => setSubmitOpen(true)} icon="plus" iconPosition="left">Submit a project</Button>
            <Button to="/fyp" variant="ghost" icon="arrow">Start from an FYP</Button>
          </>
        }
        meta={[
          { value: '940+', label: 'projects shipped' },
          { value: '3.8k', label: 'public repos' },
          { value: '62k', label: 'peer reviews' },
          { value: '74', label: 'countries represented' },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal className="mb-8 overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-900">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
              <div className="relative overflow-hidden">
                <ProjectArt variant={featured.variant} hue={featured.hue} className="h-full min-h-[300px] aspect-auto" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-ink-900/40" />
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-orange px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-ink-950">
                  <Trophy className="h-3 w-3" /> Featured this week
                </span>
              </div>
              <div className="flex flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={cn('rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider', toneFor(featured.category))}>
                    {featured.category}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-wider text-white/30">
                    <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> live
                  </span>
                </div>
                <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-tight">{featured.title}</h2>
                <p className="mt-2 text-[13px] text-white/45">{featured.subtitle}</p>
                <p className="mt-4 text-[12.5px] leading-relaxed text-white/40">{featured.description}</p>

                <div className="mt-5 flex items-center gap-2.5">
                  <AvatarStack names={featured.team} size={28} />
                  <div>
                    <p className="text-[11px] font-medium text-white/60">Built by {featured.team.length} students</p>
                    <p className="font-mono text-[8.5px] uppercase tracking-wider text-white/25">{featured.team.join(' · ')}</p>
                  </div>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
                  <Button onClick={() => setSelected(featured)} size="sm" icon="arrow">View case study</Button>
                  <a
                    href={featured.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-2.5 text-[11px] font-semibold text-white/55 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <ExternalLink className="h-3 w-3" /> Live
                  </a>
                  <a
                    href={featured.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/12 px-3 py-2.5 text-[11px] font-semibold text-white/55 transition-colors hover:border-white/30 hover:text-white"
                  >
                    <GitBranch className="h-3 w-3" /> Code
                  </a>
                  <div className="ml-auto flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => toggleLikeProject(featured.id)}
                      className={cn('rounded-full border p-2 text-[11px] transition-colors', liked ? 'border-orange/30 text-orange' : 'border-white/10 text-white/40 hover:text-white')}
                      aria-label="Like project"
                    >
                      <Heart className={cn('h-3.5 w-3.5', liked && 'fill-current')} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSaveProject(featured.id)}
                      className={cn('rounded-full border p-2 transition-colors', saved ? 'border-teal/30 text-teal' : 'border-white/10 text-white/40 hover:text-white')}
                      aria-label="Save project"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-ink-900/70 p-3 backdrop-blur sm:p-4 lg:flex-row lg:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-orange" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, stacks, builders…"
                className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              />
            </div>
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              <Filter className="mr-1 hidden h-3 w-3 shrink-0 text-white/25 sm:block" />
              {projectCategories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(item)}
                  className={cn(
                    'shrink-0 rounded-full border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider transition-colors',
                    category === item
                      ? 'border-orange/40 bg-orange/10 text-orange'
                      : 'border-white/10 text-white/35 hover:border-white/25 hover:text-white/70',
                  )}
                >
                  {item}
                </button>
              ))}
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="ml-1 shrink-0 appearance-none rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[10px] text-white/45 focus:border-white/25"
              >
                {sorts.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
              {filtered.length} projects {category !== 'All' && `in ${category}`}
            </p>
            <p className="hidden font-mono text-[9px] uppercase tracking-wider text-white/25 sm:block">Sorted by {sort.toLowerCase()}</p>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} onOpen={setSelected} />
            ))}
            <button
              type="button"
              onClick={() => setSubmitOpen(true)}
              className="group flex min-h-[330px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-6 text-center transition-colors hover:border-orange/40 hover:bg-orange/[0.03]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/40 transition-all group-hover:border-orange group-hover:text-orange">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-[14px] font-semibold text-white/60">Submit your project</span>
              <span className="max-w-[26ch] text-[11.5px] leading-relaxed text-white/30">
                Add a live link and a public repo. Documentation optional, working demo strongly encouraged.
              </span>
            </button>
          </div>

          {filtered.length === 0 && (
            <div className="mt-4 rounded-2xl border border-dashed border-white/15 py-20 text-center">
              <p className="text-[14px] text-white/50">No projects match that filter.</p>
              <Button onClick={() => { setCategory('All'); setQuery(''); }} variant="ghost" size="sm" className="mt-4">Clear filters</Button>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-white/[0.07] bg-[#0a0a0c] py-14">
        <div className="container-x grid gap-6 md:grid-cols-4">
          {[
            ['Public by default', 'Every project page can be shared with a recruiter or supervisor.'],
            ['Real usage', 'Views, saves, and feedback are visible — not vanity likes.'],
            ['Team credit', 'Everyone who built the thing is named on the thing.'],
            ['Open source', 'Repos and setup notes are encouraged, not hidden.'],
          ].map(([title, desc], index) => (
            <Reveal key={title} delay={index * 0.06}>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-orange/60">0{index + 1}</p>
              <p className="mt-2 text-[13px] font-semibold text-white/70">{title}</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-white/35">{desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <Modal
        open={submitOpen}
        onClose={() => setSubmitOpen(false)}
        title="Submit a project"
        description="Demo submission — visible immediately in this session."
      >
        <form onSubmit={submit} className="space-y-4 p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Project name</span>
              <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="Atlas" className="field" required />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Category</span>
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="field appearance-none bg-ink-850">
                {projectCategories.filter((c) => c !== 'All').map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">One-line pitch</span>
            <input value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })} placeholder="AI study maps from any lecture" className="field" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Description</span>
            <textarea value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} rows={3} placeholder="What does it do, who uses it, and what did you learn?" className="field resize-none" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Live URL</span>
              <input value={form.live} onChange={(event) => setForm({ ...form, live: event.target.value })} placeholder="https://" className="field" />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">GitHub repository</span>
              <input value={form.github} onChange={(event) => setForm({ ...form, github: event.target.value })} placeholder="https://github.com/" className="field" />
            </label>
          </div>
          <div className="rounded-xl border border-teal/15 bg-teal/[0.04] p-3 text-[11px] leading-relaxed text-white/40">
            <span className="font-semibold text-teal">Submission checklist:</span> working demo link, public repo, and at least one named collaborator. No inflated user numbers.
          </div>
          <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">No file upload yet</p>
            <Button type="submit" size="sm" icon={false}>Submit project</Button>
          </div>
        </form>
      </Modal>

      <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
}
