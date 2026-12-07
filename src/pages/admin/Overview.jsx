import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Activity,
  Ban,
  BarChart3,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Download,
  ExternalLink,
  Eye,
  Flag,
  FolderKanban,
  Gauge,
  Globe,
  Layers,
  Server,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  UserPlus,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { PageHead, Panel, MiniMeta, StatCard, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import { AreaChart, BarChart, Donut, Progress } from '../../components/visuals/Charts';
import { Reveal } from '../../components/ui/Motion';
import { activities, adminProjects, adminUsers, analytics, moderationQueue, people } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const ranges = {
  '30d': [32, 38, 35, 46, 42, 55, 58, 54, 66, 72, 78, 86],
  '90d': analytics.growth,
  '12m': [12, 18, 24, 22, 31, 36, 44, 48, 57, 63, 71, 82],
};

const logSeed = [
  { id: 'l1', actor: 'Sana Malik', action: 'approved project', target: 'Signal', time: '12m ago', tone: 'teal' },
  { id: 'l2', actor: 'Sana Malik', action: 'suspended user', target: 'Ananya Rao', time: '38m ago', tone: 'orange' },
  { id: 'l3', actor: 'System', action: 'flagged content', target: 'CryptoSignal Pro', time: '1h ago', tone: 'amber' },
  { id: 'l4', actor: 'Sana Malik', action: 'verified campus lead', target: 'Maya Fernandes', time: '3h ago', tone: 'teal' },
  { id: 'l5', actor: 'System', action: 'new campus application', target: 'COMSATS · Lahore', time: '5h ago', tone: 'blue' },
];

export default function AdminOverview() {
  const { toast } = useApp();
  const [range, setRange] = useState('30d');
  const [queue, setQueue] = useState(moderationQueue.slice(0, 4));
  const [pending, setPending] = useState(adminProjects.filter((project) => project.status === 'In review'));
  const [log, setLog] = useState(logSeed);

  const openReports = queue.reduce((sum, item) => sum + item.reports, 0);
  const newestUsers = useMemo(() => adminUsers.slice(0, 5), []);

  const resolve = (item, action) => {
    setQueue((current) => current.filter((entry) => entry.id !== item.id));
    setLog((current) => [
      { id: `l${Date.now()}`, actor: 'Sana Malik', action: action === 'remove' ? 'removed content' : 'dismissed report', target: item.title, time: 'just now', tone: action === 'remove' ? 'orange' : 'teal' },
      ...current,
    ]);
    toast(action === 'remove' ? 'Content removed and author notified (demo)' : 'Report dismissed — content kept', action === 'remove' ? 'info' : 'success');
  };

  const reviewProject = (project, approve) => {
    setPending((current) => current.filter((entry) => entry.id !== project.id));
    setLog((current) => [
      { id: `l${Date.now()}`, actor: 'Sana Malik', action: approve ? 'approved project' : 'rejected project', target: project.name, time: 'just now', tone: approve ? 'teal' : 'orange' },
      ...current,
    ]);
    toast(approve ? `${project.name} is now live in the gallery` : `${project.name} returned to the author`, approve ? 'success' : 'info');
  };

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Control room · Tuesday 8 December"
        title={<>The network at a <span className="text-orange">glance.</span></>}
        description="Growth, safety, and the queues that need a human decision. Everything here is seeded demo data."
        actions={
          <>
            <Button variant="ghost" size="sm" icon="up" onClick={() => toast('Report export is simulated in this demo', 'info')}>Export report</Button>
            <Button size="sm" icon="arrow" to="/admin/content">Review queue</Button>
          </>
        }
        meta={
          <>
            <MiniMeta icon={ShieldCheck} className="text-teal/70"><span className="text-white/45">Systems operational</span></MiniMeta>
            <MiniMeta icon={Clock}><span className="text-white/45">Last sync 2 min ago</span></MiniMeta>
            <MiniMeta icon={Globe}><span className="text-white/45">180 campuses · 38 countries</span></MiniMeta>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total students" value="12,400" delta={12} note="verified accounts" trend={[42, 48, 52, 58, 64, 72, 79]} tone="orange" />
        <StatCard icon={Activity} label="Monthly active" value="8,420" delta={8} note="68% of network" trend={[28, 32, 31, 38, 42, 46, 52]} tone="teal" />
        <StatCard icon={FolderKanban} label="Projects live" value="942" delta={16} note={`${pending.length} awaiting review`} trend={[18, 22, 21, 27, 30, 34, 39]} tone="violet" />
        <StatCard icon={ShieldAlert} label="Open reports" value={String(openReports)} delta={-6} note={`${queue.length} in queue`} trend={[12, 14, 11, 9, 10, 8, 7]} tone="amber" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.45fr_0.75fr]">
        <div className="space-y-3">
          <Reveal y={16}>
            <Panel
              title="Network growth"
              description="Verified student accounts over time"
              action={
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] p-0.5">
                  {Object.keys(ranges).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setRange(option)}
                      className={cn('rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-wider transition-colors', range === option ? 'bg-white/10 text-white/75' : 'text-white/30 hover:text-white/60')}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              }
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[30px] leading-none tracking-tight text-bone">12,400</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9px] text-teal"><TrendingUp className="h-3 w-3" /> +12.4% this period</p>
                </div>
                <div className="flex gap-5">
                  {[
                    ['New this week', '482'],
                    ['Campus leads', '96'],
                    ['Conversion', '74%'],
                  ].map(([label, value]) => (
                    <div key={label} className="text-right">
                      <p className="font-mono text-[11px] text-white/55">{value}</p>
                      <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <AreaChart data={ranges[range]} height={176} className="mt-4" labels={['W1', 'W3', 'W5', 'W7', 'W9', 'W12']} />
            </Panel>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            <Reveal y={16} delay={0.04}>
              <Panel title="Engagement" description="Weekly active sessions">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[24px] leading-none text-bone">31.2k</p>
                    <p className="mt-1 font-mono text-[8.5px] text-teal">+8.6% vs last week</p>
                  </div>
                  <StatusPill tone="positive">healthy</StatusPill>
                </div>
                <BarChart data={analytics.engagement} height={100} className="mt-4" color="#1fe3a6" labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} />
              </Panel>
            </Reveal>

            <Reveal y={16} delay={0.06}>
              <Panel title="Acquisition mix" description="Where new students arrive from">
                <div className="flex items-center gap-4">
                  <Donut segments={analytics.sources} size={108} thickness={11} centerValue="2.1k" centerLabel="new" />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    {analytics.sources.map((source) => (
                      <div key={source.label} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: source.color }} />
                        <span className="min-w-0 flex-1 truncate text-[9.5px] text-white/40">{source.label}</span>
                        <span className="font-mono text-[8px] text-white/30">{source.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Panel>
            </Reveal>
          </div>

          <Reveal y={16} delay={0.08}>
            <Panel
              title="Moderation queue"
              description="High-signal reports, newest first"
              action={<Link to="/admin/content" className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-white/30 hover:text-orange">Open queue <ArrowUpRight className="h-3 w-3" /></Link>}
              noPadding
            >
              <div className="divide-y divide-white/[0.05]">
                {queue.map((item) => (
                  <div key={item.id} className="flex flex-col gap-2 px-4 py-3 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-5">
                    <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-lg border', item.severity === 'high' ? 'border-orange/25 bg-orange/10 text-orange' : item.severity === 'medium' ? 'border-[#ffc85c]/25 bg-[#ffc85c]/10 text-[#ffc85c]' : 'border-white/10 bg-white/[0.03] text-white/35')}>
                      <Flag className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-medium text-white/70">{item.title}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{item.type} · {item.author} · {item.reason} · {item.reports} reports</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button type="button" onClick={() => resolve(item, 'keep')} className="flex items-center gap-1 rounded-full border border-white/10 px-2 py-1 font-mono text-[7.5px] uppercase tracking-wider text-white/35 transition-colors hover:border-teal/30 hover:text-teal">
                        <Check className="h-2.5 w-2.5" /> Keep
                      </button>
                      <button type="button" onClick={() => resolve(item, 'remove')} className="flex items-center gap-1 rounded-full border border-orange/25 bg-orange/[0.06] px-2 py-1 font-mono text-[7.5px] uppercase tracking-wider text-orange transition-colors hover:bg-orange hover:text-ink-950">
                        <Ban className="h-2.5 w-2.5" /> Remove
                      </button>
                    </div>
                  </div>
                ))}
                {queue.length === 0 && (
                  <div className="flex items-center gap-2 px-5 py-8 text-[11px] text-teal">
                    <CheckCircle2 className="h-4 w-4" /> Queue cleared. Nice work.
                  </div>
                )}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.1}>
            <Panel
              title="Pending project approvals"
              description="Reviewed before they reach the public gallery"
              action={<Link to="/admin/projects" className="font-mono text-[8px] uppercase tracking-wider text-white/30 hover:text-orange">All projects</Link>}
              noPadding
            >
              <div className="divide-y divide-white/[0.05]">
                {pending.map((project) => (
                  <div key={project.id} className="flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:px-5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[#ffc85c]/20 bg-[#ffc85c]/[0.07] text-[#ffc85c]">
                      <FolderKanban className="h-3.5 w-3.5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-medium text-white/70">{project.name}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{project.author} · {project.category} · submitted {project.submitted}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1.5">
                      <button type="button" onClick={() => reviewProject(project, false)} className="rounded-full border border-white/10 px-2 py-1 font-mono text-[7.5px] uppercase tracking-wider text-white/35 transition-colors hover:text-orange">Reject</button>
                      <button type="button" onClick={() => reviewProject(project, true)} className="rounded-full bg-orange px-2 py-1 font-mono text-[7.5px] uppercase tracking-wider text-ink-950">Approve</button>
                    </div>
                  </div>
                ))}
                {pending.length === 0 && (
                  <div className="flex items-center gap-2 px-5 py-8 text-[11px] text-teal">
                    <CheckCircle2 className="h-4 w-4" /> No projects waiting for review.
                  </div>
                )}
              </div>
            </Panel>
          </Reveal>
        </div>

        <div className="space-y-3">
          <Reveal y={16} delay={0.04}>
            <Panel title="System health" description="Last 30 days">
              <div className="flex items-center justify-between rounded-xl border border-teal/15 bg-teal/[0.04] px-3 py-2.5">
                <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-teal"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" /> all systems</span>
                <span className="font-mono text-[9px] text-white/35">99.98%</span>
              </div>
              <div className="mt-3 space-y-2.5">
                {[
                  { label: 'API latency', value: '128 ms', tone: 'teal', icon: Server },
                  { label: 'Queue backlog', value: '4 items', tone: 'teal', icon: Layers },
                  { label: 'Storage', value: '62% used', tone: 'amber', icon: Gauge },
                ].map((row) => (
                  <div key={row.label} className="flex items-center gap-2.5">
                    <row.icon className="h-3 w-3 shrink-0 text-white/25" />
                    <span className="min-w-0 flex-1 text-[10px] text-white/40">{row.label}</span>
                    <span className={cn('font-mono text-[9px]', row.tone === 'teal' ? 'text-teal/80' : 'text-[#ffc85c]')}>{row.value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-3 border-t border-white/[0.06] pt-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">Retention</span>
                  <span className="font-mono text-[9px] text-white/45">{analytics.retention}%</span>
                </div>
                <Progress value={analytics.retention} tone="teal" className="mt-1.5" />
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.07}>
            <Panel title="Top campuses" description="By verified students" noPadding>
              <div className="divide-y divide-white/[0.05]">
                {analytics.topCampuses.map((campus, index) => (
                  <div key={campus.name} className="flex items-center gap-2.5 px-4 py-2.5">
                    <span className="font-mono text-[9px] text-white/20">{String(index + 1).padStart(2, '0')}</span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10.5px] font-medium text-white/55">{campus.name}</span>
                        <span className="font-mono text-[8px] text-white/30">{formatCount(campus.students)}</span>
                      </div>
                      <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <div className="h-full rounded-full bg-orange/60" style={{ width: `${(campus.students / analytics.topCampuses[0].students) * 100}%` }} />
                      </div>
                    </div>
                    <span className="w-8 shrink-0 text-right font-mono text-[8px] text-teal">+{campus.growth}%</span>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.1}>
            <Panel title="New students" description="Latest verified signups" action={<Link to="/admin/users" className="font-mono text-[8px] uppercase tracking-wider text-white/30 hover:text-orange">All users</Link>} noPadding>
              <div className="divide-y divide-white/[0.05]">
                {newestUsers.map((person) => (
                  <div key={person.id} className="flex items-center gap-2.5 px-4 py-2.5">
                    <Avatar name={person.name} size={26} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10.5px] font-medium text-white/60">{person.name}</p>
                      <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/20">{person.campus} · {person.role}</p>
                    </div>
                    <StatusPill tone={person.status === 'Active' ? 'positive' : person.status === 'Pending' ? 'warning' : 'danger'}>{person.status.toLowerCase()}</StatusPill>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.13}>
            <Panel title="Audit log" description="Recent admin actions">
              <div className="space-y-2.5">
                {log.slice(0, 5).map((entry) => (
                  <div key={entry.id} className="flex items-start gap-2">
                    <span className={cn('mt-1 h-1.5 w-1.5 shrink-0 rounded-full', entry.tone === 'teal' ? 'bg-teal' : entry.tone === 'orange' ? 'bg-orange' : entry.tone === 'amber' ? 'bg-[#ffc85c]' : 'bg-[#8fb5ff]')} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] leading-snug text-white/40">
                        <span className="font-medium text-white/60">{entry.actor}</span> {entry.action} <span className="text-white/55">{entry.target}</span>
                      </p>
                      <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/20">{entry.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/admin/analytics" className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[8px] uppercase tracking-wider text-white/25 hover:text-white/60">
                Full audit trail <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.16}>
            <div className="rounded-2xl border border-orange/20 bg-gradient-to-br from-orange/[0.08] to-transparent p-4">
              <div className="flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-orange" />
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-orange/80">Season 02</p>
              </div>
              <p className="mt-2 text-[12px] font-semibold text-white/80">Sprint closes in 23 days</p>
              <p className="mt-0.5 text-[10px] leading-relaxed text-white/35">Project submissions spike in the final week. Consider staffing one extra reviewer.</p>
              <Link to="/admin/projects" className="mt-3 flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-orange/80 hover:text-orange">
                Open submissions <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
