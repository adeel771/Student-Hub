import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Bell,
  Check,
  ChevronRight,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Laptop,
  Lock,
  LogOut,
  Mail,
  Monitor,
  Moon,
  Palette,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Trash2,
  UserRound,
} from 'lucide-react';
import { PageHead, Panel, MiniMeta, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Modal from '../../components/ui/Modal';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';

const sections = [
  { id: 'account', label: 'Account', icon: UserRound, note: 'Identity and campus' },
  { id: 'notifications', label: 'Notifications', icon: Bell, note: 'What reaches you' },
  { id: 'privacy', label: 'Privacy', icon: Lock, note: 'Who sees what' },
  { id: 'appearance', label: 'Appearance', icon: Palette, note: 'Theme and accent' },
  { id: 'security', label: 'Security', icon: ShieldCheck, note: 'Sessions and data' },
];

const notificationSeed = [
  { id: 'project', label: 'Project feedback', note: 'Comments and likes on your public projects', value: true, channel: 'in-app' },
  { id: 'community', label: 'Community replies', note: 'Replies to your posts and mentions', value: true, channel: 'in-app' },
  { id: 'fyp', label: 'FYP deadlines', note: 'Milestone reminders and supervisor reviews', value: true, channel: 'email' },
  { id: 'weekly', label: 'Weekly momentum digest', note: 'Your points, rank movement, and streak', value: false, channel: 'email' },
  { id: 'recruiters', label: 'Recruiter messages', note: 'Only from verified talent partners', value: true, channel: 'in-app' },
  { id: 'product', label: 'Product updates', note: 'New features and season announcements', value: false, channel: 'email' },
];

const privacySeed = [
  { id: 'profile', label: 'Public profile', note: 'Projects, badges, and skills are discoverable', value: true },
  { id: 'email', label: 'Campus email', note: 'Visible only to signed-in students', value: false },
  { id: 'activity', label: 'Activity trail', note: 'Show your contributions on your profile', value: true },
  { id: 'recruiter', label: 'Recruiter search', note: 'Let verified partners find your profile', value: true },
  { id: 'analytics', label: 'Product analytics', note: 'Anonymous usage to improve the demo', value: false },
];

function Toggle({ on, onClick, label }) {
  return (
    <button type="button" onClick={onClick} role="switch" aria-checked={on} aria-label={label} className={cn('h-5 w-9 shrink-0 rounded-full p-0.5 transition-colors', on ? 'bg-orange' : 'bg-white/15')}>
      <span className={cn('block h-4 w-4 rounded-full bg-ink-950 transition-transform', on && 'translate-x-4')} />
    </button>
  );
}

export default function Settings() {
  const { user, updateUser, logout, resetDemo, toast } = useApp();
  const navigate = useNavigate();
  const [active, setActive] = useState('account');
  const [form, setForm] = useState({
    name: user?.name || 'Aarav Mehta',
    handle: user?.handle || 'aaravbuilds',
    email: user?.email || 'aarav@nust.edu.pk',
    campus: user?.campus || 'NUST · Computer Science',
  });
  const [notifications, setNotifications] = useState(notificationSeed);
  const [privacy, setPrivacy] = useState(privacySeed);
  const [accent, setAccent] = useState('orange');
  const [resetOpen, setResetOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [passwordOpen, setPasswordOpen] = useState(false);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  const saveAccount = (event) => {
    event.preventDefault();
    if (form.name.trim().length < 2 || !form.email.includes('@')) {
      toast('Use a valid name and campus email', 'info');
      return;
    }
    updateUser({ name: form.name.trim(), handle: form.handle.trim().replace(/^@/, ''), email: form.email.trim(), campus: form.campus.trim() });
    toast('Account details saved for this demo');
  };

  const toggleNotification = (id) => {
    setNotifications((current) => current.map((item) => (item.id === id ? { ...item, value: !item.value } : item)));
    toast('Notification preference saved locally');
  };

  const togglePrivacy = (id) => {
    setPrivacy((current) => current.map((item) => (item.id === id ? { ...item, value: !item.value } : item)));
    toast('Privacy preference saved locally');
  };

  const updatePassword = (event) => {
    event.preventDefault();
    if (passwords.next.length < 8) {
      toast('Use at least 8 characters for the new password', 'info');
      return;
    }
    if (passwords.next !== passwords.confirm) {
      toast('The new passwords do not match', 'info');
      return;
    }
    setPasswordOpen(false);
    setPasswords({ current: '', next: '', confirm: '' });
    toast('Password updated (demo only — nothing is transmitted)', 'info');
  };

  const doReset = () => {
    resetDemo();
    setResetOpen(false);
    toast('Demo data cleared — reloading', 'info');
    window.setTimeout(() => window.location.reload(), 700);
  };

  const doDelete = () => {
    resetDemo();
    logout();
    setDeleteOpen(false);
    toast('Demo account deleted', 'info');
    navigate('/');
  };

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Settings · local preferences"
        title={<>Make it <span className="text-orange">yours.</span></>}
        description="Account details, notification rules, privacy, and the visual system. Everything here is local to this browser."
        actions={<Button to="/dashboard/profile" variant="ghost" size="sm" icon="up">View public profile</Button>}
        meta={
          <>
            <MiniMeta icon={ShieldCheck}><span className="text-white/45">Demo account · no server</span></MiniMeta>
            <MiniMeta icon={Laptop}><span className="text-white/45">Signed in on this device</span></MiniMeta>
          </>
        }
      />

      <div className="grid gap-3 lg:grid-cols-[240px_1fr]">
        <aside className="rounded-2xl border border-white/[0.07] bg-ink-900 p-2">
          <div className="flex items-center gap-2.5 px-2.5 py-3">
            <Avatar name={form.name} size={36} online />
            <div className="min-w-0">
              <p className="truncate text-[12px] font-semibold text-white/80">{form.name}</p>
              <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{user?.role || 'student'} · {form.campus.split('·')[0].trim()}</p>
            </div>
          </div>
          <div className="my-1 h-px bg-white/[0.06]" />
          <nav className="space-y-0.5">
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                onClick={() => setActive(section.id)}
                className={cn(
                  'group flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left transition-colors',
                  active === section.id ? 'bg-white/[0.06] text-white' : 'text-white/40 hover:bg-white/[0.03] hover:text-white/75',
                )}
              >
                <section.icon className={cn('h-4 w-4 shrink-0', active === section.id ? 'text-orange' : 'text-white/25')} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[12px] font-medium">{section.label}</span>
                  <span className="block truncate font-mono text-[7.5px] uppercase tracking-wider text-white/20">{section.note}</span>
                </span>
                <ChevronRight className={cn('h-3 w-3 shrink-0', active === section.id ? 'text-orange/60' : 'text-white/15')} />
              </button>
            ))}
          </nav>
          <div className="my-1 h-px bg-white/[0.06]" />
          <button
            type="button"
            onClick={() => setActive('danger')}
            className={cn(
              'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2.5 text-left text-[12px] transition-colors',
              active === 'danger' ? 'bg-orange/[0.08] text-orange' : 'text-orange/60 hover:bg-orange/[0.05] hover:text-orange',
            )}
          >
            <AlertTriangle className="h-4 w-4" /> Danger zone
          </button>
        </aside>

        <div className="space-y-3">
          {active === 'account' && (
            <>
              <Panel title="Account details" description="How you appear across the network">
                <form onSubmit={saveAccount}>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <div className="relative">
                      <Avatar name={form.name} size={64} />
                      <button type="button" onClick={() => toast('Avatar uploads are simulated in this demo', 'info')} className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full border-2 border-ink-900 bg-orange text-ink-950" aria-label="Change avatar">
                        <Sparkles className="h-3 w-3" />
                      </button>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-white/80">{form.name}</p>
                      <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-wider text-white/25">@{form.handle} · joined Aug 2026</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-2">
                        <StatusPill tone="positive"><Check className="h-2.5 w-2.5" /> verified student</StatusPill>
                        <span className="font-mono text-[8px] uppercase tracking-wider text-white/20">Profile 84% complete</span>
                      </div>
                    </div>
                    <div className="sm:ml-auto">
                      <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => toast('Photo upload is a placeholder', 'info')}>Change photo</Button>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 border-t border-white/[0.06] pt-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Full name</span>
                      <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} className="field" />
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Handle</span>
                      <div className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 focus-within:border-orange/50">
                        <span className="font-mono text-[13px] text-white/25">@</span>
                        <input value={form.handle} onChange={(event) => setForm({ ...form, handle: event.target.value })} className="w-full bg-transparent text-[13.5px] text-bone" />
                      </div>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus email</span>
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 focus-within:border-orange/50">
                        <Mail className="h-4 w-4 shrink-0 text-white/25" />
                        <input type="email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} className="w-full bg-transparent text-[13.5px] text-bone" />
                      </div>
                    </label>
                    <label className="block">
                      <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus</span>
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 focus-within:border-orange/50">
                        <Globe className="h-4 w-4 shrink-0 text-white/25" />
                        <input value={form.campus} onChange={(event) => setForm({ ...form, campus: event.target.value })} className="w-full bg-transparent text-[13.5px] text-bone" />
                      </div>
                    </label>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">Changes are stored in localStorage</p>
                    <Button type="submit" size="sm" icon={false}>Save changes</Button>
                  </div>
                </form>
              </Panel>

              <Panel title="Academic profile" description="Read-only fields from your campus record">
                <div className="grid gap-2 sm:grid-cols-2">
                  {[
                    ['Degree', 'BS Computer Science'],
                    ['Year', 'Second year · 2026–27'],
                    ['Campus ID', 'NUST-CS-2026-1842'],
                    ['Verification', 'Verified via campus email'],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{label}</p>
                      <p className="mt-1 text-[11.5px] text-white/55">{value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal/70" />
                  <p className="text-[10px] leading-relaxed text-white/30">To change academic fields, contact your campus program administrator. This demo does not connect to a registrar.</p>
                </div>
              </Panel>
            </>
          )}

          {active === 'notifications' && (
            <>
              <Panel title="Notification rules" description="Choose the signal, skip the noise" noPadding>
                <div className="divide-y divide-white/[0.05]">
                  {notifications.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/35">
                        <Bell className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] font-medium text-white/65">{item.label}</p>
                        <p className="mt-0.5 text-[10px] text-white/30">{item.note}</p>
                      </div>
                      <span className="hidden shrink-0 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/25 sm:block">{item.channel}</span>
                      <Toggle on={item.value} onClick={() => toggleNotification(item.id)} label={item.label} />
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Quiet hours" description="No pings while you are in class">
                <div className="grid gap-2 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">From</span>
                    <select className="field appearance-none bg-ink-850" defaultValue="22:00">
                      {['21:00', '22:00', '23:00', '00:00'].map((time) => <option key={time} value={time}>{time}</option>)}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Until</span>
                    <select className="field appearance-none bg-ink-850" defaultValue="07:00">
                      {['06:00', '07:00', '08:00', '09:00'].map((time) => <option key={time} value={time}>{time}</option>)}
                    </select>
                  </label>
                </div>
                <button type="button" onClick={() => toast('Quiet hours saved locally')} className="mt-3 rounded-lg border border-white/10 px-3 py-2 text-[10.5px] text-white/45 transition-colors hover:border-white/25 hover:text-white">
                  Save quiet hours
                </button>
              </Panel>
            </>
          )}

          {active === 'privacy' && (
            <>
              <Panel title="Privacy controls" description="Your public profile is a choice, not a default" noPadding>
                <div className="divide-y divide-white/[0.05]">
                  {privacy.map((item) => (
                    <div key={item.id} className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/35">
                        {item.value ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] font-medium text-white/65">{item.label}</p>
                        <p className="mt-0.5 text-[10px] text-white/30">{item.note}</p>
                      </div>
                      <Toggle on={item.value} onClick={() => togglePrivacy(item.id)} label={item.label} />
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Data & exports" description="Portable by design">
                <div className="space-y-2">
                  {[
                    { label: 'Download your profile data', note: 'Name, links, posts, and saved projects', icon: Globe },
                    { label: 'Export FYP workspace', note: 'Milestones and document names only', icon: Lock },
                  ].map((item) => (
                    <button key={item.label} type="button" onClick={() => toast('Export is simulated in this frontend demo', 'info')} className="flex w-full items-center gap-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-left transition-colors hover:border-white/20">
                      <item.icon className="h-3.5 w-3.5 text-white/30" />
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] text-white/55">{item.label}</span>
                        <span className="block font-mono text-[8px] uppercase tracking-wider text-white/20">{item.note}</span>
                      </span>
                      <ChevronRight className="h-3 w-3 text-white/20" />
                    </button>
                  ))}
                </div>
              </Panel>
            </>
          )}

          {active === 'appearance' && (
            <>
              <Panel title="Theme" description="The dark editorial system is the default">
                <div className="grid gap-2 sm:grid-cols-3">
                  {[
                    { id: 'dark', label: 'Ink', note: 'Default · high contrast', icon: Moon, active: true },
                    { id: 'light', label: 'Bone', note: 'Coming in v2', icon: Sun, active: false },
                    { id: 'system', label: 'System', note: 'Coming in v2', icon: Monitor, active: false },
                  ].map((theme) => (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        if (!theme.active) toast('Only the dark theme is available in this demo', 'info');
                      }}
                      className={cn(
                        'rounded-xl border p-3 text-left transition-colors',
                        theme.active ? 'border-orange/35 bg-orange/[0.05]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20 opacity-60',
                      )}
                    >
                      <theme.icon className={cn('h-4 w-4', theme.active ? 'text-orange' : 'text-white/35')} />
                      <p className="mt-2 text-[11.5px] font-semibold text-white/70">{theme.label}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{theme.note}</p>
                    </button>
                  ))}
                </div>
              </Panel>

              <Panel title="Accent" description="A small signal of ownership">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'orange', hex: '#ff5a1f', label: 'Ember' },
                    { id: 'teal', hex: '#1fe3a6', label: 'Signal' },
                    { id: 'violet', hex: '#9b6bff', label: 'Ultra' },
                    { id: 'amber', hex: '#ffc85c', label: 'Solar' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setAccent(item.id);
                        toast(`${item.label} accent selected (visual preference only)`, 'info');
                      }}
                      className={cn('flex items-center gap-2 rounded-full border px-3 py-2 transition-colors', accent === item.id ? 'border-white/25 bg-white/[0.06]' : 'border-white/10 hover:border-white/25')}
                    >
                      <span className="h-3 w-3 rounded-full" style={{ background: item.hex }} />
                      <span className="text-[10.5px] text-white/55">{item.label}</span>
                      {accent === item.id && <Check className="h-3 w-3 text-white/60" />}
                    </button>
                  ))}
                </div>
                <p className="mt-3 font-mono text-[8px] uppercase tracking-wider text-white/20">Accent selection is cosmetic in this demo. Core brand colors stay fixed.</p>
              </Panel>

              <Panel title="Motion" description="Respect the reader">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11.5px] font-medium text-white/65">Reduced motion</p>
                    <p className="mt-0.5 text-[10px] text-white/30">Follows your operating system preference automatically.</p>
                  </div>
                  <StatusPill tone="positive">auto</StatusPill>
                </div>
                <div className="mt-3 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Current preference</p>
                  <p className="mt-1 text-[10.5px] text-white/40">
                    {typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'Reduced motion is on' : 'Full motion is enabled'}
                  </p>
                </div>
              </Panel>
            </>
          )}

          {active === 'security' && (
            <>
              <Panel title="Password" description="Demo only — no password is stored">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11.5px] font-medium text-white/65">Sign-in password</p>
                    <p className="mt-0.5 text-[10px] text-white/30">Last changed when you created the demo account.</p>
                  </div>
                  <Button size="sm" variant="ghost" icon={false} onClick={() => setPasswordOpen(true)}>Change password</Button>
                </div>
              </Panel>

              <Panel title="Active sessions" description="This is a local browser demo" noPadding>
                <div className="divide-y divide-white/[0.05]">
                  {[
                    { device: 'Windows · Chrome', location: 'This device · Islamabad', current: true, icon: Laptop },
                    { device: 'iPhone · Safari', location: 'Last active 3 days ago', current: false, icon: Smartphone },
                  ].map((session) => (
                    <div key={session.device} className="flex items-center gap-3 px-4 py-3.5 sm:px-5">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-white/35">
                        <session.icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] font-medium text-white/65">{session.device}</p>
                        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{session.location}</p>
                      </div>
                      {session.current ? (
                        <StatusPill tone="positive">current</StatusPill>
                      ) : (
                        <button type="button" onClick={() => toast('Session revoked (demo)', 'info')} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-wider text-white/35 hover:text-orange">revoke</button>
                      )}
                    </div>
                  ))}
                </div>
              </Panel>

              <Panel title="Two-factor authentication" description="Recommended for campus leads">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal/10 text-teal">
                      <KeyRound className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <p className="text-[11.5px] font-medium text-white/65">Authenticator app</p>
                      <p className="mt-0.5 text-[10px] text-white/30">Not configured in this demo.</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" icon={false} onClick={() => toast('2FA setup is not connected in this demo', 'info')}>Set up</Button>
                </div>
              </Panel>
            </>
          )}

          {active === 'danger' && (
            <>
              <div className="rounded-2xl border border-orange/25 bg-orange/[0.04] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange/15 text-orange">
                    <AlertTriangle className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[13px] font-semibold text-white/80">Danger zone</p>
                    <p className="mt-1 max-w-xl text-[11px] leading-relaxed text-white/35">
                      These actions affect the local demo state in this browser. No live account or server data is touched.
                    </p>
                  </div>
                </div>
              </div>

              <Panel title="Reset demo data" description="Clear saved projects, posts, and preferences">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    <RefreshCw className="mt-0.5 h-4 w-4 shrink-0 text-white/30" />
                    <div>
                      <p className="text-[11.5px] font-medium text-white/65">Restore the seeded demo</p>
                      <p className="mt-0.5 text-[10px] leading-relaxed text-white/30">This reloads the app with the original sample data.</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" icon={false} onClick={() => setResetOpen(true)}>Reset demo</Button>
                </div>
              </Panel>

              <Panel title="Delete account" description="Remove the local demo profile">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    <Trash2 className="mt-0.5 h-4 w-4 shrink-0 text-orange/70" />
                    <div>
                      <p className="text-[11.5px] font-medium text-white/65">Delete this demo account</p>
                      <p className="mt-0.5 text-[10px] leading-relaxed text-white/30">You will be signed out and returned to the public site.</p>
                    </div>
                  </div>
                  <Button size="sm" variant="orangeOutline" icon={false} onClick={() => setDeleteOpen(true)}>Delete account</Button>
                </div>
              </Panel>

              <Panel title="Sign out" description="End the local session">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2.5">
                    <LogOut className="mt-0.5 h-4 w-4 shrink-0 text-white/30" />
                    <div>
                      <p className="text-[11.5px] font-medium text-white/65">Sign out of the student demo</p>
                      <p className="mt-0.5 text-[10px] leading-relaxed text-white/30">Your saved demo state stays in this browser.</p>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" icon={false} onClick={() => { logout(); toast('Signed out of the demo', 'info'); navigate('/'); }}>Sign out</Button>
                </div>
              </Panel>
            </>
          )}
        </div>
      </div>

      <Modal open={passwordOpen} onClose={() => setPasswordOpen(false)} title="Change password" description="Nothing is transmitted in this demo." size="sm">
        <form onSubmit={updatePassword} className="p-5">
          {[
            ['current', 'Current password'],
            ['next', 'New password'],
            ['confirm', 'Confirm new password'],
          ].map(([key, label]) => (
            <label key={key} className="mb-3 block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">{label}</span>
              <input
                type="password"
                value={passwords[key]}
                onChange={(event) => setPasswords({ ...passwords, [key]: event.target.value })}
                className="field"
                placeholder="••••••••"
              />
            </label>
          ))}
          <div className="mt-4 flex justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setPasswordOpen(false)}>Cancel</Button>
            <Button type="submit" size="sm" icon={false}>Update password</Button>
          </div>
        </form>
      </Modal>

      <Modal open={resetOpen} onClose={() => setResetOpen(false)} title="Reset the demo?" size="sm">
        <div className="p-5">
          <p className="text-[12px] leading-relaxed text-white/50">
            This clears every <span className="font-mono text-white/70">studenthub:*</span> key in localStorage and reloads the seeded experience.
          </p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={false} onClick={() => setResetOpen(false)}>Cancel</Button>
            <Button size="sm" icon={false} onClick={doReset}>Reset & reload</Button>
          </div>
        </div>
      </Modal>

      <Modal open={deleteOpen} onClose={() => setDeleteOpen(false)} title="Delete demo account?" size="sm">
        <div className="p-5">
          <p className="text-[12px] leading-relaxed text-white/50">
            This removes the local demo profile, saved items, and posts from this browser. It cannot be undone.
          </p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={false} onClick={() => setDeleteOpen(false)}>Keep account</Button>
            <Button size="sm" icon={false} onClick={doDelete} className="!bg-orange">Delete everything</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
