import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Flag,
  FolderKanban,
  Heart,
  MoreHorizontal,
  Search,
  Sparkles,
  Star,
  ThumbsDown,
  Trash2,
  X,
} from 'lucide-react';
import { PageHead, StatCard, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Modal from '../../components/ui/Modal';
import Tabs from '../../components/ui/Tabs';
import ProjectArt from '../../components/visuals/ProjectArt';
import { adminProjects, projectCategories, projects } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const statusTone = {
  Live: 'positive',
  'In review': 'warning',
  Flagged: 'danger',
};

export default function AdminProjects() {
  const { toast } = useApp();
  const [items, setItems] = useState(adminProjects);
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [menuFor, setMenuFor] = useState(null);
  const [review, setReview] = useState(null);
  const [rejectOpen, setRejectOpen] = useState(null);
  const [note, setNote] = useState('');
  const [featured, setFeatured] = useState(['Atlas', 'Loop', 'Pulse']);

  const visible = useMemo(
    () =>
      items.filter((project) => {
        const matchTab = tab === 'all' || project.status === tab;
        const matchQuery =
          !query.trim() ||
          project.name.toLowerCase().includes(query.toLowerCase()) ||
          project.author.toLowerCase().includes(query.toLowerCase());
        const matchCategory = category === 'All' || project.category === category;
        return matchTab && matchQuery && matchCategory;
      }),
    [items, tab, query, category],
  );

  const counts = {
    live: items.filter((item) => item.status === 'Live').length,
    review: items.filter((item) => item.status === 'In review').length,
    flagged: items.filter((item) => item.status === 'Flagged').length,
    featured: featured.length,
  };

  const setStatus = (project, status) => {
    setItems((current) => current.map((item) => (item.id === project.id ? { ...item, status, flag: status === 'Flagged' } : item)));
    setReview(null);
    setRejectOpen(null);
    setNote('');
    toast(status === 'Live' ? `${project.name} approved and published` : status === 'Flagged' ? `${project.name} flagged for review` : `${project.name} returned to the author`, status === 'Live' ? 'success' : 'info');
  };

  const toggleFeatured = (project) => {
    setFeatured((current) => (current.includes(project.name) ? current.filter((name) => name !== project.name) : [...current, project.name]));
    setMenuFor(null);
    toast(featured.includes(project.name) ? `${project.name} removed from featured` : `${project.name} featured on the homepage`);
  };

  const removeProject = (project) => {
    setItems((current) => current.filter((item) => item.id !== project.id));
    setMenuFor(null);
    toast(`${project.name} removed from the gallery (demo)`, 'info');
  };

  const reviewProjectData = review ? projects.find((project) => project.title === review.name) : null;

  return (
    <div className="pb-4" onClick={() => menuFor && setMenuFor(null)}>
      <PageHead
        eyebrow="Gallery · project approvals"
        title={<>What represents the <span className="text-orange">network.</span></>}
        description="Approve work that is specific and verifiable. Flag claims that over-promise. Feature the projects students should study."
        actions={
          <>
            <Button variant="ghost" size="sm" icon="up" onClick={() => toast('Gallery export is simulated in this demo', 'info')}>Export gallery</Button>
            <Button size="sm" icon="arrow" to="/projects">View public gallery</Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FolderKanban} label="Projects live" value="942" delta={16} note={`${counts.review} in review`} trend={[18, 21, 24, 27, 31, 35, 39]} tone="orange" />
        <StatCard icon={Clock} label="Awaiting review" value={String(counts.review)} note="median wait 1.4 days" tone="amber" />
        <StatCard icon={Star} label="Featured" value={String(counts.featured)} note="homepage rotation" tone="violet" />
        <StatCard icon={Flag} label="Flagged" value={String(counts.flagged)} note="needs a decision" tone="teal" />
      </div>

      <div className="mt-3 flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          tabs={[
            { value: 'all', label: 'All', count: items.length },
            { value: 'Live', label: 'Live', count: counts.live },
            { value: 'In review', label: 'In review', count: counts.review },
            { value: 'Flagged', label: 'Flagged', count: counts.flagged },
          ]}
          value={tab}
          onChange={setTab}
          size="sm"
          className="lg:max-w-xl"
        />
        <div className="flex items-center gap-1.5">
          <div className="flex h-9 min-w-[150px] flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 sm:flex-none">
            <Search className="h-3.5 w-3.5 text-white/25" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search projects" className="w-full bg-transparent text-[11.5px] text-white/75 placeholder:text-white/25" />
            {query && <button type="button" onClick={() => setQuery('')} className="text-white/25 hover:text-white" aria-label="Clear search"><X className="h-3 w-3" /></button>}
          </div>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-9 rounded-full border border-white/10 bg-[#0d0d11] px-3 text-[10.5px] text-white/50">
            {projectCategories.map((item) => <option key={item} value={item}>{item}</option>)}
          </select>
        </div>
      </div>

      <div className="mt-3 overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900">
        <div className="hidden grid-cols-[1.8fr_0.8fr_0.7fr_0.6fr_0.7fr_0.6fr_32px] items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 font-mono text-[8px] uppercase tracking-wider text-white/25 lg:grid">
          <span>Project</span><span>Author</span><span>Category</span><span>Likes</span><span>Submitted</span><span>Status</span><span />
        </div>
        <div className="divide-y divide-white/[0.05]">
          {visible.map((project) => {
            const preview = projects.find((item) => item.title === project.name);
            const isFeatured = featured.includes(project.name);
            return (
              <div key={project.id} className={cn('grid grid-cols-[1fr_32px] items-center gap-2 px-4 py-3 transition-colors hover:bg-white/[0.02] lg:grid-cols-[1.8fr_0.8fr_0.7fr_0.6fr_0.7fr_0.6fr_32px]', project.status === 'Flagged' && 'bg-orange/[0.02]')}>
                <button type="button" onClick={() => setReview(project)} className="flex min-w-0 items-center gap-2.5 text-left">
                  <div className="w-10 shrink-0 overflow-hidden rounded-md border border-white/[0.07]">
                    {preview ? <ProjectArt variant={preview.variant} hue={preview.hue} compact className="aspect-[16/10]" /> : <div className="aspect-[16/10] bg-white/[0.04]" />}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="truncate text-[11.5px] font-medium text-white/70 hover:text-orange">{project.name}</p>
                      {isFeatured && <Star className="h-3 w-3 shrink-0 fill-current text-[#ffc85c]" />}
                      {project.flag && <Flag className="h-3 w-3 shrink-0 text-orange" />}
                    </div>
                    <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25 lg:hidden">{project.author} · {project.category} · {project.status}</p>
                    <p className="hidden truncate font-mono text-[8px] uppercase tracking-wider text-white/20 lg:block">studenthub.app/{project.name.toLowerCase().replace(/\s+/g, '-')}</p>
                  </div>
                </button>
                <span className="hidden truncate text-[10.5px] text-white/40 lg:block">{project.author}</span>
                <span className="hidden lg:block"><span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/35">{project.category}</span></span>
                <span className="hidden font-mono text-[9px] text-white/40 lg:block">{formatCount(project.likes)}</span>
                <span className="hidden font-mono text-[8.5px] text-white/30 lg:block">{project.submitted}</span>
                <span className="hidden lg:block"><StatusPill tone={statusTone[project.status]}>{project.status.toLowerCase()}</StatusPill></span>

                <div className="relative justify-self-end">
                  <button type="button" onClick={(event) => { event.stopPropagation(); setMenuFor((current) => (current === project.id ? null : project.id)); }} className="grid h-7 w-7 place-items-center rounded-lg text-white/30 transition-colors hover:bg-white/5 hover:text-white" aria-label={`Actions for ${project.name}`}>
                    <MoreHorizontal className="h-3.5 w-3.5" />
                  </button>
                  {menuFor === project.id && (
                    <div className="absolute right-0 top-full z-20 mt-1 w-44 overflow-hidden rounded-xl border border-white/10 bg-ink-900 p-1 shadow-lift" onClick={(event) => event.stopPropagation()}>
                      <button type="button" onClick={() => { setReview(project); setMenuFor(null); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/60 hover:bg-white/5 hover:text-white"><Eye className="h-3 w-3" /> Review project</button>
                      <button type="button" onClick={() => toggleFeatured(project)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/60 hover:bg-white/5 hover:text-white"><Star className="h-3 w-3" /> {isFeatured ? 'Unfeature' : 'Feature on home'}</button>
                      {project.status !== 'Live' && (
                        <button type="button" onClick={() => setStatus(project, 'Live')} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-teal hover:bg-teal/10"><CheckCircle2 className="h-3 w-3" /> Approve & publish</button>
                      )}
                      {project.status === 'Live' && (
                        <button type="button" onClick={() => setStatus(project, 'Flagged')} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-[#ffc85c] hover:bg-[#ffc85c]/10"><Flag className="h-3 w-3" /> Flag for review</button>
                      )}
                      <div className="my-1 h-px bg-white/[0.07]" />
                      <button type="button" onClick={() => removeProject(project)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-orange/80 hover:bg-orange/10"><Trash2 className="h-3 w-3" /> Remove</button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {visible.length === 0 && (
          <div className="px-6 py-14 text-center">
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] text-white/30"><FolderKanban className="h-5 w-5" /></span>
            <p className="mt-3 text-[12px] font-semibold text-white/60">No projects match this view</p>
            <button type="button" onClick={() => { setTab('all'); setQuery(''); setCategory('All'); }} className="mt-2 font-mono text-[8.5px] uppercase tracking-wider text-orange hover:text-orange-300">Clear filters</button>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3">
          <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{visible.length} of {items.length} seeded submissions</p>
          <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">Reviews are demo actions</p>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/[0.07] bg-ink-900 p-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-orange/70" />
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">Approval checklist</p>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            {[
              'Working demo or clear screenshots',
              'Repository or evidence link',
              'Honest description of limits',
              'No academic-integrity risk',
              'Correct category and tags',
              'Author identity verified',
            ].map((item) => (
              <div key={item} className="flex items-start gap-2 text-[10px] text-white/35">
                <Check className="mt-0.5 h-3 w-3 shrink-0 text-teal/60" /> {item}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[#ffc85c]/15 bg-[#ffc85c]/[0.03] p-4">
          <div className="flex items-center gap-2">
            <Flag className="h-3.5 w-3.5 text-[#ffc85c]" />
            <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-[#ffc85c]">Reviewer note</p>
          </div>
          <p className="mt-2 text-[10.5px] leading-relaxed text-white/35">
            “CryptoSignal Pro” has been flagged twice for claiming guaranteed returns. The author has not supplied a working demo. This is a high-risk approval even if the code is technically real.
          </p>
          <button type="button" onClick={() => { const flagged = items.find((item) => item.flag); if (flagged) setReview(flagged); }} className="mt-3 flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-[#ffc85c]/80 hover:text-[#ffc85c]">
            Open flagged project <ArrowUpRight className="h-3 w-3" />
          </button>
        </div>
      </div>

      <Modal open={Boolean(review)} onClose={() => setReview(null)} title="Review project" description="Approve, reject, or flag with a written reason." size="lg">
        {review && (
          <div className="p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="overflow-hidden rounded-xl border border-white/[0.07]">
                {reviewProjectData ? <ProjectArt variant={reviewProjectData.variant} hue={reviewProjectData.hue} compact className="aspect-[16/10]" /> : <div className="aspect-[16/10] bg-white/[0.04]" />}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[18px] font-semibold text-bone">{review.name}</h3>
                  <StatusPill tone={statusTone[review.status]}>{review.status.toLowerCase()}</StatusPill>
                </div>
                <p className="mt-1 font-mono text-[8.5px] uppercase tracking-wider text-white/30">{review.category} · submitted {review.submitted}</p>
                <div className="mt-3 flex items-center gap-2.5">
                  <Avatar name={review.author} size={30} />
                  <div>
                    <p className="text-[11px] font-medium text-white/65">{review.author}</p>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Student builder · verified</p>
                  </div>
                </div>
                <p className="mt-3 text-[11.5px] leading-relaxed text-white/45">
                  {reviewProjectData?.description || 'The author has not added a public description. Request one before publishing.'}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(reviewProjectData?.tech || ['Unspecified']).map((tech) => (
                    <span key={tech} className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/35">{tech}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {[
                ['Likes', formatCount(review.likes)],
                ['Live demo', reviewProjectData?.live ? 'provided' : 'missing'],
                ['Repository', reviewProjectData?.github ? 'provided' : 'missing'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
                  <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">{label}</p>
                  <p className={cn('mt-0.5 text-[10.5px]', value === 'missing' ? 'text-orange/80' : 'text-white/55')}>{value}</p>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
              <div className="flex items-center gap-1.5">
                <Eye className="h-3 w-3 text-white/25" />
                <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Approval checklist</p>
              </div>
              <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                {['Description is specific', 'Working demo linked', 'Limits are stated', 'No integrity risk'].map((item) => (
                  <div key={item} className="flex items-center gap-1.5 text-[10px] text-white/40">
                    <Check className="h-2.5 w-2.5 text-teal/60" /> {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2 border-t border-white/[0.07] pt-4 sm:flex-row sm:items-center sm:justify-between">
              <button type="button" onClick={() => setReview(null)} className="font-mono text-[8px] uppercase tracking-wider text-white/30 hover:text-white">Close</button>
              <div className="flex flex-wrap gap-2">
                <Button variant="ghost" size="sm" icon={false} onClick={() => setRejectOpen(review)}>Return to author</Button>
                <Button variant="ghost" size="sm" icon={false} onClick={() => toggleFeatured(review)}><Star className="h-3 w-3" /> {featured.includes(review.name) ? 'Unfeature' : 'Feature'}</Button>
                <Button size="sm" icon={false} onClick={() => setStatus(review, 'Live')}>Approve & publish</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={Boolean(rejectOpen)} onClose={() => setRejectOpen(null)} title="Return to author" description="Specific feedback gets better revisions." size="sm">
        <div className="p-5">
          <textarea
            value={note}
            onChange={(event) => setNote(event.target.value)}
            rows={4}
            placeholder="What needs to change before this can be published?"
            className="field resize-none leading-relaxed"
            autoFocus
          />
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['Add a working demo link', 'Describe limitations honestly', 'Add repository access', 'Clarify claims'].map((item) => (
              <button key={item} type="button" onClick={() => setNote((current) => `${current}${current ? ' ' : ''}${item}.`)} className="rounded-full border border-white/10 px-2 py-1 font-mono text-[7.5px] uppercase tracking-wider text-white/30 hover:text-white">
                + {item}
              </button>
            ))}
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={false} onClick={() => setRejectOpen(null)}>Cancel</Button>
            <Button size="sm" icon={false} disabled={!note.trim()} onClick={() => setStatus(rejectOpen, 'In review')}>Send feedback</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
