import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  CloudUpload,
  Eye,
  FileText,
  FolderKanban,
  Heart,
  Image as ImageIcon,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { PageHead, Panel, MiniMeta, StatCard, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Tabs from '../../components/ui/Tabs';
import ProjectArt from '../../components/visuals/ProjectArt';
import { useApp } from '../../context/AppContext';
import { projectCategories, projects } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';

const variantOptions = ['dashboard', 'browser', 'mobile', 'map', 'data', 'chat', 'terminal', 'wireframe'];

const seedWorkspace = [
  { ...projects[0], status: 'Live', progress: 92, visibility: 'Public', updated: '2 hours ago' },
  { ...projects[3], status: 'In review', progress: 64, visibility: 'Public', updated: 'Yesterday' },
  { ...projects[2], status: 'Draft', progress: 38, visibility: 'Private', updated: '3 days ago' },
];

function Field({ label, children, hint }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
        {label}
        {hint && <span className="tracking-wider text-white/20">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

export default function DashboardProjects() {
  const { savedProjects, toggleSaveProject, toast } = useApp();
  const [tab, setTab] = useState('my');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [workspace, setWorkspace] = useState(seedWorkspace);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [menuFor, setMenuFor] = useState(null);
  const [form, setForm] = useState({
    title: '',
    subtitle: '',
    description: '',
    category: 'AI',
    tech: '',
    variant: 'dashboard',
    visibility: 'Public',
    file: '',
  });

  const saved = useMemo(() => projects.filter((project) => savedProjects.includes(project.id)), [savedProjects]);
  const drafts = workspace.filter((project) => project.status === 'Draft');
  const visible = useMemo(() => {
    const base = tab === 'saved' ? saved : tab === 'drafts' ? drafts : workspace;
    return base.filter((project) => {
      const matchQuery =
        !query.trim() ||
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.subtitle.toLowerCase().includes(query.toLowerCase());
      const matchCategory = category === 'All' || project.category === category;
      return matchQuery && matchCategory;
    });
  }, [tab, saved, drafts, workspace, query, category]);

  const openCreate = () => {
    setEditing(null);
    setForm({
      title: '',
      subtitle: '',
      description: '',
      category: 'AI',
      tech: '',
      variant: 'dashboard',
      visibility: 'Public',
      file: '',
    });
    setEditorOpen(true);
  };

  const openEdit = (project) => {
    setEditing(project);
    setForm({
      title: project.title,
      subtitle: project.subtitle,
      description: project.description,
      category: project.category,
      tech: project.tech.join(', '),
      variant: project.variant,
      visibility: project.visibility,
      file: '',
    });
    setEditorOpen(true);
    setMenuFor(null);
  };

  const submitProject = (event) => {
    event.preventDefault();
    if (form.title.trim().length < 2) {
      toast('Give the project a name first', 'info');
      return;
    }
    const tech = form.tech.split(',').map((item) => item.trim()).filter(Boolean);
    if (editing) {
      setWorkspace((current) =>
        current.map((project) =>
          project.id === editing.id
            ? {
                ...project,
                title: form.title.trim(),
                subtitle: form.subtitle.trim() || project.subtitle,
                description: form.description.trim() || project.description,
                category: form.category,
                tech: tech.length ? tech : project.tech,
                variant: form.variant,
                visibility: form.visibility,
                updated: 'just now',
              }
            : project,
        ),
      );
      toast('Project details updated');
    } else {
      const next = {
        ...projects[0],
        id: `mine-${Date.now()}`,
        title: form.title.trim(),
        subtitle: form.subtitle.trim() || 'A new student build in progress',
        description: form.description.trim() || 'No description yet. Add one before publishing.',
        category: form.category,
        tech: tech.length ? tech : ['React'],
        variant: form.variant,
        visibility: form.visibility,
        status: form.visibility === 'Public' ? 'In review' : 'Draft',
        progress: 10,
        likes: 0,
        views: 0,
        comments: 0,
        updated: 'just now',
        author: 'Aarav Mehta',
        hue: 14,
      };
      setWorkspace((current) => [next, ...current]);
      setTab('my');
      toast(form.visibility === 'Public' ? 'Project submitted for review' : 'Draft saved');
    }
    setEditorOpen(false);
  };

  const changeStatus = (project) => {
    setWorkspace((current) =>
      current.map((item) => {
        if (item.id !== project.id) return item;
        const nextStatus = item.status === 'Live' ? 'Draft' : item.status === 'Draft' ? 'In review' : 'Live';
        return { ...item, status: nextStatus, updated: 'just now' };
      }),
    );
    setMenuFor(null);
    toast(project.status === 'Live' ? 'Project unpublished — saved as a draft' : 'Status updated');
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setWorkspace((current) => current.filter((project) => project.id !== deleteTarget.id));
    setDeleteTarget(null);
    toast('Project removed from your workspace', 'info');
  };

  const counts = {
    live: workspace.filter((item) => item.status === 'Live').length,
    review: workspace.filter((item) => item.status === 'In review').length,
    drafts: drafts.length,
  };

  return (
    <div className="pb-4" onClick={() => menuFor && setMenuFor(null)}>
      <PageHead
        eyebrow="Workspace · project shelf"
        title={<>Things you have <span className="text-orange">shipped.</span></>}
        description="Draft, publish, and maintain the public proof of your work. Every project becomes part of your profile trail."
        actions={
          <>
            <Button variant="ghost" size="sm" to="/projects" icon="up">Browse gallery</Button>
            <Button size="sm" icon="plus" iconPosition="left" onClick={openCreate}>New project</Button>
          </>
        }
        meta={
          <>
            <MiniMeta icon={CheckCircle2}><span className="text-white/45">{counts.live} live</span></MiniMeta>
            <MiniMeta icon={FileText}><span className="text-white/45">{counts.review} in review</span></MiniMeta>
            <MiniMeta icon={FolderKanban}><span className="text-white/45">{counts.drafts} drafts</span></MiniMeta>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={FolderKanban} label="Published projects" value={workspace.length} note="across 4 categories" delta={12} trend={[2, 2, 3, 3, 3, 4, 4]} tone="orange" />
        <StatCard icon={Eye} label="Portfolio views" value="32.4k" note="last 30 days" delta={24} trend={[12, 18, 16, 21, 26, 29, 32]} tone="teal" />
        <StatCard icon={Heart} label="Likes earned" value="3,120" note="peer-reviewed" delta={9} trend={[30, 34, 31, 38, 41, 45, 49]} tone="violet" />
        <StatCard icon={Sparkles} label="Feedback received" value="184" note="across 26 threads" delta={6} trend={[10, 12, 15, 14, 18, 21, 23]} tone="amber" />
      </div>

      <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          tabs={[
            { value: 'my', label: 'My work', count: workspace.length },
            { value: 'saved', label: 'Saved', count: saved.length },
            { value: 'drafts', label: 'Drafts', count: drafts.length },
          ]}
          value={tab}
          onChange={setTab}
          size="sm"
          className="lg:max-w-md"
        />
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-9 min-w-[180px] flex-1 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 sm:flex-none">
            <Search className="h-3.5 w-3.5 text-white/25" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects"
              className="w-full bg-transparent text-[11.5px] text-white/75 placeholder:text-white/25"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="text-white/25 hover:text-white">
                <X className="h-3 w-3" />
              </button>
            )}
          </div>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="h-9 rounded-full border border-white/10 bg-[#0d0d11] px-3 text-[11px] text-white/55">
            {projectCategories.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((project) => {
          const isSaved = savedProjects.includes(project.id);
          return (
            <article key={project.id} className="group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 transition-colors hover:border-white/20">
              <div className="relative h-40 overflow-hidden">
                <ProjectArt variant={project.variant} hue={project.hue} compact className="h-full transition-transform duration-700 group-hover:scale-[1.03]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent opacity-80" />
                <div className="absolute left-3 top-3 flex items-center gap-1.5">
                  {tab === 'saved' ? (
                    <StatusPill tone="accent">saved</StatusPill>
                  ) : (
                    <StatusPill tone={project.status === 'Live' ? 'positive' : project.status === 'Draft' ? 'neutral' : 'warning'}>
                      {project.status.toLowerCase()}
                    </StatusPill>
                  )}
                  {project.visibility === 'Private' && <StatusPill tone="neutral">private</StatusPill>}
                </div>
                {tab !== 'saved' && (
                  <div className="absolute right-2 top-2">
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setMenuFor((current) => (current === project.id ? null : project.id));
                      }}
                      className="grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-white/60 backdrop-blur transition-colors hover:text-white"
                      aria-label="Project actions"
                    >
                      <MoreHorizontal className="h-3.5 w-3.5" />
                    </button>
                    {menuFor === project.id && (
                      <div className="absolute right-0 top-full z-20 mt-1 w-40 overflow-hidden rounded-xl border border-white/10 bg-ink-900 p-1 shadow-lift" onClick={(event) => event.stopPropagation()}>
                        <button type="button" onClick={() => openEdit(project)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/60 hover:bg-white/5 hover:text-white">
                          <Pencil className="h-3 w-3" /> Edit details
                        </button>
                        <button type="button" onClick={() => changeStatus(project)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/60 hover:bg-white/5 hover:text-white">
                          {project.status === 'Live' ? <FileText className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                          {project.status === 'Live' ? 'Unpublish' : 'Advance status'}
                        </button>
                        <button type="button" onClick={() => { setDeleteTarget(project); setMenuFor(null); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-orange/80 hover:bg-orange/10">
                          <Trash2 className="h-3 w-3" /> Delete
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {tab === 'saved' && (
                  <button
                    type="button"
                    onClick={() => toggleSaveProject(project.id)}
                    className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-teal backdrop-blur transition-colors hover:text-white"
                    aria-label="Remove from saved"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-semibold text-white/85">{project.title}</p>
                    <p className="mt-0.5 truncate text-[10.5px] text-white/35">{project.subtitle}</p>
                  </div>
                  <span className="shrink-0 font-mono text-[8px] uppercase tracking-wider text-orange/70">{project.category}</span>
                </div>

                {tab !== 'saved' && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">Build progress</span>
                      <span className="font-mono text-[8px] text-white/35">{project.progress}%</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-orange" style={{ width: `${project.progress}%` }} />
                    </div>
                  </div>
                )}

                <div className="mt-3 flex flex-wrap gap-1">
                  {project.tech.slice(0, 3).map((tech) => (
                    <span key={tech} className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/35">{tech}</span>
                  ))}
                  {project.tech.length > 3 && <span className="px-1 py-0.5 font-mono text-[7.5px] text-white/20">+{project.tech.length - 3}</span>}
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
                  <div className="flex items-center gap-3 font-mono text-[8px] uppercase tracking-wider text-white/25">
                    <span className="flex items-center gap-1"><Heart className="h-2.5 w-2.5" /> {formatCount(project.likes)}</span>
                    <span className="flex items-center gap-1"><Eye className="h-2.5 w-2.5" /> {formatCount(project.views)}</span>
                    <span>{project.updated}</span>
                  </div>
                  <Link to="/projects" className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-orange/70 hover:text-orange">
                    Open <ArrowUpRight className="h-2.5 w-2.5" />
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visible.length === 0 && (
        <div className="mt-3 rounded-2xl border border-dashed border-white/10 bg-ink-900/50 px-6 py-14 text-center">
          <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] text-white/30">
            <FolderKanban className="h-5 w-5" />
          </span>
          <p className="mt-3 text-[13px] font-semibold text-white/70">Nothing here yet</p>
          <p className="mx-auto mt-1 max-w-sm text-[11px] leading-relaxed text-white/30">
            {tab === 'saved'
              ? 'Save a project from the public gallery to build a shortlist here.'
              : 'Start with a small, honest build. You can keep it private until it is ready.'}
          </p>
          <div className="mt-4 flex justify-center">
            {tab === 'saved' ? <Button to="/projects" size="sm" variant="ghost" icon="up">Explore projects</Button> : <Button size="sm" icon="plus" iconPosition="left" onClick={openCreate}>Create a project</Button>}
          </div>
        </div>
      )}

      <RevealFooter onOpen={openCreate} />

      <Modal
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        title={editing ? 'Edit project' : 'New project'}
        description={editing ? 'Keep the public story accurate.' : 'You can save a private draft and publish later.'}
        size="lg"
      >
        <form onSubmit={submitProject} className="p-5 sm:p-6">
          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="space-y-3">
              <Field label="Project name">
                <input value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} placeholder="e.g. Atlas" className="field" autoFocus />
              </Field>
              <Field label="One-line summary">
                <input value={form.subtitle} onChange={(event) => setForm({ ...form, subtitle: event.target.value })} placeholder="What does it do, in plain language?" className="field" />
              </Field>
              <Field label="Description">
                <textarea
                  value={form.description}
                  onChange={(event) => setForm({ ...form, description: event.target.value })}
                  rows={4}
                  placeholder="The problem, your approach, and what is actually working today."
                  className="field resize-none leading-relaxed"
                />
              </Field>
              <div className="grid gap-3 sm:grid-cols-2">
                <Field label="Category">
                  <select value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} className="field appearance-none bg-ink-850">
                    {projectCategories.filter((item) => item !== 'All').map((item) => (
                      <option key={item} value={item}>{item}</option>
                    ))}
                  </select>
                </Field>
                <Field label="Visibility">
                  <select value={form.visibility} onChange={(event) => setForm({ ...form, visibility: event.target.value })} className="field appearance-none bg-ink-850">
                    <option value="Public">Public · submit for review</option>
                    <option value="Private">Private draft</option>
                  </select>
                </Field>
              </div>
              <Field label="Tech stack" hint="comma separated">
                <input value={form.tech} onChange={(event) => setForm({ ...form, tech: event.target.value })} placeholder="React, Node, Postgres" className="field" />
              </Field>
            </div>

            <div className="space-y-3">
              <Field label="Cover art">
                <div className="overflow-hidden rounded-xl border border-white/[0.08]">
                  <ProjectArt variant={form.variant} hue={14} compact className="aspect-[16/10]" />
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {variantOptions.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setForm({ ...form, variant })}
                      className={cn(
                        'rounded-md border px-2 py-1 font-mono text-[7.5px] uppercase tracking-wider transition-colors',
                        form.variant === variant ? 'border-orange/40 bg-orange/10 text-orange' : 'border-white/10 text-white/30 hover:text-white/60',
                      )}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </Field>

              <Field label="Attachments" hint="demo only">
                <button
                  type="button"
                  onClick={() => {
                    setForm({ ...form, file: 'demo-screenshot.png' });
                    toast('Sample file attached (demo)', 'info');
                  }}
                  className="flex w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-6 text-center transition-colors hover:border-orange/40 hover:bg-orange/[0.03]"
                >
                  {form.file ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-teal" />
                      <span className="mt-2 text-[11px] font-medium text-white/65">{form.file}</span>
                      <span className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">click to replace</span>
                    </>
                  ) : (
                    <>
                      <CloudUpload className="h-5 w-5 text-white/30" />
                      <span className="mt-2 text-[11px] font-medium text-white/55">Drop screenshots or a demo PDF</span>
                      <span className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">no upload happens in this demo</span>
                    </>
                  )}
                </button>
              </Field>

              <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="h-3 w-3 text-white/30" />
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/30">Publishing checklist</p>
                </div>
                <ul className="mt-2 space-y-1.5">
                  {[
                    ['Clear one-line summary', form.subtitle.trim().length > 4],
                    ['Honest description', form.description.trim().length > 20],
                    ['Tech stack listed', form.tech.trim().length > 0],
                    ['Cover art selected', Boolean(form.variant)],
                  ].map(([label, done]) => (
                    <li key={label} className="flex items-center gap-2 text-[10px]">
                      <span className={cn('grid h-3.5 w-3.5 place-items-center rounded-full', done ? 'bg-teal/15 text-teal' : 'border border-white/15 text-transparent')}>
                        <Check className="h-2 w-2" />
                      </span>
                      <span className={done ? 'text-white/50' : 'text-white/25'}>{label}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
            <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">Stored locally · demo project</p>
            <div className="flex gap-2">
              <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setEditorOpen(false)}>Cancel</Button>
              <Button type="submit" size="sm" icon={false}>{editing ? 'Save changes' : form.visibility === 'Private' ? 'Save draft' : 'Submit project'}</Button>
            </div>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(deleteTarget)} onClose={() => setDeleteTarget(null)} title="Remove project?" size="sm">
        <div className="p-5">
          <p className="text-[12.5px] leading-relaxed text-white/50">
            <span className="font-semibold text-white/80">{deleteTarget?.title}</span> will be removed from your workspace in this demo. This cannot be undone.
          </p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={false} onClick={() => setDeleteTarget(null)}>Keep it</Button>
            <Button size="sm" icon={false} onClick={confirmDelete} className="!bg-orange">Delete project</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

function RevealFooter({ onOpen }) {
  return (
    <div className="mt-3 flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-ink-900 p-4 sm:flex-row sm:items-center sm:px-5">
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-teal/10 text-teal">
        <Upload className="h-4 w-4" />
      </span>
      <div className="min-w-0">
        <p className="text-[12px] font-semibold text-white/80">A project page is a claim. Make it verifiable.</p>
        <p className="mt-0.5 text-[10.5px] text-white/35">Link a repository, a short demo, and one honest limitation. Feedback gets better when the work is specific.</p>
      </div>
      <div className="sm:ml-auto">
        <Button size="sm" variant="ghost" icon="plus" iconPosition="left" onClick={onOpen}>Start a build log</Button>
      </div>
    </div>
  );
}
