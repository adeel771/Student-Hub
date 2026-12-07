import { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowUpRight,
  Ban,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Eye,
  Flag,
  Gavel,
  MessageSquare,
  Search,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Trash2,
  TrendingUp,
  X,
} from 'lucide-react';
import { PageHead, Panel, StatCard, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Modal from '../../components/ui/Modal';
import Tabs from '../../components/ui/Tabs';
import { moderationQueue } from '../../lib/data';
import { cn } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const policyRules = [
  { label: 'Academic integrity', detail: 'No selling assignments, solutions, or exam answers.', tone: 'orange' },
  { label: 'Honest claims', detail: 'Projects must not overstate users, funding, or AI capability.', tone: 'amber' },
  { label: 'Respectful critique', detail: 'Critique the work, never the person.', tone: 'teal' },
  { label: 'No spam or scraped data', detail: 'Repetitive promotion and leaked personal data are removed.', tone: 'violet' },
];

const seedLog = [
  { id: 'c1', moderator: 'Sana Malik', action: 'Removed post', target: '“Free notes for every course”', reason: 'Spam · 12 reports', time: 'Yesterday · 16:20', tone: 'orange' },
  { id: 'c2', moderator: 'Sana Malik', action: 'Dismissed report', target: '“CryptoSignal Pro”', reason: 'Claims reviewed · author clarified', time: 'Yesterday · 11:04', tone: 'teal' },
  { id: 'c3', moderator: 'Adeel Raza', action: 'Warned user', target: 'Hamza Sheikh', reason: 'Harassment · first warning', time: 'Dec 06 · 09:12', tone: 'amber' },
];

const typeIcons = { post: MessageSquare, project: Sparkles, comment: Flag };

export default function AdminContent() {
  const { toast } = useApp();
  const [tab, setTab] = useState('all');
  const [query, setQuery] = useState('');
  const [queue, setQueue] = useState(moderationQueue);
  const [resolved, setResolved] = useState([]);
  const [confirm, setConfirm] = useState(null);
  const [log, setLog] = useState(seedLog);

  const counts = {
    post: queue.filter((item) => item.type === 'post').length,
    project: queue.filter((item) => item.type === 'project').length,
    comment: queue.filter((item) => item.type === 'comment').length,
  };

  const visible = useMemo(
    () =>
      queue.filter((item) => {
        const matchTab = tab === 'all' || item.type === tab;
        const matchQuery =
          !query.trim() ||
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.author.toLowerCase().includes(query.toLowerCase()) ||
          item.reason.toLowerCase().includes(query.toLowerCase());
        return matchTab && matchQuery;
      }),
    [queue, tab, query],
  );

  const resolve = (item, action) => {
    setQueue((current) => current.filter((entry) => entry.id !== item.id));
    setResolved((current) => [{ ...item, action }, ...current]);
    setLog((current) => [
      {
        id: `c${Date.now()}`,
        moderator: 'Sana Malik',
        action: action === 'remove' ? 'Removed content' : action === 'escalate' ? 'Escalated content' : 'Dismissed report',
        target: item.title,
        reason: `${item.reason} · ${item.reports} reports`,
        time: 'just now',
        tone: action === 'remove' ? 'orange' : action === 'escalate' ? 'amber' : 'teal',
      },
      ...current,
    ]);
    setConfirm(null);
    toast(
      action === 'remove' ? 'Content removed and author notified (demo)' : action === 'escalate' ? 'Escalated to the campus lead' : 'Report dismissed — content kept',
      action === 'escalate' ? 'info' : 'success',
    );
  };

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Trust & safety · moderation"
        title={<>Keep the network <span className="text-orange">useful.</span></>}
        description="Review reports with context, document the decision, and protect the people doing real work."
        actions={<Button size="sm" variant="ghost" icon="arrow" to="/admin/projects">Project approvals</Button>}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={ShieldAlert} label="Open reports" value={String(queue.length)} note="across all content types" tone="orange" />
        <StatCard icon={Flag} label="Reports this week" value="23" delta={-14} note="down from 27" trend={[9, 11, 10, 8, 8, 7, 6]} tone="amber" />
        <StatCard icon={CheckCircle2} label="Resolved this month" value="184" delta={22} note="median 3.2h response" trend={[12, 15, 14, 18, 21, 24, 27]} tone="teal" />
        <StatCard icon={Gavel} label="Accounts actioned" value="7" note="2 suspended · 5 warned" tone="violet" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.55fr_0.75fr]">
        <div className="space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Tabs
              tabs={[
                { value: 'all', label: 'All reports', count: queue.length },
                { value: 'post', label: 'Posts', count: counts.post },
                { value: 'project', label: 'Projects', count: counts.project },
                { value: 'comment', label: 'Comments', count: counts.comment },
              ]}
              value={tab}
              onChange={setTab}
              size="sm"
              className="sm:max-w-lg"
            />
            <div className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3">
              <Search className="h-3.5 w-3.5 text-white/25" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search reports" className="w-full bg-transparent text-[11.5px] text-white/75 placeholder:text-white/25 sm:w-36" />
              {query && <button type="button" onClick={() => setQuery('')} className="text-white/25 hover:text-white" aria-label="Clear search"><X className="h-3 w-3" /></button>}
            </div>
          </div>

          <div className="space-y-2.5">
            {visible.map((item) => {
              const Icon = typeIcons[item.type] || Flag;
              return (
                <article key={item.id} className="rounded-2xl border border-white/[0.07] bg-ink-900 p-4 transition-colors hover:border-white/15">
                  <div className="flex items-start gap-3">
                    <span className={cn('grid h-9 w-9 shrink-0 place-items-center rounded-xl border', item.severity === 'high' ? 'border-orange/25 bg-orange/10 text-orange' : item.severity === 'medium' ? 'border-[#ffc85c]/25 bg-[#ffc85c]/10 text-[#ffc85c]' : 'border-white/10 bg-white/[0.03] text-white/35')}>
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusPill tone={item.severity === 'high' ? 'danger' : item.severity === 'medium' ? 'warning' : 'neutral'}>{item.severity} severity</StatusPill>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">{item.type} · {item.time}</span>
                        <span className="ml-auto flex items-center gap-1 rounded-full border border-orange/20 bg-orange/[0.05] px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-orange">
                          <Flag className="h-2.5 w-2.5" /> {item.reports} reports
                        </span>
                      </div>
                      <p className="mt-2 text-[13px] font-medium leading-snug text-white/75">{item.title}</p>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">
                        {item.author} · {item.community} · {item.reason}
                      </p>

                      <div className="mt-3 rounded-lg border border-white/[0.05] bg-white/[0.02] px-3 py-2">
                        <div className="flex items-center gap-1.5">
                          <Eye className="h-3 w-3 text-white/25" />
                          <span className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">Context preview</span>
                        </div>
                        <p className="mt-1 text-[10.5px] leading-relaxed text-white/35">
                          The reported content is hidden in this demo. In production the full post, comment thread, and author history appear here before a decision.
                        </p>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-1.5">
                        <button type="button" onClick={() => setConfirm({ item, action: 'remove' })} className="flex items-center gap-1.5 rounded-full border border-orange/25 bg-orange/[0.06] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-wider text-orange transition-colors hover:bg-orange hover:text-ink-950">
                          <Trash2 className="h-3 w-3" /> Remove
                        </button>
                        <button type="button" onClick={() => resolve(item, 'keep')} className="flex items-center gap-1.5 rounded-full border border-teal/25 bg-teal/[0.05] px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-wider text-teal transition-colors hover:bg-teal/15">
                          <Check className="h-3 w-3" /> Keep content
                        </button>
                        <button type="button" onClick={() => setConfirm({ item, action: 'escalate' })} className="flex items-center gap-1.5 rounded-full border border-white/10 px-2.5 py-1.5 font-mono text-[8px] uppercase tracking-wider text-white/35 transition-colors hover:border-[#ffc85c]/30 hover:text-[#ffc85c]">
                          <TrendingUp className="h-3 w-3" /> Escalate
                        </button>
                        <span className="ml-auto hidden font-mono text-[7.5px] uppercase tracking-wider text-white/20 sm:block">action logged</span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}

            {visible.length === 0 && (
              <div className="rounded-2xl border border-teal/20 bg-teal/[0.03] px-6 py-14 text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-teal/10 text-teal">
                  <ShieldCheck className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[13px] font-semibold text-white/70">Queue is clear</p>
                <p className="mx-auto mt-1 max-w-sm text-[11px] leading-relaxed text-white/30">
                  No open reports match this view. Resolved decisions are recorded in the audit log below.
                </p>
              </div>
            )}
          </div>

          <Panel title="Recent decisions" description="A trail your campus leads can audit" noPadding>
            <div className="divide-y divide-white/[0.05]">
              {log.slice(0, 5).map((entry) => (
                <div key={entry.id} className="flex items-start gap-3 px-4 py-3 sm:px-5">
                  <span className={cn('mt-1 h-1.5 w-1.5 shrink-0 rounded-full', entry.tone === 'orange' ? 'bg-orange' : entry.tone === 'teal' ? 'bg-teal' : 'bg-[#ffc85c]')} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] leading-snug text-white/55">
                      <span className="font-semibold text-white/75">{entry.moderator}</span> · {entry.action} <span className="text-white/65">{entry.target}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{entry.reason} · {entry.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="space-y-3">
          <Panel title="Content policy" description="Make the standard legible">
            <div className="space-y-2">
              {policyRules.map((rule) => (
                <div key={rule.label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className={cn('h-1.5 w-1.5 rounded-full', rule.tone === 'orange' ? 'bg-orange' : rule.tone === 'amber' ? 'bg-[#ffc85c]' : rule.tone === 'teal' ? 'bg-teal' : 'bg-[#c4a5ff]')} />
                    <p className="text-[10.5px] font-semibold text-white/55">{rule.label}</p>
                  </div>
                  <p className="mt-1 text-[9.5px] leading-relaxed text-white/30">{rule.detail}</p>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => toast('Policy editor is not connected in this demo', 'info')} className="mt-3 flex w-full items-center justify-between rounded-lg border border-white/[0.06] px-3 py-2 text-left font-mono text-[8px] uppercase tracking-wider text-white/30 transition-colors hover:border-white/20 hover:text-white/60">
              Edit policy <ChevronRight className="h-3 w-3" />
            </button>
          </Panel>

          <Panel title="By content type" description="Open reports distribution">
            <div className="space-y-2.5">
              {[
                { label: 'Posts', value: counts.post, total: queue.length || 1, tone: 'bg-orange' },
                { label: 'Projects', value: counts.project, total: queue.length || 1, tone: 'bg-[#ffc85c]' },
                { label: 'Comments', value: counts.comment, total: queue.length || 1, tone: 'bg-teal' },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-white/40">{row.label}</span>
                    <span className="font-mono text-[8px] text-white/30">{row.value}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
                    <div className={cn('h-full rounded-full', row.tone)} style={{ width: `${(row.value / row.total) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 border-t border-white/[0.06] pt-3">
              <div className="flex items-center gap-1.5">
                <Clock className="h-3 w-3 text-white/25" />
                <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Average first response</p>
              </div>
              <p className="mt-1 font-mono text-[18px] text-bone">3.2h</p>
              <p className="font-mono text-[8px] uppercase tracking-wider text-teal">under the 6h target</p>
            </div>
          </Panel>

          <Panel title="Reported users" description="Accounts with repeated flags" noPadding>
            <div className="divide-y divide-white/[0.05]">
              {[
                { name: 'Ananya Rao', reports: 3, status: 'Suspended' },
                { name: 'Hamza Sheikh', reports: 2, status: 'Active' },
                { name: 'Noor Fatima', reports: 1, status: 'Active' },
              ].map((person) => (
                <div key={person.name} className="flex items-center gap-2.5 px-4 py-2.5">
                  <Avatar name={person.name} size={26} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10.5px] font-medium text-white/60">{person.name}</p>
                    <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/20">{person.reports} reports this season</p>
                  </div>
                  <StatusPill tone={person.status === 'Suspended' ? 'danger' : 'neutral'}>{person.status.toLowerCase()}</StatusPill>
                </div>
              ))}
            </div>
          </Panel>

          <div className="rounded-2xl border border-orange/20 bg-orange/[0.04] p-4">
            <div className="flex items-start gap-2.5">
              <AlertOctagon className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
              <div>
                <p className="text-[11px] font-semibold text-white/70">Academic integrity is the top risk</p>
                <p className="mt-1 text-[10px] leading-relaxed text-white/35">
                  74% of high-severity reports this month involved selling assignments. Consider a campus-wide reminder before finals.
                </p>
                <button type="button" onClick={() => toast('Broadcast composer is a demo placeholder', 'info')} className="mt-2 flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-orange/80 hover:text-orange">
                  Draft broadcast <ArrowUpRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal open={Boolean(confirm)} onClose={() => setConfirm(null)} title={confirm?.action === 'remove' ? 'Remove this content?' : 'Escalate to campus lead?'} size="sm">
        <div className="p-5">
          <p className="text-[12px] leading-relaxed text-white/50">
            {confirm?.action === 'remove'
              ? 'The content will be hidden immediately, the author notified, and a reason recorded in the audit log. This is a demo action only.'
              : 'The report moves to the campus lead queue with your notes. Content stays visible while it is reviewed.'}
          </p>
          <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2">
            <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">Report</p>
            <p className="mt-1 text-[10.5px] text-white/55">{confirm?.item?.title}</p>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={false} onClick={() => setConfirm(null)}>Cancel</Button>
            <Button size="sm" icon={false} onClick={() => resolve(confirm.item, confirm.action)}>
              {confirm?.action === 'remove' ? 'Remove content' : 'Escalate'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
