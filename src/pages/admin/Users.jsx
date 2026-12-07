import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Ban,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Mail,
  MoreHorizontal,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { PageHead, Panel, StatCard, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Modal from '../../components/ui/Modal';
import { adminUsers, people, projects } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const roles = ['All roles', 'Student', 'Mentor', 'Campus Lead'];
const statuses = ['All statuses', 'Active', 'Pending', 'Suspended'];
const campuses = ['All campuses', ...new Set(adminUsers.map((user) => user.campus))];

export default function AdminUsers() {
  const { toast } = useApp();
  const [users, setUsers] = useState(adminUsers);
  const [query, setQuery] = useState('');
  const [role, setRole] = useState('All roles');
  const [status, setStatus] = useState('All statuses');
  const [campus, setCampus] = useState('All campuses');
  const [sort, setSort] = useState('points');
  const [selected, setSelected] = useState([]);
  const [menuFor, setMenuFor] = useState(null);
  const [detail, setDetail] = useState(null);
  const [inviteOpen, setInviteOpen] = useState(false);
  const [invite, setInvite] = useState({ email: '', role: 'Student', campus: 'NUST' });
  const [confirm, setConfirm] = useState(null);

  const filtered = useMemo(() => {
    const base = users.filter((user) => {
      const matchQuery =
        !query.trim() ||
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.email.toLowerCase().includes(query.toLowerCase()) ||
        user.campus.toLowerCase().includes(query.toLowerCase());
      const matchRole = role === 'All roles' || user.role === role;
      const matchStatus = status === 'All statuses' || user.status === status;
      const matchCampus = campus === 'All campuses' || user.campus === campus;
      return matchQuery && matchRole && matchStatus && matchCampus;
    });
    return [...base].sort((a, b) => {
      if (sort === 'points') return b.points - a.points;
      if (sort === 'name') return a.name.localeCompare(b.name);
      if (sort === 'reports') return b.reports - a.reports;
      return 0;
    });
  }, [users, query, role, status, campus, sort]);

  const allSelected = filtered.length > 0 && filtered.every((user) => selected.includes(user.id));

  const toggleAll = () => {
    setSelected(allSelected ? [] : filtered.map((user) => user.id));
  };

  const toggleOne = (id) => {
    setSelected((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const setUserStatus = (user, nextStatus) => {
    setUsers((current) => current.map((item) => (item.id === user.id ? { ...item, status: nextStatus } : item)));
    setMenuFor(null);
    if (detail?.id === user.id) setDetail({ ...detail, status: nextStatus });
    toast(`${user.name} is now ${nextStatus.toLowerCase()}`, nextStatus === 'Active' ? 'success' : 'info');
  };

  const changeRole = (user, nextRole) => {
    setUsers((current) => current.map((item) => (item.id === user.id ? { ...item, role: nextRole } : item)));
    setMenuFor(null);
    toast(`${user.name} role updated to ${nextRole}`, 'success');
  };

  const bulkAction = (nextStatus) => {
    if (selected.length === 0) return;
    setUsers((current) => current.map((user) => (selected.includes(user.id) ? { ...user, status: nextStatus } : user)));
    toast(`${selected.length} account${selected.length > 1 ? 's' : ''} ${nextStatus === 'Active' ? 'reactivated' : 'suspended'}`, 'info');
    setSelected([]);
  };

  const sendInvite = (event) => {
    event.preventDefault();
    if (!invite.email.includes('@')) {
      toast('Use a valid campus email', 'info');
      return;
    }
    setUsers((current) => [
      {
        id: `u${Date.now()}`,
        name: invite.email.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()),
        email: invite.email,
        campus: invite.campus,
        role: invite.role,
        status: 'Pending',
        points: 0,
        joined: 'Today',
        reports: 0,
      },
      ...current,
    ]);
    setInviteOpen(false);
    setInvite({ email: '', role: 'Student', campus: 'NUST' });
    toast('Invitation sent (demo only)');
  };

  const detailPerson = detail ? people.find((person) => person.name === detail.name) : null;
  const detailProjects = detail ? projects.filter((project) => project.author === detail.name).slice(0, 2) : [];

  return (
    <div className="pb-4" onClick={() => menuFor && setMenuFor(null)}>
      <PageHead
        eyebrow="People · 12,400 verified students"
        title={<>Who is in the <span className="text-orange">network.</span></>}
        description="Verify students, assign campus roles, and handle the small number of accounts that need attention."
        actions={
          <>
            <Button variant="ghost" size="sm" icon="up" onClick={() => toast('CSV export is simulated in this demo', 'info')}>Export CSV</Button>
            <Button size="sm" icon="plus" iconPosition="left" onClick={() => setInviteOpen(true)}>Invite user</Button>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Users} label="Total accounts" value="12,400" delta={12} trend={[42, 46, 50, 54, 61, 67, 72]} tone="orange" />
        <StatCard icon={UserCheck} label="Active this month" value="8,420" delta={8} trend={[28, 31, 30, 36, 39, 44, 48]} tone="teal" />
        <StatCard icon={ShieldCheck} label="Mentors & leads" value="286" delta={4} trend={[10, 11, 12, 12, 13, 14, 15]} tone="violet" />
        <StatCard icon={Ban} label="Restricted" value={String(users.filter((user) => user.status === 'Suspended').length)} note="reviewed quarterly" tone="amber" />
      </div>

      <div className="mt-3 rounded-2xl border border-white/[0.07] bg-ink-900">
        <div className="flex flex-col gap-2 border-b border-white/[0.06] p-3 lg:flex-row lg:items-center">
          <div className="flex h-9 min-w-[200px] flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.02] px-3">
            <Search className="h-3.5 w-3.5 text-white/25" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, email, or campus"
              className="w-full bg-transparent text-[11.5px] text-white/75 placeholder:text-white/25"
            />
            {query && <button type="button" onClick={() => setQuery('')} className="text-white/25 hover:text-white" aria-label="Clear search"><X className="h-3 w-3" /></button>}
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <select value={role} onChange={(event) => setRole(event.target.value)} className="h-9 rounded-lg border border-white/10 bg-[#0d0d11] px-2.5 text-[10.5px] text-white/50">
              {roles.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <select value={status} onChange={(event) => setStatus(event.target.value)} className="h-9 rounded-lg border border-white/10 bg-[#0d0d11] px-2.5 text-[10.5px] text-white/50">
              {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <select value={campus} onChange={(event) => setCampus(event.target.value)} className="h-9 max-w-[130px] rounded-lg border border-white/10 bg-[#0d0d11] px-2.5 text-[10.5px] text-white/50">
              {campuses.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="h-9 rounded-lg border border-white/10 bg-[#0d0d11] px-2.5 text-[10.5px] text-white/50">
              <option value="points">Sort: points</option>
              <option value="name">Sort: name</option>
              <option value="reports">Sort: reports</option>
            </select>
          </div>
        </div>

        {selected.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.06] bg-orange/[0.04] px-4 py-2.5">
            <span className="font-mono text-[8.5px] uppercase tracking-wider text-orange">{selected.length} selected</span>
            <div className="ml-auto flex items-center gap-1.5">
              <button type="button" onClick={() => bulkAction('Active')} className="rounded-full border border-teal/25 bg-teal/[0.07] px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-wider text-teal hover:bg-teal/15">Reactivate</button>
              <button type="button" onClick={() => bulkAction('Suspended')} className="rounded-full border border-orange/25 bg-orange/[0.07] px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-wider text-orange hover:bg-orange/15">Suspend</button>
              <button type="button" onClick={() => { toast(`Message queued to ${selected.length} students (demo)`, 'info'); setSelected([]); }} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[7.5px] uppercase tracking-wider text-white/35 hover:text-white">Message</button>
              <button type="button" onClick={() => setSelected([])} className="ml-1 text-white/30 hover:text-white" aria-label="Clear selection"><X className="h-3 w-3" /></button>
            </div>
          </div>
        )}

        <div className="hidden grid-cols-[32px_1.6fr_0.9fr_0.7fr_0.6fr_0.7fr_32px] items-center gap-2 border-b border-white/[0.06] px-4 py-2.5 font-mono text-[8px] uppercase tracking-wider text-white/25 lg:grid">
          <button type="button" onClick={toggleAll} className={cn('grid h-3.5 w-3.5 place-items-center rounded border', allSelected ? 'border-orange bg-orange text-ink-950' : 'border-white/20')} aria-label="Select all">
            {allSelected && <Check className="h-2.5 w-2.5" />}
          </button>
          <span>Student</span>
          <span>Campus</span>
          <span>Role</span>
          <span>Points</span>
          <span>Status</span>
          <span />
        </div>

        <div className="divide-y divide-white/[0.05]">
          {filtered.map((user) => (
            <div key={user.id} className="grid grid-cols-[28px_1fr_32px] items-center gap-2 px-4 py-3 transition-colors hover:bg-white/[0.02] lg:grid-cols-[32px_1.6fr_0.9fr_0.7fr_0.6fr_0.7fr_32px]">
              <button type="button" onClick={() => toggleOne(user.id)} className={cn('grid h-3.5 w-3.5 shrink-0 place-items-center rounded border transition-colors', selected.includes(user.id) ? 'border-orange bg-orange text-ink-950' : 'border-white/20')} aria-label={`Select ${user.name}`}>
                {selected.includes(user.id) && <Check className="h-2.5 w-2.5" />}
              </button>

              <button type="button" onClick={() => setDetail(user)} className="flex min-w-0 items-center gap-2.5 text-left">
                <Avatar name={user.name} size={30} online={user.status === 'Active'} />
                <div className="min-w-0">
                  <p className="truncate text-[11.5px] font-medium text-white/70 hover:text-orange">{user.name}</p>
                  <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{user.email}</p>
                  <div className="mt-1 flex items-center gap-1.5 lg:hidden">
                    <StatusPill tone={user.status === 'Active' ? 'positive' : user.status === 'Pending' ? 'warning' : 'danger'}>{user.status.toLowerCase()}</StatusPill>
                    <span className="font-mono text-[7.5px] uppercase tracking-wider text-white/20">{user.role} · {formatCount(user.points)} pts</span>
                  </div>
                </div>
                {user.reports > 0 && <span className="ml-1 hidden shrink-0 rounded-full bg-orange/10 px-1.5 py-0.5 font-mono text-[7px] text-orange sm:block">{user.reports} report{user.reports > 1 ? 's' : ''}</span>}
              </button>

              <span className="hidden truncate text-[10.5px] text-white/40 lg:block">{user.campus}</span>
              <span className="hidden lg:block"><span className={cn('rounded-full border px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-wider', user.role === 'Campus Lead' ? 'border-[#9b6bff]/25 bg-[#9b6bff]/[0.07] text-[#c4a5ff]' : user.role === 'Mentor' ? 'border-teal/25 bg-teal/[0.07] text-teal' : 'border-white/10 text-white/35')}>{user.role}</span></span>
              <span className="hidden font-mono text-[9px] text-white/45 lg:block">{formatCount(user.points)}</span>
              <span className="hidden lg:block"><StatusPill tone={user.status === 'Active' ? 'positive' : user.status === 'Pending' ? 'warning' : 'danger'}>{user.status.toLowerCase()}</StatusPill></span>

              <div className="relative justify-self-end">
                <button type="button" onClick={(event) => { event.stopPropagation(); setMenuFor((current) => (current === user.id ? null : user.id)); }} className="grid h-7 w-7 place-items-center rounded-lg text-white/30 transition-colors hover:bg-white/5 hover:text-white" aria-label={`Actions for ${user.name}`}>
                  <MoreHorizontal className="h-3.5 w-3.5" />
                </button>
                {menuFor === user.id && (
                  <div className="absolute right-0 top-full z-20 mt-1 w-44 overflow-hidden rounded-xl border border-white/10 bg-ink-900 p-1 shadow-lift" onClick={(event) => event.stopPropagation()}>
                    <button type="button" onClick={() => { setDetail(user); setMenuFor(null); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/60 hover:bg-white/5 hover:text-white"><ArrowUpRight className="h-3 w-3" /> View profile</button>
                    <button type="button" onClick={() => { toast(`Email composer to ${user.email} (demo)`, 'info'); setMenuFor(null); }} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/60 hover:bg-white/5 hover:text-white"><Mail className="h-3 w-3" /> Send email</button>
                    <div className="my-1 h-px bg-white/[0.07]" />
                    {roles.slice(1).filter((item) => item !== user.role).map((item) => (
                      <button key={item} type="button" onClick={() => changeRole(user, item)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-white/50 hover:bg-white/5 hover:text-white"><ShieldCheck className="h-3 w-3" /> Make {item}</button>
                    ))}
                    <div className="my-1 h-px bg-white/[0.07]" />
                    {user.status === 'Active' ? (
                      <button type="button" onClick={() => setConfirm(user)} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-orange/80 hover:bg-orange/10"><Ban className="h-3 w-3" /> Suspend account</button>
                    ) : (
                      <button type="button" onClick={() => setUserStatus(user, 'Active')} className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] text-teal hover:bg-teal/10"><CheckCircle2 className="h-3 w-3" /> Reactivate</button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="px-6 py-14 text-center">
            <span className="mx-auto grid h-10 w-10 place-items-center rounded-xl bg-white/[0.04] text-white/30"><Users className="h-5 w-5" /></span>
            <p className="mt-3 text-[12px] font-semibold text-white/60">No accounts match those filters</p>
            <button type="button" onClick={() => { setQuery(''); setRole('All roles'); setStatus('All statuses'); setCampus('All campuses'); }} className="mt-2 font-mono text-[8.5px] uppercase tracking-wider text-orange hover:text-orange-300">Clear filters</button>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] px-4 py-3">
          <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Showing {filtered.length} of {users.length} seeded accounts</p>
          <div className="flex items-center gap-1.5">
            <button type="button" disabled className="rounded-md border border-white/10 px-2 py-1 font-mono text-[8px] text-white/20">Previous</button>
            <span className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-[8px] text-white/55">1</span>
            <button type="button" onClick={() => toast('Pagination is a visual placeholder in this demo', 'info')} className="rounded-md border border-white/10 px-2 py-1 font-mono text-[8px] text-white/35 hover:text-white">Next</button>
          </div>
        </div>
      </div>

      <Modal open={Boolean(detail)} onClose={() => setDetail(null)} title="Student record" description="Seeded admin view · actions are demo-only." size="md">
        {detail && (
          <div className="p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <Avatar name={detail.name} size={58} online={detail.status === 'Active'} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-[16px] font-semibold text-bone">{detail.name}</h3>
                  <StatusPill tone={detail.status === 'Active' ? 'positive' : detail.status === 'Pending' ? 'warning' : 'danger'}>{detail.status.toLowerCase()}</StatusPill>
                  <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-white/35">{detail.role}</span>
                </div>
                <p className="mt-1 font-mono text-[9px] text-white/35">{detail.email} · {detail.campus}</p>
                <p className="mt-2 text-[11.5px] leading-relaxed text-white/45">{detailPerson?.bio || 'No bio added yet. This student has not completed their public profile.'}</p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {[
                    ['Points', formatCount(detail.points)],
                    ['Joined', detail.joined],
                    ['Reports', String(detail.reports)],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                      <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">{label}</p>
                      <p className="mt-0.5 text-[10.5px] text-white/60">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Recent projects</p>
              <div className="mt-2 space-y-1.5">
                {detailProjects.map((project) => (
                  <div key={project.id} className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange/60" />
                    <span className="min-w-0 flex-1 truncate text-[10.5px] text-white/50">{project.title}</span>
                    <span className="font-mono text-[8px] text-white/25">{formatCount(project.likes)} likes</span>
                  </div>
                ))}
                {detailProjects.length === 0 && <p className="text-[10.5px] text-white/30">No public projects yet.</p>}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-4">
              <button type="button" onClick={() => toast(`Password reset email queued to ${detail.email} (demo)`, 'info')} className="font-mono text-[8px] uppercase tracking-wider text-white/30 hover:text-white">Send password reset</button>
              <div className="flex gap-2">
                {detail.status === 'Active' ? (
                  <Button size="sm" variant="orangeOutline" icon={false} onClick={() => { setConfirm(detail); setDetail(null); }}>Suspend</Button>
                ) : (
                  <Button size="sm" variant="ghost" icon={false} onClick={() => setUserStatus(detail, 'Active')}>Reactivate</Button>
                )}
                <Button size="sm" icon={false} onClick={() => { toast('Messaging is simulated in this demo', 'info'); setDetail(null); }}>Message</Button>
              </div>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={inviteOpen} onClose={() => setInviteOpen(false)} title="Invite a user" description="Verification is manual in this demo." size="sm">
        <form onSubmit={sendInvite} className="p-5">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus email</span>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 focus-within:border-orange/50">
              <Mail className="h-4 w-4 shrink-0 text-white/25" />
              <input value={invite.email} onChange={(event) => setInvite({ ...invite, email: event.target.value })} placeholder="student@campus.edu" className="w-full bg-transparent text-[13px] text-bone placeholder:text-white/25" autoFocus />
            </div>
          </label>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Role</span>
              <select value={invite.role} onChange={(event) => setInvite({ ...invite, role: event.target.value })} className="field appearance-none bg-ink-850">
                {roles.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus</span>
              <select value={invite.campus} onChange={(event) => setInvite({ ...invite, campus: event.target.value })} className="field appearance-none bg-ink-850">
                {campuses.slice(1).map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </label>
          </div>
          <div className="mt-5 flex justify-end gap-2">
            <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setInviteOpen(false)}>Cancel</Button>
            <Button type="submit" size="sm" icon={false}>Send invite</Button>
          </div>
        </form>
      </Modal>

      <Modal open={Boolean(confirm)} onClose={() => setConfirm(null)} title="Suspend account?" size="sm">
        <div className="p-5">
          <p className="text-[12px] leading-relaxed text-white/50">
            <span className="font-semibold text-white/80">{confirm?.name}</span> will lose access to communities and the FYP workspace. Their profile stays visible in this demo.
          </p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" size="sm" icon={false} onClick={() => setConfirm(null)}>Cancel</Button>
            <Button size="sm" icon={false} onClick={() => { setUserStatus(confirm, 'Suspended'); setConfirm(null); }}>Suspend account</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
