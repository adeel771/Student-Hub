import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock,
  CloudUpload,
  Download,
  FileCheck2,
  FileText,
  FolderKanban,
  GraduationCap,
  Link2,
  MessageSquare,
  Paperclip,
  Plus,
  Send,
  Sparkles,
  Upload,
  UserPlus,
  Users,
} from 'lucide-react';
import { PageHead, Panel, MiniMeta, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar, { AvatarStack } from '../../components/ui/Avatar';
import ProjectArt from '../../components/visuals/ProjectArt';
import { ProgressRing } from '../../components/visuals/Charts';
import Tabs from '../../components/ui/Tabs';
import Modal from '../../components/ui/Modal';
import { fypProjects } from '../../lib/data';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const stages = ['Proposal', 'Research', 'Development', 'Evaluation', 'Defense'];

const seedMilestones = [
  { id: 'm1', title: 'Chapter 1 · Introduction', due: 'Oct 18', done: true, owner: 'Maya Fernandes' },
  { id: 'm2', title: 'Chapter 2 · Literature review', due: 'Nov 09', done: true, owner: 'Sara Aziz' },
  { id: 'm3', title: 'Sensor calibration + dataset v1', due: 'Nov 30', done: true, owner: 'Arjun Nair' },
  { id: 'm4', title: 'Chapter 3 · Methodology draft', due: 'Dec 12', done: false, owner: 'Maya Fernandes', urgent: true },
  { id: 'm5', title: 'Digital twin prototype v2', due: 'Jan 16', done: false, owner: 'Arjun Nair' },
  { id: 'm6', title: 'Supervisor review · full draft', due: 'Feb 06', done: false, owner: 'Dr. Farah Siddiqui' },
  { id: 'm7', title: 'Final defense deck', due: 'Mar 20', done: false, owner: 'Team' },
];

const seedDocs = [
  { id: 'd1', name: 'Chapter 2 — Literature Review.pdf', version: 'v3', size: '2.4 MB', status: 'Approved', updated: 'Nov 09', by: 'Sara Aziz' },
  { id: 'd2', name: 'Sensor calibration log.xlsx', version: 'v2', size: '840 KB', status: 'Approved', updated: 'Nov 30', by: 'Arjun Nair' },
  { id: 'd3', name: 'Chapter 3 — Methodology (draft).docx', version: 'v1', size: '1.1 MB', status: 'In review', updated: '2 days ago', by: 'Maya Fernandes' },
  { id: 'd4', name: 'Prototype walkthrough.mp4', version: 'v1', size: '48 MB', status: 'Draft', updated: '4 days ago', by: 'Arjun Nair' },
  { id: 'd5', name: 'Ethics approval form.pdf', version: 'v1', size: '320 KB', status: 'Approved', updated: 'Oct 22', by: 'Maya Fernandes' },
];

const seedThread = [
  { id: 't1', name: 'Dr. Farah Siddiqui', role: 'Supervisor', text: 'The methodology is heading in the right direction. Tighten the sampling justification before Friday and add the calibration appendix reference.', time: '2h ago' },
  { id: 't2', name: 'Arjun Nair', role: 'Backend', text: 'Dataset v1 is frozen and versioned. I will not change the schema until the draft review is done.', time: '5h ago' },
  { id: 't3', name: 'Maya Fernandes', role: 'Lead', text: 'Uploading Chapter 3 tonight. The missing piece is the error analysis table — if anyone has time, please check the numbers.', time: 'Yesterday' },
];

export default function FYPWorkspace() {
  const { toast } = useApp();
  const project = fypProjects[0];
  const [tab, setTab] = useState('overview');
  const [milestones, setMilestones] = useState(seedMilestones);
  const [docs, setDocs] = useState(seedDocs);
  const [thread, setThread] = useState(seedThread);
  const [reply, setReply] = useState('');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [milestoneOpen, setMilestoneOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Collaborator');
  const [newMilestone, setNewMilestone] = useState({ title: '', due: '', owner: 'Team' });
  const [upload, setUpload] = useState({ name: '', kind: 'Document', note: '' });
  const [uploaded, setUploaded] = useState(false);

  const done = milestones.filter((item) => item.done).length;
  const progress = Math.round((done / milestones.length) * 100);
  const currentStage = progress >= 85 ? 3 : progress >= 60 ? 2 : progress >= 30 ? 1 : 0;

  const toggleMilestone = (id) => {
    setMilestones((current) => current.map((item) => (item.id === id ? { ...item, done: !item.done } : item)));
    const item = milestones.find((m) => m.id === id);
    if (item && !item.done) toast(`Milestone complete · ${item.title}`, 'success');
  };

  const addMilestone = (event) => {
    event.preventDefault();
    if (!newMilestone.title.trim()) return;
    setMilestones((current) => [
      ...current,
      { id: `m${Date.now()}`, title: newMilestone.title.trim(), due: newMilestone.due || 'TBD', done: false, owner: newMilestone.owner },
    ]);
    setNewMilestone({ title: '', due: '', owner: 'Team' });
    setMilestoneOpen(false);
    toast('Milestone added to the workspace');
  };

  const submitReply = (event) => {
    event.preventDefault();
    if (!reply.trim()) return;
    setThread((current) => [...current, { id: `t${Date.now()}`, name: 'Aarav Mehta', role: 'Student', text: reply.trim(), time: 'now' }]);
    setReply('');
    toast('Reply added to the supervisor thread');
  };

  const submitUpload = (event) => {
    event.preventDefault();
    if (!uploaded) {
      toast('Choose a sample file first', 'info');
      return;
    }
    setDocs((current) => [
      {
        id: `d${Date.now()}`,
        name: upload.name || 'Untitled-document.pdf',
        version: 'v1',
        size: '1.2 MB',
        status: 'In review',
        updated: 'just now',
        by: 'Aarav Mehta',
      },
      ...current,
    ]);
    setUploadOpen(false);
    setUploaded(false);
    setUpload({ name: '', kind: 'Document', note: '' });
    toast('Document uploaded to the demo workspace');
  };

  const invite = (event) => {
    event.preventDefault();
    if (!inviteEmail.includes('@')) {
      toast('Use a valid campus email to invite', 'info');
      return;
    }
    setInviteOpen(false);
    setInviteEmail('');
    toast(`Invitation queued for ${inviteEmail} (demo)`);
  };

  const deadlineList = useMemo(
    () => milestones.filter((item) => !item.done).slice(0, 3),
    [milestones],
  );

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="FYP workspace · Campus Energy Digital Twin"
        title={<>Final year, <span className="text-orange">real stakes.</span></>}
        description="One shared place for milestones, documents, supervisor feedback, and the team that has to defend it."
        actions={
          <>
            <Button variant="ghost" size="sm" icon="plus" iconPosition="left" onClick={() => setMilestoneOpen(true)}>Add milestone</Button>
            <Button variant="ghost" size="sm" icon="plus" iconPosition="left" onClick={() => setInviteOpen(true)}>
              <span className="hidden sm:inline">Invite teammate</span>
              <span className="sm:hidden">Invite</span>
            </Button>
            <Button size="sm" icon="plus" iconPosition="left" onClick={() => setUploadOpen(true)}>Upload document</Button>
          </>
        }
        meta={
          <>
            <MiniMeta icon={GraduationCap}><span className="text-white/45">Supervisor: {project.supervisor}</span></MiniMeta>
            <MiniMeta icon={CalendarDays}><span className="text-white/45">Due {project.due}</span></MiniMeta>
            <MiniMeta icon={Users}><span className="text-white/45">{project.members.length} members</span></MiniMeta>
          </>
        }
      />

      <section className="relative overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_120%_at_100%_0%,rgba(31,227,166,0.08),transparent_60%)]" />
        <div className="relative grid gap-4 p-4 sm:p-5 lg:grid-cols-[0.8fr_1.6fr_0.7fr]">
          <div className="overflow-hidden rounded-xl border border-white/[0.07]">
            <ProjectArt variant="data" hue={150} compact className="aspect-[16/10] h-full" />
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <StatusPill tone="positive"><span className="h-1 w-1 rounded-full bg-teal" /> {project.stage.toLowerCase()}</StatusPill>
              <StatusPill tone="accent">{project.domain}</StatusPill>
              <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">FYP · {project.id.toUpperCase()}</span>
            </div>
            <h2 className="mt-2 text-[20px] font-semibold tracking-tight text-bone sm:text-[24px]">{project.title}</h2>
            <p className="mt-1.5 max-w-2xl text-[11.5px] leading-relaxed text-white/40">{project.description}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <AvatarStack names={project.members} size={24} />
                <span className="text-[10px] text-white/30">{project.members.length} members</span>
              </div>
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-white/25">
                <FileText className="h-3 w-3" /> {project.docs} documents
              </span>
              <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-white/25">
                <CheckCircle2 className="h-3 w-3" /> {project.tasks.done}/{project.tasks.total} tasks
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 border-t border-white/[0.07] pt-4 lg:flex-col lg:items-end lg:justify-center lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
            <ProgressRing value={progress} size={86} color="#ff5a1f" />
            <div className="text-right">
              <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">Overall completion</p>
              <p className="mt-1 text-[11px] text-white/45">{done} of {milestones.length} milestones</p>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-0 overflow-x-auto border-t border-white/[0.07] px-4 py-3 sm:px-5">
          {stages.map((stage, index) => {
            const active = index <= currentStage;
            const current = index === currentStage;
            return (
              <div key={stage} className="flex flex-1 items-center last:flex-none">
                <div className="flex items-center gap-2">
                  <span className={cn('grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[8px]', active ? 'border-teal/40 bg-teal/10 text-teal' : 'border-white/10 text-white/25')}>
                    {active ? <Check className="h-3 w-3" /> : index + 1}
                  </span>
                  <div>
                    <p className={cn('whitespace-nowrap text-[10px] font-medium', current ? 'text-white/80' : active ? 'text-white/50' : 'text-white/25')}>{stage}</p>
                    {current && <p className="font-mono text-[7px] uppercase tracking-wider text-orange/70">you are here</p>}
                  </div>
                </div>
                {index < stages.length - 1 && <div className={cn('mx-3 h-px flex-1', index < currentStage ? 'bg-teal/30' : 'bg-white/10')} />}
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <Tabs
          tabs={[
            { value: 'overview', label: 'Overview' },
            { value: 'milestones', label: 'Milestones', count: milestones.length },
            { value: 'documents', label: 'Documents', count: docs.length },
            { value: 'team', label: 'Team' },
            { value: 'discussion', label: 'Discussion', count: thread.length },
          ]}
          value={tab}
          onChange={setTab}
          size="sm"
          className="lg:max-w-xl"
        />
        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-1.5 rounded-full border border-white/[0.07] bg-white/[0.02] px-3 py-1.5 font-mono text-[8px] uppercase tracking-wider text-white/30 sm:flex">
            <CloudUpload className="h-3 w-3 text-teal/60" /> last synced 2 min ago
          </span>
          <Button size="sm" variant="ghost" icon="up" to="/fyp">Public FYP board</Button>
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_0.8fr]">
        <div className="space-y-3">
          {tab === 'overview' && (
            <>
              <Panel title="This week" description="The work that actually moves the project" action={<StatusPill tone="warning">3 open</StatusPill>}>
                <div className="space-y-2">
                  {deadlineList.map((item, index) => (
                    <div key={item.id} className="flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                      <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-lg font-mono text-[9px]', index === 0 ? 'bg-orange/10 text-orange' : 'bg-white/[0.04] text-white/35')}>
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11.5px] font-medium text-white/65">{item.title}</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{item.owner}</p>
                      </div>
                      <span className={cn('font-mono text-[8px] uppercase tracking-wider', item.urgent ? 'text-orange/80' : 'text-white/30')}>{item.due}</span>
                      <button
                        type="button"
                        onClick={() => toggleMilestone(item.id)}
                        className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-white/10 text-white/25 transition-colors hover:border-teal/40 hover:text-teal"
                        aria-label={`Complete ${item.title}`}
                      >
                        <Check className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  {deadlineList.length === 0 && <p className="py-4 text-center text-[11px] text-white/30">All milestones are complete. Start the defense prep.</p>}
                </div>
              </Panel>

              <Panel title="Supervisor feedback" description={`${project.supervisor} · last review 2 days ago`} action={<Avatar name={project.supervisor} size={26} />}>
                <blockquote className="rounded-xl border-l-2 border-orange/50 bg-white/[0.02] px-4 py-3">
                  <p className="text-[12px] leading-relaxed text-white/55">
                    “The energy model is plausible, but the report still treats sensor error as an afterthought. Add a short
                    limitations subsection before the methodology is reviewed. The prototype itself is ready for the demo day.”
                  </p>
                  <footer className="mt-2 flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">Chapter 2 · literature review</span>
                    <StatusPill tone="positive">approved</StatusPill>
                  </footer>
                </blockquote>
                <div className="mt-3 grid gap-2 sm:grid-cols-2">
                  <div className="rounded-lg border border-teal/15 bg-teal/[0.03] px-3 py-2.5">
                    <p className="font-mono text-[8px] uppercase tracking-wider text-teal/70">Working well</p>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-white/40">Dataset quality, calibration documentation, clear scope.</p>
                  </div>
                  <div className="rounded-lg border border-orange/15 bg-orange/[0.03] px-3 py-2.5">
                    <p className="font-mono text-[8px] uppercase tracking-wider text-orange/70">Needs attention</p>
                    <p className="mt-1 text-[10.5px] leading-relaxed text-white/40">Error analysis, limitations, and a tighter sampling justification.</p>
                  </div>
                </div>
              </Panel>

              <Panel title="Recently added documents" description="Shared with the full workspace" action={<button type="button" onClick={() => setTab('documents')} className="font-mono text-[8px] uppercase tracking-wider text-white/30 hover:text-white">View all</button>} noPadding>
                <div className="divide-y divide-white/[0.05]">
                  {docs.slice(0, 3).map((doc) => (
                    <div key={doc.id} className="flex items-center gap-3 px-4 py-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/35">
                        <FileText className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[11.5px] font-medium text-white/65">{doc.name}</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{doc.version} · {doc.by} · {doc.updated}</p>
                      </div>
                      <StatusPill tone={doc.status === 'Approved' ? 'positive' : doc.status === 'In review' ? 'warning' : 'neutral'}>{doc.status.toLowerCase()}</StatusPill>
                    </div>
                  ))}
                </div>
              </Panel>
            </>
          )}

          {tab === 'milestones' && (
            <Panel
              title="Milestone plan"
              description="A shared contract with your supervisor"
              action={<Button size="sm" variant="ghost" icon="plus" iconPosition="left" onClick={() => setMilestoneOpen(true)}>Add</Button>}
              noPadding
            >
              <div className="divide-y divide-white/[0.05]">
                {milestones.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleMilestone(item.id)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-white/[0.02] sm:px-5"
                  >
                    <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors', item.done ? 'border-teal/40 bg-teal/15 text-teal' : 'border-white/15 text-transparent')}>
                      <Check className="h-3 w-3" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className={cn('text-[12px] font-medium', item.done ? 'text-white/35 line-through' : 'text-white/70')}>{item.title}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{item.owner}</p>
                    </div>
                    <span className={cn('shrink-0 font-mono text-[8px] uppercase tracking-wider', item.urgent && !item.done ? 'text-orange' : 'text-white/25')}>{item.due}</span>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/15" />
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3 sm:px-5">
                <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">{done}/{milestones.length} complete</span>
                <span className="font-mono text-[8px] uppercase tracking-wider text-teal">{progress}%</span>
              </div>
            </Panel>
          )}

          {tab === 'documents' && (
            <Panel
              title="Document vault"
              description="Versioned submissions and supervisor approvals"
              action={<Button size="sm" variant="ghost" icon="plus" iconPosition="left" onClick={() => setUploadOpen(true)}>Upload</Button>}
              noPadding
            >
              <div className="hidden grid-cols-[1.8fr_0.5fr_0.5fr_0.7fr_0.7fr] gap-2 border-b border-white/[0.06] px-5 py-2.5 font-mono text-[8px] uppercase tracking-wider text-white/25 sm:grid">
                <span>Document</span><span>Version</span><span>Size</span><span>Status</span><span>Updated</span>
              </div>
              <div className="divide-y divide-white/[0.05]">
                {docs.map((doc) => (
                  <div key={doc.id} className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02] sm:grid-cols-[1.8fr_0.5fr_0.5fr_0.7fr_0.7fr] sm:px-5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/35">
                        <FileCheck2 className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-medium text-white/65">{doc.name}</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/20 sm:hidden">{doc.version} · {doc.size} · {doc.updated}</p>
                      </div>
                    </div>
                    <span className="hidden font-mono text-[9px] text-white/35 sm:block">{doc.version}</span>
                    <span className="hidden font-mono text-[9px] text-white/35 sm:block">{doc.size}</span>
                    <span className="hidden sm:block">
                      <StatusPill tone={doc.status === 'Approved' ? 'positive' : doc.status === 'In review' ? 'warning' : 'neutral'}>{doc.status.toLowerCase()}</StatusPill>
                    </span>
                    <div className="flex items-center justify-end gap-2">
                      <span className="hidden font-mono text-[8px] uppercase tracking-wider text-white/25 sm:block">{doc.updated}</span>
                      <button
                        type="button"
                        onClick={() => toast(`Downloading ${doc.name} (demo)`, 'info')}
                        className="grid h-7 w-7 place-items-center rounded-lg border border-white/[0.08] text-white/30 transition-colors hover:border-white/25 hover:text-white"
                        aria-label={`Download ${doc.name}`}
                      >
                        <Download className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          )}

          {tab === 'team' && (
            <div className="space-y-3">
              <Panel title="Project team" description="Roles, ownership, and response times" action={<Button size="sm" variant="ghost" icon="plus" iconPosition="left" onClick={() => setInviteOpen(true)}>Invite</Button>} noPadding>
                <div className="divide-y divide-white/[0.05]">
                  {project.members.map((member, index) => (
                    <div key={member} className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                      <Avatar name={member} size={36} online={index < 2} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] font-semibold text-white/75">{member}</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">
                          {['Project lead', 'Data & calibration', 'Backend & deployment'][index] || 'Contributor'} · joined Sep 2026
                        </p>
                      </div>
                      <div className="hidden text-right sm:block">
                        <p className="font-mono text-[9px] text-teal">{index < 2 ? 'active now' : '2h ago'}</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">{12 - index * 3} contributions</p>
                      </div>
                      <button type="button" onClick={() => toast(`Messaging ${member} is not connected in this demo`, 'info')} className="grid h-7 w-7 place-items-center rounded-lg border border-white/[0.08] text-white/30 transition-colors hover:border-white/25 hover:text-white" aria-label={`Message ${member}`}>
                        <MessageSquare className="h-3 w-3" />
                      </button>
                    </div>
                  ))}
                  <div className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                    <span className="grid h-9 w-9 place-items-center rounded-full border border-dashed border-white/15 text-white/25">
                      <UserPlus className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11.5px] font-medium text-white/50">Open collaborator slot</p>
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">Looking for a frontend or data-viz partner</p>
                    </div>
                    <Button size="sm" variant="ghost" icon={false} onClick={() => setInviteOpen(true)}>Invite</Button>
                  </div>
                </div>
              </Panel>

              <div className="grid gap-3 sm:grid-cols-2">
                <Panel title="Supervisor" description="Primary academic contact">
                  <div className="flex items-center gap-3">
                    <Avatar name={project.supervisor} size={44} />
                    <div>
                      <p className="text-[12.5px] font-semibold text-white/80">{project.supervisor}</p>
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Energy Systems Lab · NUST</p>
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Review turnaround</p>
                      <p className="mt-0.5 text-[11px] text-white/55">2.4 days avg</p>
                    </div>
                    <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Next meeting</p>
                      <p className="mt-0.5 text-[11px] text-white/55">Mon 12 Dec</p>
                    </div>
                  </div>
                </Panel>
                <Panel title="Workspace rules" description="Small agreements that prevent chaos">
                  <ul className="space-y-2">
                    {[
                      'One owner per document, written at the top.',
                      'No dataset changes after a draft review.',
                      'Supervisor feedback gets a response within 48h.',
                      'Every demo has a known limitation slide.',
                    ].map((rule) => (
                      <li key={rule} className="flex items-start gap-2 text-[10.5px] leading-relaxed text-white/40">
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-teal/60" /> {rule}
                      </li>
                    ))}
                  </ul>
                </Panel>
              </div>
            </div>
          )}

          {tab === 'discussion' && (
            <Panel title="Supervisor thread" description="Every decision, visible to the whole team" noPadding>
              <div className="divide-y divide-white/[0.05]">
                {thread.map((message) => (
                  <div key={message.id} className="flex items-start gap-3 px-4 py-4 sm:px-5">
                    <Avatar name={message.name} size={32} online={message.role === 'Supervisor'} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-[11.5px] font-semibold text-white/75">{message.name}</p>
                        <span className={cn('rounded-full border px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider', message.role === 'Supervisor' ? 'border-orange/25 bg-orange/[0.07] text-orange' : 'border-white/10 text-white/30')}>
                          {message.role}
                        </span>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-white/20">{message.time}</span>
                      </div>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/50">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <form onSubmit={submitReply} className="border-t border-white/[0.06] p-4 sm:p-5">
                <div className="flex items-end gap-2">
                  <Avatar name="Aarav Mehta" size={30} />
                  <div className="flex-1 rounded-xl border border-white/10 bg-white/[0.03] p-2 focus-within:border-orange/40">
                    <textarea
                      value={reply}
                      onChange={(event) => setReply(event.target.value)}
                      rows={2}
                      placeholder="Reply to the team…"
                      className="w-full resize-none bg-transparent px-1 text-[12px] text-white/75 placeholder:text-white/25"
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => toast('File attachments are simulated', 'info')} className="rounded p-1 text-white/25 hover:text-white" aria-label="Attach file"><Paperclip className="h-3.5 w-3.5" /></button>
                        <button type="button" onClick={() => setReply((v) => `${v}@${project.supervisor.split(' ').slice(-1)[0]} `)} className="rounded px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25 hover:text-white">@mention</button>
                      </div>
                      <button type="submit" disabled={!reply.trim()} className="flex items-center gap-1.5 rounded-lg bg-orange px-2.5 py-1.5 text-[10.5px] font-semibold text-ink-950 disabled:opacity-40">
                        Send <Send className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </Panel>
          )}
        </div>

        <div className="space-y-3">
          <Panel title="Project health" description="A quick honest read">
            <div className="flex items-center gap-4">
              <ProgressRing value={progress} size={68} color="#1fe3a6" />
              <div>
                <p className="text-[12.5px] font-semibold text-white/75">{progress >= 70 ? 'On track' : 'Needs a push'}</p>
                <p className="mt-0.5 text-[10px] leading-relaxed text-white/30">Milestones are the source of truth, not optimism.</p>
              </div>
            </div>
            <div className="mt-4 space-y-2.5 border-t border-white/[0.06] pt-3">
              {[
                ['Scope', 88, 'teal'],
                ['Documentation', progress, 'orange'],
                ['Prototype', 76, 'violet'],
                ['Team capacity', 64, 'amber'],
              ].map(([label, value, tone]) => (
                <div key={label}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-white/40">{label}</span>
                    <span className="font-mono text-[8px] text-white/30">{value}%</span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className={cn('h-full rounded-full', tone === 'teal' ? 'bg-teal' : tone === 'orange' ? 'bg-orange' : tone === 'violet' ? 'bg-[#9b6bff]' : 'bg-[#ffc85c]')} style={{ width: `${value}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Next deadline" description="No extensions assumed">
            <div className="rounded-xl border border-orange/20 bg-orange/[0.04] p-3">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-orange"><Clock className="h-3 w-3" /> in 4 days</span>
                <span className="font-mono text-[8px] text-white/30">Fri · 23:59</span>
              </div>
              <p className="mt-2 text-[12px] font-semibold text-white/75">Chapter 3 · Methodology draft</p>
              <p className="mt-0.5 text-[10px] text-white/35">Owner: Maya Fernandes · includes error analysis table</p>
            </div>
            <button type="button" onClick={() => setTab('milestones')} className="mt-3 flex w-full items-center justify-between rounded-lg border border-white/[0.06] px-3 py-2 text-left font-mono text-[8px] uppercase tracking-wider text-white/30 transition-colors hover:border-white/20 hover:text-white/60">
              All milestones <ArrowUpRight className="h-3 w-3" />
            </button>
          </Panel>

          <Panel title="Quick links" noPadding>
            <div className="divide-y divide-white/[0.05]">
              {[
                { label: 'Public FYP board', to: '/fyp', icon: GraduationCap },
                { label: 'Find a collaborator', to: '/community', icon: Users },
                { label: 'Ask the AI Lab for a methodology critique', to: '/ai-lab', icon: Sparkles },
                { label: 'Browse reference projects', to: '/projects', icon: FolderKanban },
              ].map((link) => (
                <Link key={link.label} to={link.to} className="flex items-center gap-2.5 px-4 py-2.5 text-[10.5px] text-white/40 transition-colors hover:bg-white/[0.02] hover:text-white/75">
                  <link.icon className="h-3.5 w-3.5 shrink-0 text-white/25" />
                  <span className="min-w-0 flex-1">{link.label}</span>
                  <ChevronRight className="h-3 w-3 shrink-0 text-white/15" />
                </Link>
              ))}
            </div>
          </Panel>

          <div className="rounded-2xl border border-white/[0.07] bg-ink-900 p-4">
            <div className="flex items-start gap-2.5">
              <CircleAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#ffc85c]" />
              <div>
                <p className="text-[11px] font-semibold text-white/70">Academic integrity</p>
                <p className="mt-1 text-[10px] leading-relaxed text-white/30">
                  This workspace is a planning tool. Submissions still go through your university’s official process.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal open={uploadOpen} onClose={() => setUploadOpen(false)} title="Upload to the FYP vault" description="Files stay in your browser in this demo." size="md">
        <form onSubmit={submitUpload} className="p-5 sm:p-6">
          <button
            type="button"
            onClick={() => {
              setUploaded(true);
              setUpload({ ...upload, name: `Chapter 3 — Methodology (${new Date().toLocaleDateString()}).pdf` });
              toast('Sample file selected (no upload occurs)', 'info');
            }}
            className={cn(
              'flex w-full flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-9 text-center transition-colors',
              uploaded ? 'border-teal/35 bg-teal/[0.04]' : 'border-white/15 bg-white/[0.02] hover:border-orange/40 hover:bg-orange/[0.03]',
            )}
          >
            {uploaded ? <CheckCircle2 className="h-7 w-7 text-teal" /> : <CloudUpload className="h-7 w-7 text-white/30" />}
            <p className="mt-3 text-[12.5px] font-medium text-white/70">{uploaded ? upload.name : 'Drop your document here'}</p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">{uploaded ? 'click to replace · demo file' : 'PDF, DOCX, XLSX · up to 50 MB'}</p>
          </button>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Document type</span>
              <select value={upload.kind} onChange={(event) => setUpload({ ...upload, kind: event.target.value })} className="field appearance-none bg-ink-850">
                {['Document', 'Dataset', 'Prototype demo', 'Ethics form', 'Presentation'].map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Share with</span>
              <select className="field appearance-none bg-ink-850" defaultValue="team">
                <option value="team">Full team + supervisor</option>
                <option value="supervisor">Supervisor only</option>
                <option value="private">Only me</option>
              </select>
            </label>
          </div>
          <label className="mt-3 block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Version note</span>
            <textarea
              value={upload.note}
              onChange={(event) => setUpload({ ...upload, note: event.target.value })}
              rows={2}
              placeholder="What changed in this version?"
              className="field resize-none leading-relaxed"
            />
          </label>
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
            <span className="font-mono text-[8px] uppercase tracking-wider text-white/20">No server · demo only</span>
            <div className="flex gap-2">
              <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setUploadOpen(false)}>Cancel</Button>
              <Button type="submit" size="sm" icon={false} disabled={!uploaded}>Upload document</Button>
            </div>
          </div>
        </form>
      </Modal>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite a collaborator" description="They receive a demo invitation only." size="sm">
        <form onSubmit={invite} className="p-5">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus email</span>
            <input value={inviteEmail} onChange={(event) => setInviteEmail(event.target.value)} placeholder="teammate@campus.edu" className="field" autoFocus />
          </label>
          <label className="mt-3 block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Role</span>
            <select value={inviteRole} onChange={(event) => setInviteRole(event.target.value)} className="field appearance-none bg-ink-850">
              {['Collaborator', 'Document owner', 'Data analyst', 'Designer', 'Viewer'].map((role) => <option key={role} value={role}>{role}</option>)}
            </select>
          </label>
          <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
            <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">They will be able to</p>
            <p className="mt-1 text-[10.5px] leading-relaxed text-white/40">View documents, comment in the thread, and update assigned milestones.</p>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button type="submit" size="sm" icon={false}>Send invite</Button>
          </div>
        </form>
      </Modal>

      <Modal open={milestoneOpen} onClose={() => setMilestoneOpen(false)} title="Add a milestone" description="Keep it small and testable." size="sm">
        <form onSubmit={addMilestone} className="p-5">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Milestone</span>
            <input value={newMilestone.title} onChange={(event) => setNewMilestone({ ...newMilestone, title: event.target.value })} placeholder="e.g. Error analysis table" className="field" autoFocus />
          </label>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Due</span>
              <input value={newMilestone.due} onChange={(event) => setNewMilestone({ ...newMilestone, due: event.target.value })} placeholder="Dec 12" className="field" />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Owner</span>
              <select value={newMilestone.owner} onChange={(event) => setNewMilestone({ ...newMilestone, owner: event.target.value })} className="field appearance-none bg-ink-850">
                {['Team', ...project.members, project.supervisor].map((owner) => <option key={owner} value={owner}>{owner}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setMilestoneOpen(false)}>Cancel</Button>
            <Button type="submit" size="sm" icon={false} disabled={!newMilestone.title.trim()}>Add milestone</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
