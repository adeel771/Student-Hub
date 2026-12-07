import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Download,
  Eye,
  FolderKanban,
  Globe,
  Layers,
  MousePointerClick,
  RefreshCw,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from 'lucide-react';
import { PageHead, Panel, StatCard, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import { AreaChart, BarChart, Donut, Progress } from '../../components/visuals/Charts';
import { Reveal } from '../../components/ui/Motion';
import { analytics } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const series = {
  students: analytics.growth,
  sessions: analytics.engagement,
  projects: [8, 12, 11, 16, 19, 24, 22, 31, 36, 41, 48, 56],
};

const ranges = {
  '30 days': series.students.slice(-8),
  '90 days': series.students,
  '12 months': [14, 20, 18, 27, 31, 29, 38, 44, 41, 52, 61, 72],
};

const funnel = [
  { label: 'Visited a landing page', value: 100, users: '18.4k', color: '#ff5a1f' },
  { label: 'Created an account', value: 68, users: '12.5k', color: '#ff7a45' },
  { label: 'Completed profile', value: 52, users: '9.6k', color: '#ff9b6a' },
  { label: 'Joined a community', value: 38, users: '7.0k', color: '#1fe3a6' },
  { label: 'Published a project', value: 17, users: '3.1k', color: '#7c6cff' },
];

const featureUsage = [
  { label: 'AI Idea Lab', value: 78, sessions: '6.4k', tone: 'orange' },
  { label: 'Community feed', value: 64, sessions: '5.3k', tone: 'teal' },
  { label: 'FYP workspace', value: 42, sessions: '3.5k', tone: 'violet' },
  { label: 'Project gallery', value: 38, sessions: '3.1k', tone: 'amber' },
  { label: 'Leaderboard', value: 26, sessions: '2.1k', tone: 'blue' },
];

const cohort = [
  { label: 'Sep 2026', values: [100, 74, 61, 54, 48] },
  { label: 'Oct 2026', values: [100, 78, 66, 58, null] },
  { label: 'Nov 2026', values: [100, 81, 69, null, null] },
  { label: 'Dec 2026', values: [100, 84, null, null, null] },
];

const metricLabels = {
  students: { label: 'New students', color: '#ff5a1f', total: '2,148', delta: '+12.4%' },
  sessions: { label: 'Active sessions', color: '#1fe3a6', total: '31.2k', delta: '+8.6%' },
  projects: { label: 'Projects published', color: '#9b6bff', total: '942', delta: '+16.2%' },
};

export default function AdminAnalytics() {
  const { toast } = useApp();
  const [metric, setMetric] = useState('students');
  const [range, setRange] = useState('90 days');
  const [device, setDevice] = useState('all');

  const data = useMemo(() => (range === '90 days' ? series[metric] : range === '30 days' ? series[metric].slice(-8) : ranges['12 months']), [metric, range]);
  const active = metricLabels[metric];

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Analytics · Season 02"
        title={<>Evidence over <span className="text-orange">instinct.</span></>}
        description="A quiet dashboard for the numbers that should change a decision: growth quality, retention, and where students actually spend time."
        actions={
          <>
            <Button variant="ghost" size="sm" icon={null} onClick={() => toast('Metrics refreshed (demo)', 'info')}>
              <RefreshCw className="h-3.5 w-3.5" /> Refresh
            </Button>
            <Button size="sm" icon="up" onClick={() => toast('Analytics export is simulated in this demo', 'info')}>Export report</Button>
          </>
        }
        meta={
          <>
            <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-white/25"><CalendarDays className="h-3 w-3" /> Data through 8 Dec 2026</span>
            <span className="flex items-center gap-1.5 font-mono text-[8.5px] uppercase tracking-wider text-white/25"><Layers className="h-3 w-3" /> Seeded demo dataset</span>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Monthly active" value="8,420" delta={8} note="68% of network" trend={[28, 32, 31, 38, 42, 46, 52]} tone="orange" />
        <StatCard icon={TrendingUp} label="Net growth" value="+12.4%" delta={3} note="rolling 90 days" trend={[16, 19, 18, 24, 27, 31, 35]} tone="teal" />
        <StatCard icon={Target} label="D30 retention" value={`${analytics.retention}%`} delta={4} note="cohort average" trend={[48, 51, 54, 58, 61, 64, 68]} tone="violet" />
        <StatCard icon={MousePointerClick} label="Activation" value="74%" delta={6} note="profile → first project" trend={[42, 48, 51, 58, 61, 68, 74]} tone="amber" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_0.8fr]">
        <div className="space-y-3">
          <Reveal y={16}>
            <Panel
              title="Growth trend"
              description={`${active.label} · ${range}`}
              action={
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] p-0.5">
                  {Object.keys(metricLabels).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setMetric(option)}
                      className={cn('rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-wider transition-colors', metric === option ? 'bg-white/10 text-white/75' : 'text-white/30 hover:text-white/60')}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              }
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[30px] leading-none tracking-tight text-bone">{active.total}</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9px]" style={{ color: active.color }}>
                    <ArrowUpRight className="h-3 w-3" /> {active.delta} vs previous period
                  </p>
                </div>
                <select value={range} onChange={(event) => setRange(event.target.value)} className="h-8 rounded-lg border border-white/10 bg-[#0d0d11] px-2.5 text-[10px] text-white/45">
                  {Object.keys(ranges).map((option) => <option key={option} value={option}>{option}</option>)}
                </select>
              </div>
              <AreaChart data={data} color={active.color} height={190} className="mt-4" labels={['W1', 'W4', 'W7', 'W10', 'W12']} />
            </Panel>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            <Reveal y={16} delay={0.04}>
              <Panel title="Sessions by day" description="Weekly active sessions">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-mono text-[24px] leading-none text-bone">4.6k</p>
                    <p className="mt-1 font-mono text-[8.5px] text-teal">peak on Wednesday</p>
                  </div>
                  <StatusPill tone="positive">+9%</StatusPill>
                </div>
                <BarChart data={[54, 68, 82, 71, 76, 52, 46]} height={108} className="mt-4" color="#1fe3a6" labels={['M', 'T', 'W', 'T', 'F', 'S', 'S']} />
              </Panel>
            </Reveal>

            <Reveal y={16} delay={0.06}>
              <Panel title="Traffic sources" description="New student acquisition">
                <div className="flex items-center gap-3">
                  <Donut segments={analytics.sources} size={104} thickness={11} centerValue="2.1k" centerLabel="new" />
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
            <Panel title="Activation funnel" description="From first visit to first published project" noPadding>
              <div className="space-y-3 p-4 sm:p-5">
                {funnel.map((step, index) => (
                  <div key={step.label}>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[10.5px] text-white/45">
                        <span className="font-mono text-[8px] text-white/20">{String(index + 1).padStart(2, '0')}</span>
                        {step.label}
                      </span>
                      <span className="font-mono text-[8px] text-white/30">{step.users} · {step.value}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full transition-[width] duration-700" style={{ width: `${step.value}%`, background: step.color }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between border-t border-white/[0.06] px-4 py-3 sm:px-5">
                <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">Biggest drop-off</span>
                <span className="font-mono text-[8px] uppercase tracking-wider text-orange">profile completion · −16%</span>
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.1}>
            <Panel title="Retention cohorts" description="Percentage of students still active after signup" noPadding>
              <div className="overflow-x-auto" data-lenis-prevent>
                <table className="w-full min-w-[520px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="px-4 py-2.5 font-mono text-[8px] font-normal uppercase tracking-wider text-white/25">Cohort</th>
                      {['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'].map((label) => (
                        <th key={label} className="px-3 py-2.5 text-center font-mono text-[8px] font-normal uppercase tracking-wider text-white/25">{label}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {cohort.map((row) => (
                      <tr key={row.label} className="border-b border-white/[0.04] last:border-0">
                        <td className="px-4 py-2.5 font-mono text-[8.5px] text-white/35">{row.label}</td>
                        {row.values.map((value, index) => (
                          <td key={index} className="px-1.5 py-2 text-center">
                            {value === null ? (
                              <span className="text-white/15">—</span>
                            ) : (
                              <span
                                className="mx-auto grid h-7 min-w-[48px] place-items-center rounded font-mono text-[8px]"
                                style={{
                                  background: `rgba(31,227,166,${(value / 100) * 0.18})`,
                                  color: value > 60 ? '#1fe3a6' : 'rgba(255,255,255,0.4)',
                                }}
                              >
                                {value}%
                              </span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          </Reveal>
        </div>

        <div className="space-y-3">
          <Reveal y={16} delay={0.04}>
            <Panel title="Top campuses" description="Verified students · growth">
              <div className="space-y-2.5">
                {analytics.topCampuses.map((campus, index) => (
                  <div key={campus.name}>
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2 text-[10.5px] text-white/45">
                        <span className="font-mono text-[8px] text-white/20">{String(index + 1).padStart(2, '0')}</span>
                        {campus.name}
                      </span>
                      <span className="font-mono text-[8px] text-white/30">{formatCount(campus.students)} <span className="text-teal">+{campus.growth}%</span></span>
                    </div>
                    <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className="h-full rounded-full bg-orange/70" style={{ width: `${(campus.students / analytics.topCampuses[0].students) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" onClick={() => toast('Campus drill-down is a demo placeholder', 'info')} className="mt-3 flex w-full items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[8px] uppercase tracking-wider text-white/25 hover:text-white/60">
                Campus drill-down <ArrowUpRight className="h-3 w-3" />
              </button>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.07}>
            <Panel title="Feature usage" description="Sessions that touch each surface" noPadding>
              <div className="divide-y divide-white/[0.05]">
                {featureUsage.map((feature) => (
                  <div key={feature.label} className="px-4 py-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-white/45">{feature.label}</span>
                      <span className="font-mono text-[8px] text-white/25">{feature.sessions}</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-white/[0.06]">
                      <div className={cn('h-full rounded-full', feature.tone === 'orange' ? 'bg-orange' : feature.tone === 'teal' ? 'bg-teal' : feature.tone === 'violet' ? 'bg-[#9b6bff]' : feature.tone === 'amber' ? 'bg-[#ffc85c]' : 'bg-[#8fb5ff]')} style={{ width: `${feature.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.1}>
            <Panel title="Devices" description="Where the network shows up">
              <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] p-0.5">
                {['all', 'desktop', 'mobile'].map((option) => (
                  <button key={option} type="button" onClick={() => setDevice(option)} className={cn('flex-1 rounded-full px-2 py-1 font-mono text-[8px] uppercase tracking-wider transition-colors', device === option ? 'bg-white/10 text-white/70' : 'text-white/30 hover:text-white/60')}>
                    {option}
                  </button>
                ))}
              </div>
              <div className="mt-3 space-y-2.5">
                {(device === 'mobile'
                  ? [{ label: 'iOS', value: 34 }, { label: 'Android', value: 26 }]
                  : device === 'desktop'
                    ? [{ label: 'Desktop', value: 62 }, { label: 'Tablet', value: 8 }]
                    : [{ label: 'Desktop', value: 58 }, { label: 'iOS', value: 24 }, { label: 'Android', value: 14 }, { label: 'Tablet', value: 4 }]
                ).map((row) => (
                  <div key={row.label}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-white/40">{row.label}</span>
                      <span className="font-mono text-[8px] text-white/30">{row.value}%</span>
                    </div>
                    <Progress value={row.value} tone={row.label === 'Desktop' ? 'orange' : row.label === 'iOS' ? 'teal' : row.label === 'Android' ? 'violet' : 'amber'} height="h-1" className="mt-1" />
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.13}>
            <div className="rounded-2xl border border-teal/20 bg-teal/[0.04] p-4">
              <div className="flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-teal" />
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-teal/80">What moved</p>
              </div>
              <p className="mt-2 text-[11.5px] font-semibold text-white/75">The FYP workspace is the retention lever</p>
              <p className="mt-1 text-[10px] leading-relaxed text-white/35">
                Students who create an FYP workspace in week one are 2.4× more likely to still be active in week four. Consider surfacing it in onboarding.
              </p>
            </div>
          </Reveal>

          <Reveal y={16} delay={0.16}>
            <Panel title="Report notes" description="Exports include seeded disclaimers">
              <div className="space-y-2">
                {[
                  { label: 'Weekly board summary', icon: BarChart3 },
                  { label: 'Campus comparison', icon: Globe },
                  { label: 'FYP retention deep-dive', icon: Activity },
                ].map((item) => (
                  <button key={item.label} type="button" onClick={() => toast(`${item.label} export queued (demo)`, 'info')} className="flex w-full items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2 text-left transition-colors hover:border-white/20">
                    <item.icon className="h-3.5 w-3.5 text-white/25" />
                    <span className="min-w-0 flex-1 text-[10px] text-white/45">{item.label}</span>
                    <Download className="h-3 w-3 text-white/20" />
                  </button>
                ))}
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
