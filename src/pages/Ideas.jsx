import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Flame,
  Lightbulb,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { PageHero } from '../components/ui/Bits';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import Modal from '../components/ui/Modal';
import IdeaCard from '../components/cards/IdeaCard';
import Avatar from '../components/ui/Avatar';
import { IdeaDetailModal } from '../components/app/DetailModals';
import { ideaCategories, ideas as seedIdeas } from '../lib/data';
import { cn, formatCount } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { Reveal } from '../components/ui/Motion';

const stages = ['Idea', 'Validating', 'Prototype', 'Research'];

export default function Ideas() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('Trending');
  const [created, setCreated] = useState([]);
  const [selected, setSelected] = useState(null);
  const [publishOpen, setPublishOpen] = useState(false);
  const [form, setForm] = useState({ title: '', summary: '', category: 'AI', stage: 'Idea', tags: '' });
  const { toast } = useApp();

  const allIdeas = [...created, ...seedIdeas];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const rows = allIdeas.filter(
      (idea) =>
        (category === 'All' || idea.category === category) &&
        (!q || `${idea.title} ${idea.summary} ${idea.tags.join(' ')} ${idea.author}`.toLowerCase().includes(q)),
    );
    if (sort === 'Newest') return [...rows].sort((a, b) => a.days - b.days);
    if (sort === 'Top score') return [...rows].sort((a, b) => b.score - a.score);
    return [...rows].sort((a, b) => b.votes - a.votes);
  }, [allIdeas, category, query, sort]);

  const featured = filtered[0];

  const publish = (event) => {
    event.preventDefault();
    if (!form.title.trim() || !form.summary.trim()) return;
    const idea = {
      id: `i-${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      summary: form.summary.trim(),
      author: 'Aarav Mehta',
      authorId: 'p1',
      score: 72,
      votes: 1,
      comments: 0,
      stage: form.stage,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 3),
      days: 0,
      mine: true,
    };
    setCreated((current) => [idea, ...current]);
    setPublishOpen(false);
    setForm({ title: '', summary: '', category: 'AI', stage: 'Idea', tags: '' });
    toast('Idea published to the network');
  };

  return (
    <>
      <PageHero
        eyebrow="The idea board"
        index="03"
        title={[
          { text: 'Every big project' },
          { text: 'starts as a messy idea.', className: 'text-orange' },
        ]}
        description="Post the problem you keep noticing. The network will help you sharpen it, find the gaps, and decide whether it is worth building."
        actions={
          <>
            <Button onClick={() => setPublishOpen(true)} icon="plus" iconPosition="left">Publish an idea</Button>
            <Button to="/ai-lab" variant="ghost" icon="arrow">Not sure? Ask AI first</Button>
          </>
        }
        meta={[
          { value: '3,280', label: 'ideas published' },
          { value: '842', label: 'this month' },
          { value: '96', label: 'avg. top score' },
          { value: '38', label: 'countries' },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-ink-900/70 p-3 backdrop-blur sm:p-4 lg:flex-row lg:items-center">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-orange" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the idea board…"
                className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
              <Tabs
                tabs={['All', 'AI', 'Climate', 'Health', 'EdTech']}
                value={category}
                onChange={setCategory}
                size="sm"
                className="w-fit shrink-0"
              />
              <div className="relative shrink-0">
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                  className="appearance-none rounded-full border border-white/10 bg-white/[0.03] py-2.5 pl-3.5 pr-8 text-[11.5px] text-white/55"
                >
                  {['Trending', 'Newest', 'Top score'].map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 top-1/2 h-3 w-3 -translate-y-1/2 text-white/30" />
              </div>
            </div>
          </Reveal>

          {featured && (
            <Reveal delay={0.1} className="mt-6 overflow-hidden rounded-2xl border border-orange/20 bg-gradient-to-br from-orange/[0.1] via-ink-900 to-ink-900">
              <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="flex items-center gap-1.5 rounded-full bg-orange px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.14em] text-ink-950">
                      <Flame className="h-3 w-3" /> Top signal this week
                    </span>
                    <span className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-wider text-white/45">
                      {featured.category} · {featured.stage}
                    </span>
                  </div>
                  <button type="button" onClick={() => setSelected(featured)} className="mt-4 block text-left">
                    <h2 className="text-[clamp(1.6rem,3.4vw,2.5rem)] font-semibold leading-tight tracking-tight hover:text-orange">
                      {featured.title}
                    </h2>
                  </button>
                  <p className="mt-2 max-w-2xl text-[13px] leading-relaxed text-white/45">{featured.summary}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => setSelected(featured)}
                      className="inline-flex items-center gap-2 rounded-full bg-bone px-4 py-2.5 text-[12px] font-semibold text-ink-950 transition-colors hover:bg-white"
                    >
                      Read the full idea <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                    <div className="flex items-center gap-2">
                      <Avatar name={featured.author} size={26} />
                      <span className="text-[11px] text-white/45">{featured.author}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-6 border-t border-white/10 pt-5 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Signal score</p>
                    <p className="mt-1 font-mono text-[44px] leading-none text-orange">{featured.score}</p>
                    <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">out of 100</p>
                  </div>
                  <div className="space-y-2 text-right">
                    <p className="font-mono text-[11px] text-white/55">{formatCount(featured.votes)} upvotes</p>
                    <p className="font-mono text-[11px] text-white/55">{featured.comments} comments</p>
                    <p className="flex items-center justify-end gap-1 font-mono text-[9px] uppercase tracking-wider text-teal">
                      <TrendingUp className="h-3 w-3" /> rising
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          )}

          <div className="mt-6 flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
              {filtered.length} ideas · {category === 'All' ? 'all categories' : category}
            </p>
            <p className="hidden font-mono text-[9px] uppercase tracking-wider text-white/25 sm:block">
              Sorted by {sort.toLowerCase()}
            </p>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((idea, index) => (
              <IdeaCard key={idea.id} idea={idea} index={index} onOpen={setSelected} />
            ))}
            <button
              type="button"
              onClick={() => setPublishOpen(true)}
              className="group flex min-h-[280px] flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-6 text-center transition-colors hover:border-orange/40 hover:bg-orange/[0.03]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/40 transition-all group-hover:border-orange group-hover:text-orange">
                <Plus className="h-5 w-5" />
              </span>
              <span className="text-[14px] font-semibold text-white/60">Add your idea</span>
              <span className="max-w-[24ch] text-[11.5px] leading-relaxed text-white/30">
                A rough paragraph is enough to start. You can refine it after feedback.
              </span>
            </button>
          </div>

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/15 py-20 text-center">
              <Lightbulb className="mx-auto h-6 w-6 text-white/20" />
              <p className="mt-3 text-[14px] text-white/50">Nothing matches that yet.</p>
              <p className="mt-1 text-[12px] text-white/30">Try a different category, or publish the idea yourself.</p>
              <Button onClick={() => setPublishOpen(true)} size="sm" className="mt-4">Publish an idea</Button>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-white/[0.07] bg-[#080b09] py-14">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            ['01', 'Write the problem, not the product', 'The strongest ideas here describe a real frustration in one sentence.'],
            ['02', 'Let the community poke holes', 'Comments are for risks and questions, not applause. That is the point.'],
            ['03', 'Turn the best ideas into projects', 'When the signal is strong, create a project and invite the people who helped.'],
          ].map(([number, title, desc]) => (
            <div key={number} className="flex gap-4">
              <span className="font-mono text-[11px] text-teal/60">{number}</span>
              <div>
                <p className="text-[13px] font-semibold text-white/70">{title}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-white/35">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Modal
        open={publishOpen}
        onClose={() => setPublishOpen(false)}
        title="Publish an idea"
        description="This is stored in local demo state. No backend yet."
      >
        <form onSubmit={publish} className="space-y-4 p-5 sm:p-6">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Idea title</span>
            <input
              value={form.title}
              onChange={(event) => setForm({ ...form, title: event.target.value })}
              placeholder="e.g. A shared lab equipment network for campuses"
              className="field"
              required
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">The problem</span>
            <textarea
              value={form.summary}
              onChange={(event) => setForm({ ...form, summary: event.target.value })}
              rows={4}
              placeholder="Describe who has this problem and what happens today."
              className="field resize-none"
              required
            />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Category</span>
              <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="field appearance-none bg-ink-850">
                {ideaCategories.filter((c) => c !== 'All').map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Stage</span>
              <select value={form.stage} onChange={(event) => setForm({ ...form, stage: event.target.value })} className="field appearance-none bg-ink-850">
                {stages.map((option) => (
                  <option key={option} value={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Tags (comma separated)</span>
            <input
              value={form.tags}
              onChange={(event) => setForm({ ...form, tags: event.target.value })}
              placeholder="AI, campus, marketplace"
              className="field"
            />
          </label>

          <div className="flex items-center justify-between gap-3 rounded-xl border border-teal/15 bg-teal/[0.04] p-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-teal" />
              <p className="text-[11px] text-white/45">Need a sharper framing? Generate one with AI.</p>
            </div>
            <button
              type="button"
              onClick={() => {
                setForm((current) => ({
                  ...current,
                  title: current.title || 'A trust layer for student-to-student equipment lending',
                  summary:
                    current.summary ||
                    'Students need short-term access to expensive lab equipment, while departments sit on idle inventory. A verified, insured lending layer could unlock both sides without new purchases.',
                  tags: current.tags || 'hardware, sharing, trust',
                }));
                toast('AI suggestion inserted — edit it freely', 'info');
              }}
              className="shrink-0 rounded-full border border-teal/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-teal"
            >
              Assist
            </button>
          </div>

          <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">No backend · demo persists in memory</p>
            <Button type="submit" size="sm" icon={false}>Publish idea</Button>
          </div>
        </form>
      </Modal>

      <IdeaDetailModal idea={selected} onClose={() => setSelected(null)} />
    </>
  );
}
