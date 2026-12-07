import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock,
  FileText,
  Flame,
  FolderKanban,
  GraduationCap,
  Heart,
  MessageSquare,
  Plus,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  Users,
  Zap,
} from 'lucide-react';
import { PageHead, StatCard, Panel, MiniMeta, StatusPill } from '../../components/app/Console';
import Button from '../../components/ui/Button';
import Avatar, { AvatarStack } from '../../components/ui/Avatar';
import ProjectArt from '../../components/visuals/ProjectArt';
import { AreaChart, Progress, ProgressRing } from '../../components/visuals/Charts';
import { Reveal } from '../../components/ui/Motion';
import { activities, achievements, communities, fypProjects, projects, weeklyActivity, viewsTrend } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const activityIcons = {
  project: FolderKanban,
  community: MessageSquare,
  fyp: GraduationCap,
  badge: Trophy,
  idea: Sparkles,
};

const actionSeed = [
  { id: 'a1', label: 'Publish a build log', detail: 'Share one thing you shipped or learned', points: 40, icon: FileText },
  { id: 'a2', label: 'Review a peer project', detail: 'Atlas is waiting for product feedback', points: 40, icon: Heart },
  { id: 'a3', label: 'Update FYP documentation', detail: 'Chapter 3 draft is due on Friday', points: 60, icon: BookOpen },
];

export default function Overview() {
  const [range, setRange] = useState('12 weeks');
  const [completed, setCompleted] = useState([]);
  const { user, savedProjects, joinedCommunities, posts, toast } = useApp();

  const firstName = (user?.name || 'Aarav').split(' ')[0];
  const saved = useMemo(() => projects.filter((project) => savedProjects.includes(project.id)).slice(0, 3), [savedProjects]);
  const myCommunities = useMemo(
    () => communities.filter((community) => joinedCommunities.includes(community.id)).slice(0, 3),
    [joinedCommunities],
  );
  const currentFyp = fypProjects[0];
  const data = range === '12 weeks' ? weeklyActivity : viewsTrend;
  const actionPoints = actionSeed.filter((item) => completed.includes(item.id)).reduce((sum, item) => sum + item.points, 0);

  const toggleAction = (item) => {
    if (completed.includes(item.id)) return;
    setCompleted((current) => [...current, item.id]);
    toast(`+${item.points} points logged (demo)`, 'success');
  };

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Tuesday, 8 December · Season 02"
        title={<>Good evening, <span className="text-orange">{firstName}.</span></>}
        description="You are 220 points away from your next badge. One shipped update would close the gap."
        actions={
          <>
            <Button to="/ai-lab" variant="ghost" size="sm" icon="sparkles">Ask the AI Lab</Button>
            <Button to="/dashboard/projects" size="sm" icon="plus" iconPosition="left">New project</Button>
          </>
        }
        meta={
          <>
            <MiniMeta icon={Flame} className="text-orange/60"><span className="text-white/45">{user?.streak || 14} day streak</span></MiniMeta>
            <MiniMeta icon={Trophy}><span className="text-white/45">#1 this week</span></MiniMeta>
            <MiniMeta icon={CalendarDays}><span className="text-white/45">23 days left in the sprint</span></MiniMeta>
          </>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Zap} label="Total points" value={formatCount(user?.points || 8420)} delta={18} note="verified activity" trend={weeklyActivity.slice(-6)} tone="orange" />
        <StatCard icon={Trophy} label="Season rank" value="#1" delta={2} note="out of 12.4k builders" trend={[8, 7, 6, 4, 3, 2, 1]} tone="teal" />
        <StatCard icon={Flame} label="Build streak" value={`${user?.streak || 14}d`} note="longest: 21 days" trend={[4, 6, 7, 9, 10, 12, 14]} tone="amber" />
        <StatCard icon={Target} label="Profile strength" value="84%" delta={8} note="add 2 more links" trend={[52, 58, 60, 66, 72, 78, 84]} tone="violet" />
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-[1.5fr_0.85fr]">
        <div className="space-y-3">
          <Reveal y={18}>
            <Panel
              title="Momentum"
              description="Points earned from verified contributions"
              action={
                <div className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.02] p-0.5">
                  {['12 weeks', '30 days'].map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setRange(option)}
                      className={cn(
                        'rounded-full px-2.5 py-1 font-mono text-[8px] uppercase tracking-wider transition-colors',
                        range === option ? 'bg-white/10 text-white/80' : 'text-white/30 hover:text-white/60',
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              }
            >
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="font-mono text-[30px] leading-none tracking-tight text-bone">2,480</p>
                  <p className="mt-1 flex items-center gap-1 font-mono text-[9px] text-teal">
                    <TrendingUp className="h-3 w-3" /> +18% vs last period
                  </p>
                </div>
                <div className="flex items-center gap-4 text-right">
                  <div>
                    <p className="font-mono text-[11px] text-white/60">94th</p>
                    <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">percentile</p>
                  </div>
                  <div>
                    <p className="font-mono text-[11px] text-white/60">18</p>
                    <p className="font-mono text-[7.5px] uppercase tracking-wider text-white/25">contributions</p>
                  </div>
                </div>
              </div>
              <AreaChart data={data} height={170} className="mt-4" labels={['W1', 'W3', 'W5', 'W7', 'W9', 'W12']} />
            </Panel>
          </Reveal>

          <Reveal y={18} delay={0.05}>
            <Panel
              title="Continue where you left off"
              description={`${currentFyp.title} · FYP workspace`}
              action={
                <Link to="/dashboard/fyp" className="flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-wider text-white/35 hover:text-orange">
                  Open workspace <ArrowUpRight className="h-3 w-3" />
                </Link>
              }
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="w-full overflow-hidden rounded-xl border border-white/[0.07] sm:w-36">
                  <ProjectArt variant="data" hue={150} compact className="aspect-[16/10]" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusPill tone="positive"><span className="h-1 w-1 rounded-full bg-teal" /> development</StatusPill>
                    <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">{currentFyp.tasks.done}/{currentFyp.tasks.total} tasks</span>
                  </div>
                  <p className="mt-2 text-[14px] font-semibold tracking-tight text-white/85">{currentFyp.title}</p>
                  <p className="mt-0.5 text-[11px] text-white/35">
                    Next: calibrate sensor readings for Building C · due Friday
                  </p>
                  <div className="mt-3 flex items-center gap-3">
                    <Progress value={currentFyp.progress} className="flex-1" />
                    <span className="font-mono text-[10px] text-white/45">{currentFyp.progress}%</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <AvatarStack names={currentFyp.members} size={22} />
                      <span className="text-[9.5px] text-white/30">with {currentFyp.supervisor}</span>
                    </div>
                    <Button to="/dashboard/fyp" size="sm" variant="ghost" icon="arrow" className="!px-3 !py-2 !text-[10px]">
                      Continue
                    </Button>
                  </div>
                </div>
              </div>
            </Panel>
          </Reveal>

          <Reveal y={18} delay={0.08}>
            <Panel
              title="Recent activity"
              description="Everything that moved your profile forward"
              action={<Link to="/dashboard/profile" className="font-mono text-[8.5px] uppercase tracking-wider text-white/30 hover:text-white">View profile</Link>}
              noPadding
            >
              <div className="divide-y divide-white/[0.05]">
                {activities.map((activity) => {
                  const Icon = activityIcons[activity.type] || Sparkles;
                  return (
                    <div key={activity.id} className="flex items-start gap-3 px-4 py-3 transition-colors hover:bg-white/[0.02] sm:px-5">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-white/40">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11.5px] leading-snug text-white/65">{activity.text}</p>
                        <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-wider text-white/25">{activity.detail}</p>
                      </div>
                      <span className="shrink-0 font-mono text-[8px] uppercase tracking-wider text-white/20">{activity.time}</span>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </Reveal>
        </div>

        <div className="space-y-3">
          <Reveal y={18} delay={0.04}>
            <Panel
              title="Your FYP"
              description={currentFyp.stage}
              action={<Link to="/dashboard/fyp" className="text-white/25 hover:text-orange"><ArrowUpRight className="h-3.5 w-3.5" /></Link>}
            >
              <div className="flex items-center gap-4">
                <ProgressRing value={currentFyp.progress} size={70} color="#ff5a1f" />
                <div className="min-w-0">
                  <p className="text-[12.5px] font-semibold leading-snug text-white/80">{currentFyp.title}</p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">due {currentFyp.due}</p>
                  <p className="mt-1 text-[10px] text-white/35">{currentFyp.docs} documents · {currentFyp.members.length} members</p>
                </div>
              </div>
              <div className="mt-4 space-y-2 border-t border-white/[0.06] pt-3">
                {[
                  ['Upload Chapter 3 draft', 'Friday', true],
                  ['Supervisor review', 'Mon 12 Dec', false],
                  ['Sensor calibration log', 'Next week', false],
                ].map(([label, when, urgent]) => (
                  <div key={label} className="flex items-center gap-2.5">
                    <span className={cn('h-1.5 w-1.5 shrink-0 rounded-full', urgent ? 'bg-orange' : 'bg-white/20')} />
                    <p className="min-w-0 flex-1 truncate text-[10.5px] text-white/45">{label}</p>
                    <span className={cn('shrink-0 font-mono text-[8px] uppercase tracking-wider', urgent ? 'text-orange/70' : 'text-white/20')}>{when}</span>
                  </div>
                ))}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={18} delay={0.07}>
            <Panel
              title="Next best actions"
              description={`${actionPoints} points available right now`}
              action={<Sparkles className="h-3.5 w-3.5 text-teal/60" />}
            >
              <div className="space-y-2">
                {actionSeed.map((item) => {
                  const done = completed.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleAction(item)}
                      className={cn(
                        'flex w-full items-center gap-3 rounded-xl border p-2.5 text-left transition-colors',
                        done ? 'border-teal/20 bg-teal/[0.04]' : 'border-white/[0.07] bg-white/[0.02] hover:border-white/20',
                      )}
                    >
                      <span className={cn('grid h-7 w-7 shrink-0 place-items-center rounded-lg', done ? 'bg-teal/15 text-teal' : 'bg-white/[0.05] text-white/35')}>
                        {done ? <CheckCircle2 className="h-3.5 w-3.5" /> : <item.icon className="h-3.5 w-3.5" />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={cn('block text-[11px] font-medium', done ? 'text-white/40 line-through' : 'text-white/65')}>{item.label}</span>
                        <span className="block truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{item.detail}</span>
                      </span>
                      <span className={cn('shrink-0 font-mono text-[9px]', done ? 'text-teal' : 'text-orange/70')}>+{item.points}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="font-mono text-[8px] uppercase tracking-wider text-white/20">{completed.length}/3 completed today</span>
                <Link to="/ai-lab" className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-teal/70 hover:text-teal">
                  Generate more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </Panel>
          </Reveal>

          <Reveal y={18} delay={0.1}>
            <Panel
              title="Saved projects"
              description="Your shortlist for later"
              action={<Link to="/dashboard/projects" className="font-mono text-[8.5px] uppercase tracking-wider text-white/30 hover:text-white">Manage</Link>}
              noPadding
            >
              <div className="divide-y divide-white/[0.05]">
                {saved.map((project) => (
                  <Link key={project.id} to="/projects" className="group flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-white/[0.02]">
                    <div className="w-11 shrink-0 overflow-hidden rounded-md border border-white/[0.06]">
                      <ProjectArt variant={project.variant} hue={project.hue} compact className="aspect-[16/10]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-semibold text-white/65 group-hover:text-orange">{project.title}</p>
                      <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{project.category} · {formatCount(project.likes)} likes</p>
                    </div>
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/20" />
                  </Link>
                ))}
                {saved.length === 0 && (
                  <p className="px-4 py-6 text-center text-[11px] text-white/30">No saved projects yet.</p>
                )}
              </div>
            </Panel>
          </Reveal>

          <Reveal y={18} delay={0.13}>
            <Panel
              title="Your communities"
              description={`${joinedCommunities.length} joined · 3 active`}
              action={<Link to="/dashboard/community" className="text-white/25 hover:text-orange"><ArrowUpRight className="h-3.5 w-3.5" /></Link>}
            >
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
                    <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-3">
                <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-white/20">
                  <Users className="h-3 w-3" /> {posts.length} network posts
                </span>
                <Link to="/dashboard/community" className="font-mono text-[8px] uppercase tracking-wider text-orange/70 hover:text-orange">Open feed</Link>
              </div>
            </Panel>
          </Reveal>
        </div>
      </div>

      <Reveal y={16} className="mt-3">
        <div className="flex flex-col gap-3 rounded-2xl border border-orange/20 bg-gradient-to-r from-orange/[0.08] via-ink-900 to-ink-900 p-4 sm:flex-row sm:items-center sm:px-5">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange/15 text-orange">
            <Flame className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-white/80">Season 02 closes in 23 days</p>
            <p className="mt-0.5 text-[10.5px] text-white/35">You are currently #1 this week. Keep the streak alive with one meaningful update.</p>
          </div>
          <div className="sm:ml-auto">
            <Button to="/leaderboard" size="sm" variant="orangeOutline" icon="up">View standings</Button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
