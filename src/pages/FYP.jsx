import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  FileUp,
  FolderOpen,
  GraduationCap,
  Lock,
  MessageSquare,
  Search,
  Sparkles,
  UploadCloud,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { PageHero } from '../components/ui/Bits';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import Modal from '../components/ui/Modal';
import Avatar, { AvatarStack } from '../components/ui/Avatar';
import { Progress, ProgressRing } from '../components/visuals/Charts';
import { fypProjects, people } from '../lib/data';
import { cn, formatCount } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { Reveal, Stagger } from '../components/ui/Motion';

const domains = ['All', 'Climate Tech', 'Health AI', 'Assistive Tech', 'Sustainability'];

export default function FYP() {
  const [domain, setDomain] = useState('All');
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState('');
  const [skill, setSkill] = useState('All');
  const [invited, setInvited] = useState([]);
  const [files, setFiles] = useState([
    { name: 'proposal-v3.pdf', size: '2.4 MB', state: 'approved', progress: 100 },
    { name: 'literature-review.docx', size: '1.1 MB', state: 'in review', progress: 100 },
  ]);
  const [requestOpen, setRequestOpen] = useState(false);
  const [requestMessage, setRequestMessage] = useState('');
  const { toast } = useApp();
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach((timer) => window.clearTimeout(timer)), []);

  const filtered = useMemo(
    () => fypProjects.filter((project) => domain === 'All' || project.domain === domain),
    [domain],
  );

  const builders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return people.filter((person) => {
      const matchesQuery = !q || `${person.name} ${person.role} ${person.skills.join(' ')}`.toLowerCase().includes(q);
      const matchesSkill = skill === 'All' || person.skills.some((s) => s.toLowerCase().includes(skill.toLowerCase()));
      return matchesQuery && matchesSkill;
    });
  }, [query, skill]);

  const onFiles = (event) => {
    const incoming = Array.from(event.target.files || []).slice(0, 4);
    if (!incoming.length) return;
    const mapped = incoming.map((file, index) => ({
      id: `${Date.now()}-${index}`,
      name: file.name,
      size: `${(file.size / 1024 / 1024 || 0.4).toFixed(1)} MB`,
      state: 'uploading',
      progress: 12,
    }));
    setFiles((current) => [...mapped, ...current]);
    mapped.forEach((file, index) => {
      timers.current.push(
        window.setTimeout(() => {
          setFiles((current) =>
            current.map((item) => (item.id === file.id ? { ...item, progress: 68 } : item)),
          );
        }, 300 + index * 160),
      );
      timers.current.push(
        window.setTimeout(() => {
          setFiles((current) =>
            current.map((item) => (item.id === file.id ? { ...item, progress: 100, state: 'ready' } : item)),
          );
          toast(`${file.name} added to local demo state`, 'info');
        }, 1100 + index * 200),
      );
    });
    event.target.value = '';
  };

  const invite = (person) => {
    if (invited.includes(person.id)) return;
    setInvited((current) => [...current, person.id]);
    toast(`Invite sent to ${person.name.split(' ')[0]}`);
  };

  return (
    <>
      <PageHero
        eyebrow="FYP collaboration workspace"
        index="06"
        title={[
          { text: 'The workspace your' },
          { text: 'group chat wishes it was.', className: 'text-orange' },
        ]}
        description="Find serious teammates, organise every document, and keep your supervisor in the loop. From proposal to public project page."
        actions={
          <>
            <Button onClick={() => setRequestOpen(true)} icon="plus" iconPosition="left">Start an FYP</Button>
            <Button to="/dashboard/fyp" variant="ghost" icon="arrow">Open a live workspace</Button>
          </>
        }
        meta={[
          { value: '3.1k', label: 'FYP projects' },
          { value: '12.6k', label: 'students matched' },
          { value: '86%', label: 'on-time submissions' },
          { value: '42', label: 'universities' },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-orange">Open for collaboration</p>
              <h2 className="mt-2 text-[26px] font-semibold tracking-tight">Projects looking for one more builder</h2>
            </div>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
              <Users className="h-3.5 w-3.5 text-teal" /> 42 open roles this week
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Tabs tabs={domains} value={domain} onChange={setDomain} size="sm" className="w-fit max-w-full" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/20">
              {filtered.length} project{filtered.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            {filtered.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.07}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 p-5 transition-all hover:border-white/20">
                  <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl" style={{ background: `hsl(${project.hue} 70% 40% / 0.1)` }} />
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-wider text-white/45">
                        {project.domain}
                      </span>
                      <span className={cn(
                        'flex items-center gap-1 rounded-full border px-2 py-1 font-mono text-[8px] uppercase tracking-wider',
                        project.open ? 'border-teal/25 bg-teal/[0.06] text-teal' : 'border-white/10 text-white/30',
                      )}>
                        <span className={cn('h-1 w-1 rounded-full', project.open ? 'bg-teal' : 'bg-white/30')} />
                        {project.open ? 'Open role' : 'Team full'}
                      </span>
                    </div>
                    <ProgressRing value={project.progress} size={46} color={`hsl(${project.hue} 80% 60%)`} />
                  </div>

                  <h3 className="mt-3 text-[19px] font-semibold leading-tight tracking-tight text-white/90 group-hover:text-white">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-white/40">{project.description}</p>

                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {[
                      ['Stage', project.stage],
                      ['Docs', `${project.docs} files`],
                      ['Due', project.due],
                    ].map(([label, value]) => (
                      <div key={label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2">
                        <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">{label}</p>
                        <p className="mt-0.5 truncate text-[10.5px] text-white/55">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3.5">
                    <div className="flex items-center gap-2">
                      <AvatarStack names={project.members} size={24} />
                      <div className="leading-tight">
                        <p className="text-[10px] text-white/45">{project.members.length} members</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{project.supervisor}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (project.open) setSelected(project);
                        else toast('This team is currently full', 'info');
                      }}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-[10.5px] font-semibold transition-all',
                        project.open
                          ? 'bg-orange text-ink-950 hover:bg-orange-400'
                          : 'border border-white/10 text-white/30',
                      )}
                    >
                      {project.open ? 'Request to join' : 'View team'} <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-[#080b0a] py-16 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow text-teal">Everything in one place</p>
            <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.05] tracking-tight">
              Documents, milestones,<br />and a supervisor who can see progress.
            </h2>
            <p className="mt-4 max-w-md text-[13px] leading-relaxed text-white/40">
              No more “final_final_v7”. Every version is tracked, every comment has an owner, and
              every milestone is visible without another status meeting.
            </p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {[
                { icon: FolderOpen, label: 'Version history', desc: 'Know what changed and when.' },
                { icon: MessageSquare, label: 'Supervisor review', desc: 'Threaded comments, clear approvals.' },
                { icon: CheckCircle2, label: 'Milestones', desc: 'A timeline everyone trusts.' },
                { icon: Lock, label: 'Private by default', desc: 'Only your team and supervisor.' },
              ].map((item) => (
                <div key={item.label} className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <item.icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal" />
                  <div>
                    <p className="text-[11.5px] font-semibold text-white/70">{item.label}</p>
                    <p className="mt-0.5 text-[10px] leading-relaxed text-white/30">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-white/[0.09] bg-ink-900 p-4 shadow-lift">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <div className="flex items-center gap-2">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-teal/10">
                  <FileText className="h-3.5 w-3.5 text-teal" />
                </span>
                <div>
                  <p className="text-[11.5px] font-semibold text-white/75">Document centre</p>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Campus Energy Digital Twin</p>
                </div>
              </div>
              <span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-white/30">private</span>
            </div>

            <label className="group mt-3 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-white/[0.015] py-6 transition-colors hover:border-orange/40 hover:bg-orange/[0.025]">
              <input type="file" multiple className="sr-only" onChange={onFiles} accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.md" />
              <span className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white/40 transition-colors group-hover:border-orange/40 group-hover:text-orange">
                <UploadCloud className="h-4 w-4" />
              </span>
              <span className="mt-2.5 text-[11.5px] font-medium text-white/55">Drop files or click to upload</span>
              <span className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">PDF · DOCX · ZIP · max 25 MB</span>
            </label>

            <div className="mt-3 space-y-2">
              {files.map((file) => (
                <div key={file.id || file.name} className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-2.5">
                  <div className="flex items-center gap-2.5">
                    <FileUp className="h-3.5 w-3.5 shrink-0 text-white/30" />
                    <span className="min-w-0 flex-1 truncate text-[10.5px] text-white/60">{file.name}</span>
                    <span className="font-mono text-[8px] text-white/20">{file.size}</span>
                    <span className={cn(
                      'rounded-full px-1.5 py-0.5 font-mono text-[7.5px] uppercase tracking-wider',
                      file.state === 'approved' ? 'bg-teal/10 text-teal' : file.state === 'in review' ? 'bg-[#ffc85c]/10 text-[#ffc85c]' : 'bg-white/[0.05] text-white/30',
                    )}>
                      {file.state}
                    </span>
                  </div>
                  {file.progress < 100 && (
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-orange transition-all duration-700" style={{ width: `${file.progress}%` }} />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2.5">
              <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-white/20">
                <Lock className="h-2.5 w-2.5" /> Demo only · files are not uploaded
              </p>
              <span className="font-mono text-[8px] uppercase tracking-wider text-teal/50">2 collaborators online</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-orange">Find your missing skills</p>
              <h2 className="mt-2 text-[clamp(1.9rem,3.5vw,2.7rem)] font-semibold tracking-tight">Teammates, not random volunteers.</h2>
              <p className="mt-2 max-w-lg text-[12.5px] leading-relaxed text-white/35">
                Filter by the skills your project is missing. Every profile shows shipped work, not just claimed skills.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 sm:w-64">
              <Search className="h-3.5 w-3.5 text-white/30" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search skills or names"
                className="w-full bg-transparent text-[12px] text-white/70 placeholder:text-white/25"
              />
            </div>
          </div>

          <div className="no-scrollbar mt-5 flex gap-1.5 overflow-x-auto">
            {['All', 'React', 'Python', 'Design', 'Hardware', 'AI', 'Go'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSkill(option)}
                className={cn(
                  'shrink-0 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors',
                  skill === option ? 'border-teal/40 bg-teal/10 text-teal' : 'border-white/10 text-white/35 hover:border-white/25 hover:text-white/70',
                )}
              >
                {option}
              </button>
            ))}
          </div>

          <Stagger className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" selector="[data-builder]" stagger={0.05}>
            {builders.slice(0, 9).map((person) => (
              <div key={person.id} data-builder className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-ink-900 p-3.5">
                <Avatar name={person.name} size={38} online={person.id === 'p2'} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[12px] font-semibold text-white/75">{person.name}</p>
                  <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{person.role} · {person.school.split(' · ')[0]}</p>
                  <div className="mt-1.5 flex gap-1">
                    {person.skills.slice(0, 2).map((item) => (
                      <span key={item} className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[7.5px] text-white/30">{item}</span>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => invite(person)}
                  className={cn(
                    'grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors',
                    invited.includes(person.id)
                      ? 'border-teal/30 text-teal'
                      : 'border-white/10 text-white/35 hover:border-orange/40 hover:text-orange',
                  )}
                  aria-label={`Invite ${person.name}`}
                >
                  {invited.includes(person.id) ? <Check className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
                </button>
              </div>
            ))}
          </Stagger>
        </div>
      </section>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title="Request to join"
        description={selected?.title}
        size="md"
      >
        {selected && (
          <div className="p-5 sm:p-6">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-mono text-[8.5px] uppercase tracking-wider text-white/25">Supervisor</p>
                  <p className="mt-0.5 text-[12px] text-white/60">{selected.supervisor}</p>
                </div>
                <ProgressRing value={selected.progress} size={48} />
              </div>
              <p className="mt-3 text-[11.5px] leading-relaxed text-white/40">{selected.description}</p>
              <div className="mt-3 flex items-center gap-2">
                <AvatarStack names={selected.members} size={24} />
                <span className="text-[10px] text-white/30">{selected.members.length} current members</span>
              </div>
            </div>
            <label className="mt-4 block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Why you are a good fit</span>
              <textarea
                value={requestMessage}
                onChange={(event) => setRequestMessage(event.target.value)}
                rows={3}
                placeholder="Point to one project or skill that is directly relevant."
                className="field resize-none"
              />
            </label>
            <div className="mt-4 flex justify-end gap-2 border-t border-white/[0.07] pt-4">
              <Button variant="ghost" size="sm" icon={false} onClick={() => setSelected(null)}>Cancel</Button>
              <Button
                size="sm"
                icon="arrow"
                onClick={() => {
                  toast(`Request sent to ${selected.members[0].split(' ')[0]}'s team`);
                  setSelected(null);
                  setRequestMessage('');
                }}
              >
                Send request
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        title="Start an FYP workspace"
        description="Create the shell now. You can invite teammates once it exists."
      >
        <form
          onSubmit={(event) => {
            event.preventDefault();
            setRequestOpen(false);
            toast('FYP workspace created (demo)');
          }}
          className="space-y-4 p-5 sm:p-6"
        >
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Project title</span>
            <input required placeholder="e.g. A low-cost air quality mesh for campuses" className="field" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Domain</span>
              <select className="field appearance-none bg-ink-850">
                {domains.filter((d) => d !== 'All').map((option) => <option key={option}>{option}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Target completion</span>
              <input type="month" className="field" defaultValue="2027-04" />
            </label>
          </div>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">The problem</span>
            <textarea rows={3} placeholder="What problem does this FYP address?" className="field resize-none" />
          </label>
          <div className="flex items-center justify-between border-t border-white/[0.07] pt-4">
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">Supervisor can be added later</p>
            <Button type="submit" size="sm" icon={false}>Create workspace</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
