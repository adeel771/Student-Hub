import { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  CalendarDays,
  Check,
  Crown,
  Flame,
  Medal,
  Search,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { PageHero } from '../components/ui/Bits';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import Modal from '../components/ui/Modal';
import Avatar from '../components/ui/Avatar';
import { Progress } from '../components/visuals/Charts';
import { Counter, Reveal, Stagger } from '../components/ui/Motion';
import { leaderboard, people } from '../lib/data';
import { cn, formatCount } from '../lib/utils';
import { useApp } from '../context/AppContext';

const tracks = ['All tracks', 'AI & Data', 'Design', 'Hardware', 'Community'];

const trackFor = (person) => {
  const text = `${person.role} ${person.skills.join(' ')}`.toLowerCase();
  const tags = [];
  if (text.includes('ai') || text.includes('ml') || text.includes('data') || text.includes('research')) tags.push('AI & Data');
  if (text.includes('design') || text.includes('ux') || text.includes('product')) tags.push('Design');
  if (text.includes('hardware') || text.includes('iot') || text.includes('robotics')) tags.push('Hardware');
  if (person.badges.some((badge) => /mentor|community/i.test(badge))) tags.push('Community');
  return tags.length ? tags : ['AI & Data'];
};

const pointRules = [
  { icon: Zap, label: 'Ship a project', points: '+120', detail: 'Live demo or public repo, reviewed by a peer.' },
  { icon: Sparkles, label: 'Give useful feedback', points: '+40', detail: 'Comments that change the work, not applause.' },
  { icon: Users, label: 'Mentor a student', points: '+80', detail: 'A completed session logged by both people.' },
  { icon: Target, label: 'Close an FYP milestone', points: '+60', detail: 'Supervisor-approved, documented progress.' },
];

const campuses = [
  { name: 'NUST', points: 48200, members: 1840, growth: 18 },
  { name: 'LUMS', points: 42600, members: 1420, growth: 12 },
  { name: 'IIT Delhi', points: 39100, members: 1240, growth: 21 },
  { name: 'VIT', points: 32800, members: 980, growth: 9 },
  { name: 'BITS', points: 30100, members: 860, growth: 14 },
];

export default function Leaderboard() {
  const [period, setPeriod] = useState('week');
  const [track, setTrack] = useState('All tracks');
  const [query, setQuery] = useState('');
  const [followed, setFollowed] = useState([]);
  const [selected, setSelected] = useState(null);
  const { user, toast } = useApp();

  const rows = useMemo(() => {
    const ranked = leaderboard[period].map((entry) => ({
      ...entry,
      person: people.find((p) => p.id === entry.personId),
    }));

    const q = query.trim().toLowerCase();
    return ranked
      .filter((entry) => {
        if (!entry.person) return false;
        const matchesTrack = track === 'All tracks' || trackFor(entry.person).includes(track);
        const matchesQuery =
          !q ||
          `${entry.person.name} ${entry.person.school} ${entry.person.role} ${entry.person.skills.join(' ')}`
            .toLowerCase()
            .includes(q);
        return matchesTrack && matchesQuery;
      })
      .sort((a, b) => b.points - a.points)
      .map((entry, index) => ({ ...entry, rank: index + 1 }));
  }, [period, query, track]);

  const podium = rows.slice(0, 3);
  const rest = rows.slice(3);
  const topScore = rows[0]?.points || 1;

  const me = useMemo(() => {
    const all = leaderboard[period]
      .map((entry) => ({ ...entry, person: people.find((p) => p.id === entry.personId) }))
      .sort((a, b) => b.points - a.points);
    const index = all.findIndex((entry) => entry.personId === 'p1');
    return { ...all[index], position: index + 1 };
  }, [period]);

  const toggleFollow = (person) => {
    const isFollowing = followed.includes(person.id);
    setFollowed((current) => (isFollowing ? current.filter((id) => id !== person.id) : [...current, person.id]));
    toast(isFollowing ? `Unfollowed ${person.name.split(' ')[0]}` : `Following ${person.name.split(' ')[0]}`, isFollowing ? 'info' : 'success');
  };

  const climbers = useMemo(
    () =>
      leaderboard.week
        .filter((entry) => entry.delta > 0)
        .sort((a, b) => b.delta - a.delta)
        .slice(0, 3)
        .map((entry) => ({ ...entry, person: people.find((p) => p.id === entry.personId) })),
    [],
  );

  return (
    <>
      <PageHero
        eyebrow="Season 02 · student leaderboard"
        index="07"
        title={[
          { text: 'Reputation is' },
          { text: 'built in public.', className: 'text-orange' },
        ]}
        description="Points come from shipped work, useful feedback, and milestones your supervisor can verify. No follower counts, no popularity contests."
        actions={
          <>
            <Button to="/signup" icon="up">Join the sprint</Button>
            <Button href="#point-economy" variant="ghost" icon="arrow">How points work</Button>
          </>
        }
        meta={[
          { value: '12.4k', label: 'ranked builders' },
          { value: '2.1m', label: 'points earned' },
          { value: '86', label: 'days this season' },
          { value: '180', label: 'campuses' },
        ]}
        aside={
          <div className="rounded-2xl border border-orange/20 bg-gradient-to-br from-orange/[0.12] via-ink-900 to-ink-900 p-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-orange">
                <CalendarDays className="h-3 w-3" /> Season 02
              </span>
              <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-white/30">
                live
              </span>
            </div>
            <p className="mt-3 text-[13px] font-semibold text-white/80">The Innovation Sprint</p>
            <p className="mt-1 text-[11px] leading-relaxed text-white/35">
              Ends January 31. The top 50 builders get mentor sessions and a public season badge.
            </p>
            <div className="mt-4">
              <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-wider text-white/30">
                <span>Season progress</span>
                <span className="text-orange">64%</span>
              </div>
              <Progress value={64} className="mt-2" />
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3">
              <div className="flex items-center gap-2">
                <Avatar name={user?.name || 'Aarav Mehta'} size={26} />
                <div>
                  <p className="text-[11px] font-medium text-white/70">{user?.name || 'Aarav Mehta'}</p>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">Your position</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-mono text-[15px] text-orange">#{me.position}</p>
                <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{formatCount(me.points)} pts</p>
              </div>
            </div>
          </div>
        }
      />

      <section className="py-10 sm:py-14">
        <div className="container-x">
          <Reveal className="flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-ink-900/70 p-3 backdrop-blur sm:p-4 lg:flex-row lg:items-center">
            <Tabs
              tabs={[
                { value: 'week', label: 'This week' },
                { value: 'month', label: 'This month' },
                { value: 'all', label: 'All time' },
              ]}
              value={period}
              onChange={setPeriod}
              size="sm"
              className="w-fit shrink-0"
            />
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-2.5">
              <Search className="h-4 w-4 shrink-0 text-orange" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search a builder, campus, or skill…"
                className="w-full bg-transparent text-[13px] text-bone placeholder:text-white/25"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="font-mono text-[9px] uppercase tracking-wider text-white/30 hover:text-white">
                  clear
                </button>
              )}
            </div>
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto">
              {tracks.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTrack(item)}
                  className={cn(
                    'shrink-0 rounded-full border px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-wider transition-colors',
                    track === item
                      ? 'border-orange/40 bg-orange/10 text-orange'
                      : 'border-white/10 text-white/35 hover:border-white/25 hover:text-white/70',
                  )}
                >
                  {item}
                </button>
              ))}
            </div>
          </Reveal>

          <div className="mt-6 flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
              {rows.length} ranked {track === 'All tracks' ? 'builders' : `in ${track}`} · {period === 'week' ? 'past 7 days' : period === 'month' ? 'past 30 days' : 'season to date'}
            </p>
            <p className="hidden font-mono text-[9px] uppercase tracking-wider text-white/25 sm:flex sm:items-center sm:gap-1.5">
              <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> verified activity only
            </p>
          </div>

          {rows.length === 0 && (
            <div className="mt-5 rounded-2xl border border-dashed border-white/15 py-20 text-center">
              <Trophy className="mx-auto h-6 w-6 text-white/20" />
              <p className="mt-3 text-[14px] text-white/50">No builders match that filter yet.</p>
              <Button
                onClick={() => {
                  setTrack('All tracks');
                  setQuery('');
                }}
                variant="ghost"
                size="sm"
                className="mt-4"
              >
                Clear filters
              </Button>
            </div>
          )}

          {podium.length > 0 && (
            <Stagger className="mt-5 grid gap-3 md:grid-cols-3" selector="[data-podium]" stagger={0.08}>
              {podium.map((entry) => {
                const first = entry.rank === 1;
                const Icon = first ? Crown : entry.rank === 2 ? Medal : Award;
                return (
                  <div
                    key={entry.person.id}
                    data-podium
                    className={cn(
                      'group relative overflow-hidden rounded-2xl border p-5 transition-all duration-500 hover:-translate-y-1',
                      first
                        ? 'border-orange/30 bg-gradient-to-br from-orange/[0.14] via-ink-900 to-ink-900 md:order-2'
                        : 'border-white/[0.08] bg-ink-900 md:order-1',
                      entry.rank === 3 && 'md:order-3',
                    )}
                  >
                    <div className={cn('pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full blur-3xl', first ? 'bg-orange/20' : 'bg-white/[0.04]')} />
                    <div className="relative flex items-center justify-between">
                      <span
                        className={cn(
                          'grid h-9 w-9 place-items-center rounded-xl border',
                          first ? 'border-orange/40 bg-orange text-ink-950' : 'border-white/10 bg-white/[0.04] text-white/50',
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/25">
                        rank {String(entry.rank).padStart(2, '0')}
                      </span>
                    </div>

                    <button type="button" onClick={() => setSelected(entry.person)} className="relative mt-5 flex items-center gap-3 text-left">
                      <Avatar name={entry.person.name} size={first ? 56 : 48} online={entry.rank === 1} />
                      <div className="min-w-0">
                        <p className="truncate text-[16px] font-semibold tracking-tight text-bone group-hover:text-orange">
                          {entry.person.name}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[8.5px] uppercase tracking-wider text-white/30">
                          {entry.person.role}
                        </p>
                        <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/20">
                          {entry.person.school}
                        </p>
                      </div>
                    </button>

                    <div className="relative mt-5 flex items-end justify-between">
                      <div>
                        <p className={cn('font-mono text-[28px] leading-none tracking-tight', first ? 'text-orange' : 'text-bone')}>
                          <Counter value={entry.points} duration={1.4} />
                        </p>
                        <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/25">season points</p>
                      </div>
                      <div className="text-right">
                        <span className="flex items-center justify-end gap-1 font-mono text-[10px] text-teal">
                          <Flame className="h-3 w-3" /> {entry.streak} day streak
                        </span>
                        <span className="mt-1 flex items-center justify-end gap-1 font-mono text-[9px] uppercase tracking-wider text-white/25">
                          {entry.delta > 0 ? (
                            <><TrendingUp className="h-2.5 w-2.5 text-teal" /> +{entry.delta} this week</>
                          ) : entry.delta < 0 ? (
                            <><ArrowDownRight className="h-2.5 w-2.5 text-orange" /> {entry.delta} places</>
                          ) : (
                            'holding steady'
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="relative mt-4 flex items-center justify-between border-t border-white/[0.07] pt-3">
                      <div className="flex flex-wrap gap-1">
                        {entry.person.badges.slice(0, 2).map((badge) => (
                          <span key={badge} className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8px] text-white/35">
                            {badge}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleFollow(entry.person)}
                        className={cn(
                          'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[9.5px] font-semibold transition-colors',
                          followed.includes(entry.person.id)
                            ? 'border-teal/30 bg-teal/10 text-teal'
                            : 'border-white/15 text-white/45 hover:border-white/30 hover:text-white',
                        )}
                      >
                        {followed.includes(entry.person.id) ? <><Check className="h-2.5 w-2.5" /> Following</> : 'Follow'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </Stagger>
          )}

          {rest.length > 0 && (
            <Reveal className="mt-3 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900">
              <div className="hidden grid-cols-[56px_1.5fr_0.8fr_0.55fr_0.55fr_0.45fr_auto] gap-4 border-b border-white/[0.07] px-5 py-3 font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/25 lg:grid">
                <span>rank</span>
                <span>builder</span>
                <span>campus</span>
                <span>streak</span>
                <span>movement</span>
                <span className="text-right">points</span>
                <span className="w-16 text-right">follow</span>
              </div>

              {rest.map((entry) => (
                <div
                  key={entry.person.id}
                  className="group grid grid-cols-[42px_1fr_auto] items-center gap-3 border-b border-white/[0.05] px-4 py-3.5 transition-colors last:border-0 hover:bg-white/[0.02] lg:grid-cols-[56px_1.5fr_0.8fr_0.55fr_0.55fr_0.45fr_auto] lg:gap-4 lg:px-5"
                >
                  <span className="font-mono text-[12px] text-white/30">{String(entry.rank).padStart(2, '0')}</span>

                  <button type="button" onClick={() => setSelected(entry.person)} className="flex min-w-0 items-center gap-3 text-left">
                    <Avatar name={entry.person.name} size={34} />
                    <div className="min-w-0">
                      <p className="truncate text-[12.5px] font-semibold text-white/80 group-hover:text-orange">{entry.person.name}</p>
                      <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">
                        {entry.person.role}
                      </p>
                    </div>
                  </button>

                  <span className="hidden truncate font-mono text-[9.5px] uppercase tracking-wider text-white/35 lg:block">
                    {entry.person.school.split(' · ')[0]}
                  </span>

                  <span className="hidden items-center gap-1 font-mono text-[10px] text-white/40 lg:flex">
                    <Flame className="h-3 w-3 text-orange/60" /> {entry.streak}d
                  </span>

                  <span
                    className={cn(
                      'hidden items-center gap-1 font-mono text-[10px] lg:flex',
                      entry.delta > 0 ? 'text-teal' : entry.delta < 0 ? 'text-orange' : 'text-white/25',
                    )}
                  >
                    {entry.delta > 0 ? <TrendingUp className="h-3 w-3" /> : entry.delta < 0 ? <ArrowDownRight className="h-3 w-3" /> : '—'}
                    {entry.delta > 0 ? `+${entry.delta}` : entry.delta !== 0 ? entry.delta : ''}
                  </span>

                  <span className="text-right font-mono text-[12px] text-white/70">{formatCount(entry.points)}</span>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => toggleFollow(entry.person)}
                      className={cn(
                        'rounded-full border px-2.5 py-1 text-[9.5px] font-semibold transition-colors',
                        followed.includes(entry.person.id)
                          ? 'border-teal/30 bg-teal/10 text-teal'
                          : 'border-white/10 text-white/35 hover:border-white/25 hover:text-white',
                      )}
                    >
                      {followed.includes(entry.person.id) ? 'Following' : 'Follow'}
                    </button>
                  </div>
                </div>
              ))}
            </Reveal>
          )}

          {me.person && (
            <Reveal className="mt-3 flex flex-col gap-4 rounded-2xl border border-orange/20 bg-gradient-to-r from-orange/[0.08] to-transparent p-4 sm:flex-row sm:items-center sm:px-5">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-orange font-mono text-[11px] font-bold text-ink-950">
                  #{me.position}
                </span>
                <Avatar name={user?.name || me.person.name} size={38} online />
                <div>
                  <p className="text-[13px] font-semibold text-white/85">{user?.name || me.person.name} <span className="ml-1 font-mono text-[8px] uppercase tracking-wider text-orange">you</span></p>
                  <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{me.person.school} · {me.streak} day streak</p>
                </div>
              </div>
              <div className="sm:ml-auto sm:text-right">
                <p className="font-mono text-[11px] text-white/45">
                  <span className="text-orange">{formatCount(me.points)}</span> pts · {me.delta >= 0 ? `up ${me.delta}` : `down ${Math.abs(me.delta)}`} this period
                </p>
                <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">
                  {rows[0] && me.personId !== rows[0].personId ? `${formatCount(rows[0].points - me.points)} points behind #1` : 'currently holding the top spot'}
                </p>
              </div>
              <Button to="/dashboard" size="sm" variant="orangeOutline" icon="up" className="sm:ml-4">
                Open dashboard
              </Button>
            </Reveal>
          )}
        </div>
      </section>

      <section id="point-economy" className="border-y border-white/[0.07] bg-[#080b0a] py-16 sm:py-20">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="eyebrow text-teal">How points work</p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.02] tracking-tight">
                Earn from evidence,<br />not engagement.
              </h2>
            </div>
            <p className="max-w-sm text-[12.5px] leading-relaxed text-white/35">
              Every action below is verified by another person or by a public artifact. Points reset each season,
              badges do not.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pointRules.map((rule, index) => (
              <Reveal key={rule.label} delay={index * 0.06} className="rounded-2xl border border-white/[0.08] bg-ink-900 p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-xl border border-teal/20 bg-teal/[0.06] text-teal">
                    <rule.icon className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-[15px] text-teal">{rule.points}</span>
                </div>
                <p className="mt-4 text-[13px] font-semibold text-white/75">{rule.label}</p>
                <p className="mt-1.5 text-[11.5px] leading-relaxed text-white/35">{rule.detail}</p>
              </Reveal>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 text-[11px] text-white/40">
              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-teal" />
              Spam, engagement bait, and unverified claims do not count. Duplicate posts are removed.
            </p>
            <button
              type="button"
              onClick={() => toast('The full scoring rubric is a demo document in this build', 'info')}
              className="sm:ml-auto inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/35 transition-colors hover:text-orange"
            >
              Read the rubric <ArrowUpRight className="h-3 w-3" />
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="rounded-2xl border border-white/[0.08] bg-ink-900 p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="eyebrow text-orange">Campus standings</p>
                <h2 className="mt-2 text-[24px] font-semibold tracking-tight">The campuses setting the pace</h2>
              </div>
              <Trophy className="h-5 w-5 text-orange/60" />
            </div>
            <div className="mt-5 space-y-4">
              {campuses.map((campus, index) => (
                <div key={campus.name}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-[10px] text-white/25">{String(index + 1).padStart(2, '0')}</span>
                      <p className="text-[12.5px] font-semibold text-white/75">{campus.name}</p>
                      <span className="font-mono text-[8px] uppercase tracking-wider text-teal">+{campus.growth}%</span>
                    </div>
                    <span className="font-mono text-[10px] text-white/35">{formatCount(campus.points)} pts</span>
                  </div>
                  <div className="mt-2 flex items-center gap-3">
                    <Progress value={(campus.points / campuses[0].points) * 100} tone={index === 0 ? 'orange' : 'teal'} height="h-1" />
                    <span className="w-20 text-right font-mono text-[8px] uppercase tracking-wider text-white/20">{formatCount(campus.members)} students</span>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 border-t border-white/[0.06] pt-4 text-[10.5px] leading-relaxed text-white/25">
              Campus points are the sum of verified student activity. Demo data, refreshed each Monday.
            </p>
          </Reveal>

          <div className="space-y-4">
            <Reveal className="rounded-2xl border border-white/[0.08] bg-ink-900 p-5">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                <TrendingUp className="h-3.5 w-3.5 text-teal" /> Biggest climbers
              </p>
              <div className="mt-4 space-y-3">
                {climbers.map((entry) => (
                  <button
                    key={entry.person.id}
                    type="button"
                    onClick={() => setSelected(entry.person)}
                    className="flex w-full items-center gap-3 text-left"
                  >
                    <Avatar name={entry.person.name} size={30} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-semibold text-white/70">{entry.person.name}</p>
                      <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{entry.person.school}</p>
                    </div>
                    <span className="flex items-center gap-1 font-mono text-[10px] text-teal">
                      <ArrowUpRight className="h-3 w-3" /> +{entry.delta}
                    </span>
                  </button>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.08} className="rounded-2xl border border-teal/15 bg-teal/[0.035] p-5">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-teal/70">
                <Flame className="h-3.5 w-3.5" /> Streak leaders
              </p>
              <div className="mt-4 flex items-end justify-between gap-2">
                {[...rows].sort((a, b) => b.streak - a.streak).slice(0, 4).map((entry) => (
                  <div key={entry.person.id} className="flex flex-1 flex-col items-center gap-1.5 text-center">
                    <Avatar name={entry.person.name} size={32} />
                    <p className="font-mono text-[13px] text-teal">{entry.streak}</p>
                    <p className="truncate text-[8px] uppercase tracking-wider text-white/25">{entry.person.name.split(' ')[0]}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 border-t border-teal/10 pt-3 text-[10.5px] leading-relaxed text-white/30">
                Streaks count consecutive days with a meaningful contribution. Life happens — one missed day is forgiven.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.07] py-16">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-3xl border border-orange/20 bg-[#0d0a08] px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0">
              <div className="glow-orange absolute left-1/2 top-0 h-64 w-[600px] -translate-x-1/2 opacity-60 blur-3xl" />
              <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_0%,black,transparent)]" />
            </div>
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-orange/25 bg-orange/[0.07] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-orange">
                <Sparkles className="h-3 w-3" /> Season 02 is open
              </span>
              <h2 className="mx-auto mt-5 max-w-2xl text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.02] tracking-tight text-bone">
                Your first 120 points are<br />one shipped project away.
              </h2>
              <p className="mx-auto mt-4 max-w-md text-[13px] leading-relaxed text-white/40">
                Join 12,400 students who are turning campus problems into public proof of work.
              </p>
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Button to="/signup" icon="up">Create your profile</Button>
                <Button to="/projects" variant="ghost" icon="arrow">See what people shipped</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)} title={selected?.name} description={selected ? `${selected.role} · ${selected.school}` : ''} size="sm">
        {selected && (
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-4">
              <Avatar name={selected.name} size={60} online={selected.id === 'p2'} />
              <div>
                <p className="text-[13px] font-semibold text-white/85">{selected.name}</p>
                <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">@{selected.handle}</p>
                <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-orange">
                  <Sparkles className="h-3 w-3" /> {formatCount(selected.points)} points
                </p>
              </div>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-white/45">{selected.bio}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {selected.skills.map((skill) => (
                <span key={skill} className="rounded-md bg-white/[0.04] px-2 py-1 font-mono text-[9px] text-white/40">{skill}</span>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.07] pt-4">
              {selected.badges.map((badge) => (
                <span key={badge} className="rounded-full border border-orange/20 bg-orange/[0.05] px-2 py-1 font-mono text-[8.5px] uppercase tracking-wider text-orange/80">
                  {badge}
                </span>
              ))}
            </div>
            <div className="mt-5 flex gap-2">
              <Button
                onClick={() => toggleFollow(selected)}
                variant={followed.includes(selected.id) ? 'ghost' : 'primary'}
                size="sm"
                icon={followed.includes(selected.id) ? 'arrow' : 'plus'}
                className="flex-1"
              >
                {followed.includes(selected.id) ? 'Following' : 'Follow builder'}
              </Button>
              <Button to="/explore" variant="ghost" size="sm" icon="up">Explore work</Button>
            </div>
            <p className="mt-3 text-center font-mono text-[8px] uppercase tracking-wider text-white/20">Public profile preview · demo data</p>
          </div>
        )}
      </Modal>
    </>
  );
}
