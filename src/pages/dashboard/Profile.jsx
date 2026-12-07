import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Flame,
  FolderKanban,
  Globe,
  GraduationCap,
  Heart,
  Link2,
  Lock,
  Mail,
  MapPin,
  MessageSquare,
  Pencil,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { PageHead, Panel, MiniMeta, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar, { AvatarStack } from '../../components/ui/Avatar';
import ProjectArt from '../../components/visuals/ProjectArt';
import { Progress, ProgressRing } from '../../components/visuals/Charts';
import Tabs from '../../components/ui/Tabs';
import Modal from '../../components/ui/Modal';
import { Reveal } from '../../components/ui/Motion';
import { achievements, activities, communities, people, projects } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const skillSeed = ['React', 'Node', 'LangChain', 'Postgres', 'GSAP', 'Product'];
const visibilitySeed = [
  { id: 'public', label: 'Public profile', note: 'Discoverable by students and recruiters', value: true },
  { id: 'email', label: 'Show campus email', note: 'Only visible to signed-in students', value: false },
  { id: 'collab', label: 'Open to collaboration', note: 'Show an “open to collaborate” badge', value: true },
  { id: 'recruiters', label: 'Recruiter visibility', note: 'Surface your profile in talent search', value: true },
];

const badgeTone = {
  orange: 'border-orange/25 bg-orange/[0.07] text-orange',
  teal: 'border-teal/25 bg-teal/[0.07] text-teal',
  violet: 'border-[#9b6bff]/25 bg-[#9b6bff]/[0.07] text-[#c4a5ff]',
  amber: 'border-[#ffc85c]/25 bg-[#ffc85c]/[0.07] text-[#ffc85c]',
};

export default function Profile() {
  const { user, updateUser, toast, savedProjects, joinedCommunities } = useApp();
  const [tab, setTab] = useState('overview');
  const [editOpen, setEditOpen] = useState(false);
  const [visibility, setVisibility] = useState(visibilitySeed);
  const [form, setForm] = useState({
    name: user?.name || 'Aarav Mehta',
    handle: user?.handle || 'aaravbuilds',
    campus: user?.campus || 'NUST · Computer Science',
    bio:
      user?.bio ||
      'Building tools that make deep work feel effortless. Currently exploring campus-scale AI agents and the quiet infrastructure behind student innovation.',
    skills: skillSeed.join(', '),
  });

  const name = user?.name || 'Aarav Mehta';
  const handle = user?.handle || 'aaravbuilds';
  const campus = user?.campus || 'NUST · Computer Science';
  const points = user?.points ?? 8420;
  const streak = user?.streak ?? 14;

  const ownedProjects = useMemo(() => projects.slice(0, 4), []);
  const saved = useMemo(() => projects.filter((project) => savedProjects.includes(project.id)).slice(0, 3), [savedProjects]);
  const myCommunities = useMemo(
    () => communities.filter((community) => joinedCommunities.includes(community.id)).slice(0, 4),
    [joinedCommunities],
  );
  const earned = achievements.filter((item) => item.earned);
  const skills = form.skills.split(',').map((skill) => skill.trim()).filter(Boolean);

  const openEdit = () => {
    setForm({
      name,
      handle,
      campus,
      bio:
        user?.bio ||
        'Building tools that make deep work feel effortless. Currently exploring campus-scale AI agents and the quiet infrastructure behind student innovation.',
      skills: skillSeed.join(', '),
    });
    setEditOpen(true);
  };

  const saveProfile = (event) => {
    event.preventDefault();
    if (form.name.trim().length < 2) {
      toast('Add your full name to save the profile', 'info');
      return;
    }
    updateUser({
      name: form.name.trim(),
      handle: form.handle.trim().replace(/^@/, '') || 'student',
      campus: form.campus.trim(),
      bio: form.bio.trim(),
    });
    setEditOpen(false);
    toast('Profile updated for this demo session');
  };

  const toggleVisibility = (id) => {
    setVisibility((current) =>
      current.map((item) => (item.id === id ? { ...item, value: !item.value } : item)),
    );
    toast('Visibility preference saved locally');
  };

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Public profile · reviewed by the network"
        title={<>Your builder <span className="text-orange">identity.</span></>}
        description="Everything a teammate, supervisor, or recruiter sees when they find you. Keep it honest, specific, and current."
        actions={
          <>
            <Button
              variant="ghost"
              size="sm"
              icon="up"
              onClick={() => {
                if (navigator.clipboard) navigator.clipboard.writeText(`${window.location.origin}/leaderboard`);
                toast('Public profile link copied');
              }}
            >
              Share profile
            </Button>
            <Button size="sm" icon="plus" iconPosition="left" onClick={openEdit}>
              Edit profile
            </Button>
          </>
        }
        meta={
          <>
            <MiniMeta icon={MapPin}><span className="text-white/45">{campus}</span></MiniMeta>
            <MiniMeta icon={Flame} className="text-orange/60"><span className="text-white/45">{streak} day streak</span></MiniMeta>
            <MiniMeta icon={Trophy}><span className="text-white/45">#1 · Season 02</span></MiniMeta>
          </>
        }
      />

      <div className="grid gap-3 lg:grid-cols-[1.55fr_0.8fr]">
        <div className="space-y-3">
          <Reveal y={16}>
            <section className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900">
              <div className="relative h-32 overflow-hidden sm:h-40">
                <div className="absolute inset-0 bg-[radial-gradient(120%_140%_at_15%_0%,rgba(255,90,31,0.28),transparent_60%),radial-gradient(90%_120%_at_90%_10%,rgba(31,227,166,0.16),transparent_65%)]" />
                <div className="grid-lines absolute inset-0 opacity-40" />
                <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-orange/40 to-transparent" />
                <p className="absolute right-4 top-4 font-mono text-[8px] uppercase tracking-[0.2em] text-white/30">
                  STUDENT HUB / PROFILE / 02
                </p>
                <div className="absolute bottom-3 left-4 flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/60 px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider text-white/45 backdrop-blur">
                  <span className="h-1 w-1 rounded-full bg-teal" /> open to collaborate
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-5">
                <div className="-mt-10 flex items-end justify-between gap-3">
                  <div className="flex items-end gap-3">
                    <span className="rounded-full border-4 border-ink-900 bg-ink-900">
                      <Avatar name={name} size={76} />
                    </span>
                    <div className="pb-1">
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-[18px] font-semibold tracking-tight text-bone">{name}</h2>
                        <BadgeCheck className="h-4 w-4 text-orange" />
                      </div>
                      <p className="font-mono text-[9.5px] uppercase tracking-wider text-white/30">@{handle} · {campus}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={openEdit}
                    className="mb-1 hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-wider text-white/40 transition-colors hover:border-white/25 hover:text-white sm:flex"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                </div>

                <p className="mt-3 max-w-2xl text-[12px] leading-relaxed text-white/45">
                  {form.bio}
                </p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span key={skill} className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[8.5px] uppercase tracking-wider text-white/45">
                      {skill}
                    </span>
                  ))}
                  <button
                    type="button"
                    onClick={openEdit}
                    className="rounded-md border border-dashed border-white/15 px-2 py-1 font-mono text-[8.5px] uppercase tracking-wider text-white/25 transition-colors hover:border-orange/40 hover:text-orange"
                  >
                    + add skill
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-4 sm:grid-cols-4">
                  {[
                    { label: 'Points', value: formatCount(points), icon: Zap },
                    { label: 'Projects', value: '6', icon: FolderKanban },
                    { label: 'Ideas', value: '12', icon: Sparkles },
                    { label: 'Followers', value: '486', icon: Users },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                      <stat.icon className="h-3 w-3 text-orange/60" />
                      <p className="mt-1.5 font-mono text-[16px] leading-none text-bone">{stat.value}</p>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">{stat.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal y={16} delay={0.03}>
            <Tabs
              tabs={[
                { value: 'overview', label: 'Overview' },
                { value: 'activity', label: 'Activity' },
                { value: 'projects', label: 'Projects', count: ownedProjects.length },
                { value: 'badges', label: 'Badges', count: earned.length },
              ]}
              value={tab}
              onChange={setTab}
              size="sm"
            />
          </Reveal>

          {tab === 'overview' && (
            <Reveal y={16} delay={0.05} className="space-y-3">
              <Panel title="About" description="The short version, written for humans">
                <div className="grid gap-4 sm:grid-cols-[1.4fr_0.6fr]">
                  <div className="space-y-3">
                    <p className="text-[12.5px] leading-relaxed text-white/55">
                      Second-year CS student at NUST. I care about the unglamorous parts of student life:
                      timetables, handovers, lab queues. Right now I am building a campus agent marketplace
                      and documenting the messy middle in public.
                    </p>
                    <p className="text-[12.5px] leading-relaxed text-white/40">
                      Looking for one design partner and one backend engineer for the Season 02 sprint.
                      If you have ever been annoyed by a campus workflow, we will probably get along.
                    </p>
                  </div>
                  <div className="space-y-2">
                    {[
                      { icon: MapPin, label: 'Based in', value: 'Islamabad, PK' },
                      { icon: GraduationCap, label: 'Studying', value: 'BS Computer Science' },
                      { icon: CalendarDays, label: 'Graduating', value: 'Class of 2028' },
                      { icon: Globe, label: 'Timezone', value: 'PKT · UTC+5' },
                    ].map((row) => (
                      <div key={row.label} className="flex items-start gap-2.5">
                        <row.icon className="mt-0.5 h-3 w-3 shrink-0 text-white/25" />
                        <div className="min-w-0">
                          <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{row.label}</p>
                          <p className="truncate text-[11px] text-white/55">{row.value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.06] pt-3.5">
                  {[
                    { icon: Globe, label: 'aarav.builds', href: 'https://example.com' },
                    { icon: Link2, label: 'github.com/aaravbuilds', href: 'https://github.com' },
                    { icon: Mail, label: 'Email', href: 'mailto:aarav@nust.edu.pk' },
                  ].map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1.5 text-[10.5px] text-white/45 transition-colors hover:border-white/25 hover:text-white"
                    >
                      <link.icon className="h-3 w-3" /> {link.label}
                      <ArrowUpRight className="h-2.5 w-2.5 opacity-40" />
                    </a>
                  ))}
                </div>
              </Panel>

              <Panel title="Currently building" description="Active work this season" action={<StatusPill tone="positive"><span className="h-1 w-1 rounded-full bg-teal" /> shipping</StatusPill>}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Link to="/dashboard/fyp" className="group overflow-hidden rounded-xl border border-white/[0.07] bg-white/[0.015] transition-colors hover:border-white/20">
                    <div className="h-24 overflow-hidden">
                      <ProjectArt variant="data" hue={150} compact className="h-full" />
                    </div>
                    <div className="p-3">
                      <p className="text-[12px] font-semibold text-white/80 group-hover:text-orange">Campus Energy Digital Twin</p>
                      <p className="mt-0.5 text-[10.5px] text-white/35">FYP · 72% complete · supervisor reviewed</p>
                      <div className="mt-2 flex items-center gap-2">
                        <Progress value={72} tone="teal" className="flex-1" height="h-1" />
                        <span className="font-mono text-[8px] text-white/30">72%</span>
                      </div>
                    </div>
                  </Link>
                  <Link to="/ai-lab" className="group flex flex-col justify-between rounded-xl border border-white/[0.07] bg-white/[0.015] p-3.5 transition-colors hover:border-white/20">
                    <div>
                      <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange/10 text-orange">
                        <Sparkles className="h-4 w-4" />
                      </span>
                      <p className="mt-3 text-[12px] font-semibold text-white/80 group-hover:text-orange">Campus agent marketplace</p>
                      <p className="mt-0.5 text-[10.5px] leading-relaxed text-white/35">
                        Validating with 14 students. Two agents live, five in review.
                      </p>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <StatusPill tone="warning">validating</StatusPill>
                      <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-white/30">
                        Open lab <ArrowUpRight className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </Link>
                </div>
              </Panel>
            </Reveal>
          )}

          {tab === 'activity' && (
            <Reveal y={16} delay={0.05}>
              <Panel title="Contribution trail" description="The work behind the points" noPadding>
                <div className="divide-y divide-white/[0.05]">
                  {activities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-white/[0.02] sm:px-5">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/40">
                        {activity.type === 'project' && <FolderKanban className="h-3.5 w-3.5" />}
                        {activity.type === 'community' && <MessageSquare className="h-3.5 w-3.5" />}
                        {activity.type === 'fyp' && <BookOpen className="h-3.5 w-3.5" />}
                        {activity.type === 'badge' && <Award className="h-3.5 w-3.5" />}
                        {activity.type === 'idea' && <Sparkles className="h-3.5 w-3.5" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[12px] leading-snug text-white/65">{activity.text}</p>
                        <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-wider text-white/25">{activity.detail}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[8px] uppercase tracking-wider text-white/20">{activity.time}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-white/[0.06] px-4 py-3 text-center sm:px-5">
                  <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">Demo history · new actions appear here</span>
                </div>
              </Panel>
            </Reveal>
          )}

          {tab === 'projects' && (
            <Reveal y={16} delay={0.05}>
              <div className="grid gap-3 sm:grid-cols-2">
                {ownedProjects.map((project) => (
                  <Link key={project.id} to="/projects" className="group overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-900 transition-colors hover:border-white/20">
                    <div className="h-32 overflow-hidden">
                      <ProjectArt variant={project.variant} hue={project.hue} compact className="h-full" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[13px] font-semibold text-white/80 group-hover:text-orange">{project.title}</p>
                        <StatusPill tone="positive">live</StatusPill>
                      </div>
                      <p className="mt-1 truncate text-[10.5px] text-white/35">{project.subtitle}</p>
                      <div className="mt-3 flex items-center gap-3 font-mono text-[8px] uppercase tracking-wider text-white/25">
                        <span className="flex items-center gap-1"><Heart className="h-2.5 w-2.5" /> {formatCount(project.likes)}</span>
                        <span className="flex items-center gap-1"><Eye className="h-2.5 w-2.5" /> {formatCount(project.views)}</span>
                        <span className="ml-auto text-orange/60">{project.category}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </Reveal>
          )}

          {tab === 'badges' && (
            <Reveal y={16} delay={0.05}>
              <Panel title="Badges & proof of work" description="Earned from verified contributions" noPadding>
                <div className="grid gap-2 p-4 sm:grid-cols-2">
                  {achievements.map((badge) => (
                    <div
                      key={badge.id}
                      className={cn(
                        'rounded-xl border p-3.5',
                        badge.earned ? badgeTone[badge.tone] : 'border-white/[0.07] bg-white/[0.02] text-white/35',
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <Award className="h-4 w-4" />
                        {badge.earned ? <CheckCircle2 className="h-3.5 w-3.5" /> : <Lock className="h-3.5 w-3.5" />}
                      </div>
                      <p className="mt-2 text-[12px] font-semibold text-white/80">{badge.name}</p>
                      <p className="mt-0.5 text-[10px] text-white/35">{badge.desc}</p>
                      {!badge.earned && (
                        <div className="mt-2.5">
                          <Progress value={badge.progress} tone={badge.tone} height="h-1" />
                          <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">{badge.progress}% complete</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Panel>
            </Reveal>
          )}
        </div>

        <div className="space-y-3">
          <Reveal y={16} delay={0.04}>
            <Panel title="Profile strength" description="A complete profile gets 3× more replies">
              <div className="flex items-center gap-4">
                <ProgressRing value={84} size={74} color="#ff5a1f" />
                <div>
                  <p className="text-[13px] font-semibold text-white/80">Almost there</p>
                  <p className="mt-0.5 text-[10.5px] leading-relaxed text-white/35">
                    Add two project links and a profile photo to reach 100%.
                  </p>
                </div>
              </div>
              <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-3">
                {[
                  { label: 'Identity & campus', done: true },
                  { label: 'Bio and skills', done: true },
                  { label: 'Three project links', done: false },
                  { label: 'Supervisor reference', done: false },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className={cn('grid h-4 w-4 place-items-center rounded-full', item.done ? 'bg-teal/15 text-teal' : 'border border-white/15 text-transparent')}>
                      <Check className="h-2.5 w-2.5" />
                    </span>
                    <span className={cn('text-[10.5px]', item.done ? 'text-white/50' : 'text-white/30')}>{item.label}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.07}>
            <Panel title="Earned badges" description={`${earned.length} of ${achievements.length} this season`} action={<Link to="/leaderboard" className="font-mono text-[8px] uppercase tracking-wider text-orange/70 hover:text-orange">Rankings</Link>}>
              <div className="flex flex-wrap gap-2">
                {earned.map((badge) => (
                  <span key={badge.id} className={cn('flex items-center gap-1.5 rounded-full border px-2.5 py-1.5 text-[10px] font-medium', badgeTone[badge.tone])}>
                    <Award className="h-3 w-3" /> {badge.name}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.02] px-2.5 py-2">
                <Trophy className="h-3.5 w-3.5 text-[#ffc85c]" />
                <p className="text-[10px] text-white/40">Next: <span className="text-white/65">Campus Legend</span> at 10,000 points</p>
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.1}>
            <Panel title="Communities" description={`${joinedCommunities.length} joined`} action={<Link to="/dashboard/community" className="text-white/25 hover:text-orange"><ArrowUpRight className="h-3.5 w-3.5" /></Link>}>
              <div className="space-y-2.5">
                {myCommunities.map((community) => (
                  <div key={community.id} className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-orange/10 font-mono text-[9px] text-orange">
                      {community.name.split(' ').map((word) => word[0]).slice(0, 2).join('')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[10.5px] font-medium text-white/60">{community.name}</p>
                      <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">{formatCount(community.members)} members</p>
                    </div>
                  </div>
                ))}
                {myCommunities.length === 0 && <p className="text-[10.5px] text-white/30">Join a community to see it here.</p>}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.13}>
            <Panel title="Visibility" description="Stored locally in this demo">
              <div className="space-y-2.5">
                {visibility.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleVisibility(item.id)}
                    className="flex w-full items-start justify-between gap-3 text-left"
                  >
                    <span className="min-w-0">
                      <span className="flex items-center gap-1.5 text-[11px] font-medium text-white/60">
                        {item.value ? <Eye className="h-3 w-3 text-teal/70" /> : <EyeOff className="h-3 w-3 text-white/25" />}
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-[9.5px] leading-relaxed text-white/25">{item.note}</span>
                    </span>
                    <span className={cn('mt-0.5 h-4 w-7 shrink-0 rounded-full p-0.5 transition-colors', item.value ? 'bg-orange' : 'bg-white/15')}>
                      <span className={cn('block h-3 w-3 rounded-full bg-ink-950 transition-transform', item.value && 'translate-x-3')} />
                    </span>
                  </button>
                ))}
              </div>
              <Link to="/dashboard/settings" className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3 font-mono text-[8px] uppercase tracking-wider text-white/25 hover:text-white/60">
                Full privacy settings <ArrowUpRight className="h-3 w-3" />
              </Link>
            </Panel>
          </Reveal>

          <Reveal y={16} delay={0.16}>
            <div className="rounded-2xl border border-teal/15 bg-teal/[0.03] p-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-teal" />
                <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-teal/80">Verified student</p>
              </div>
              <p className="mt-2 text-[10.5px] leading-relaxed text-white/35">
                Campus email verified. Your documents and private FYP notes are never shown on the public profile.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit public profile" description="Changes apply instantly in this frontend demo." size="md">
        <form onSubmit={saveProfile} className="p-5 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2">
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
          </div>
          <label className="mt-3 block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus & discipline</span>
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 focus-within:border-orange/50">
              <Building2 className="h-4 w-4 shrink-0 text-white/25" />
              <input value={form.campus} onChange={(event) => setForm({ ...form, campus: event.target.value })} className="w-full bg-transparent text-[13.5px] text-bone" />
            </div>
          </label>
          <label className="mt-3 block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Bio</span>
            <textarea
              value={form.bio}
              onChange={(event) => setForm({ ...form, bio: event.target.value })}
              rows={3}
              className="field resize-none leading-relaxed"
            />
          </label>
          <label className="mt-3 block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Skills · comma separated</span>
            <input value={form.skills} onChange={(event) => setForm({ ...form, skills: event.target.value })} className="field" />
          </label>
          <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
            <button type="button" onClick={() => setEditOpen(false)} className="font-mono text-[9px] uppercase tracking-wider text-white/30 hover:text-white/70">Cancel</button>
            <Button type="submit" size="sm" icon={false}>Save profile</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
