import { useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  ChevronUp,
  Clock,
  ExternalLink,
  GitBranch,
  Heart,
  MessageCircle,
  Send,
  Sparkles,
  Users,
} from 'lucide-react';
import Modal from '../ui/Modal';
import ProjectArt from '../visuals/ProjectArt';
import Avatar, { AvatarStack } from '../ui/Avatar';
import Button from '../ui/Button';
import Tabs from '../ui/Tabs';
import { useApp } from '../../context/AppContext';
import { formatCount, timeAgo, toneFor } from '../../lib/utils';
import { cn } from '../../lib/utils';
import { people } from '../../lib/data';

export function ProjectDetailModal({ project, onClose, onOpenIdea }) {
  const { likedProjects, toggleLikeProject, savedProjects, toggleSaveProject, toast } = useApp();
  const [tab, setTab] = useState('Overview');
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { name: 'Lina Haddad', text: 'The mapping between timestamps and concepts is the part everyone else gets wrong. Nice work.', time: '2h' },
    { name: 'Ibrahim Khan', text: 'Would love a write-up on how you handled long lectures without blowing context.', time: '5h' },
  ]);

  if (!project) return null;
  const liked = likedProjects.includes(project.id);
  const saved = savedProjects.includes(project.id);

  const submit = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((current) => [{ name: 'Aarav Mehta', text: comment.trim(), time: 'now' }, ...current]);
    setComment('');
    toast('Feedback posted');
  };

  return (
    <Modal open={Boolean(project)} onClose={onClose} size="lg" hideClose>
      <div className="relative">
        <div className="relative">
          <ProjectArt variant={project.variant} hue={project.hue} className="aspect-[16/8]" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 rounded-full border border-white/20 bg-black/50 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/70 backdrop-blur transition-colors hover:text-white"
          >
            Close
          </button>
          <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className={cn('rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider', toneFor(project.category))}>
                  {project.category}
                </span>
                <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/40">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" /> live
                </span>
              </div>
              <h3 className="mt-2 text-[clamp(1.8rem,4vw,2.8rem)] font-semibold leading-none tracking-tight">
                {project.title}
              </h3>
              <p className="mt-1.5 text-[13px] text-white/50">{project.subtitle}</p>
            </div>
            <div className="flex gap-2">
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/40 px-3.5 py-2 text-[11.5px] font-medium text-white/75 backdrop-blur transition-colors hover:border-white/40 hover:text-white"
              >
                <GitBranch className="h-3.5 w-3.5" /> Source
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-full bg-bone px-3.5 py-2 text-[11.5px] font-semibold text-ink-950 transition-colors hover:bg-white"
              >
                <ExternalLink className="h-3.5 w-3.5" /> Live project
              </a>
            </div>
          </div>
        </div>

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-4">
            <Tabs tabs={['Overview', 'Team', 'Feedback']} value={tab} onChange={setTab} size="sm" className="w-fit" />
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => toggleLikeProject(project.id)}
                className={cn(
                  'flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11.5px] transition-colors',
                  liked ? 'border-orange/30 bg-orange/10 text-orange' : 'border-white/10 text-white/50 hover:text-white',
                )}
              >
                <Heart className={cn('h-3.5 w-3.5', liked && 'fill-current')} />
                {formatCount(project.likes + (liked ? 1 : 0))}
              </button>
              <button
                type="button"
                onClick={() => toggleSaveProject(project.id)}
                className={cn(
                  'rounded-full border p-2 transition-colors',
                  saved ? 'border-teal/30 bg-teal/10 text-teal' : 'border-white/10 text-white/50 hover:text-white',
                )}
                aria-label="Save project"
              >
                <Bookmark className={cn('h-3.5 w-3.5', saved && 'fill-current')} />
              </button>
            </div>
          </div>

          {tab === 'Overview' && (
            <div className="grid gap-6 pt-5 md:grid-cols-[1.5fr_1fr]">
              <div>
                <p className="text-[13.5px] leading-relaxed text-white/60">{project.description}</p>
                <div className="mt-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Stack</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span key={tech} className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-white/55">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  {[
                    { label: 'Likes', value: formatCount(project.likes) },
                    { label: 'Views', value: formatCount(project.views) },
                    { label: 'Feedback', value: project.comments },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                      <p className="font-mono text-lg text-bone">{item.value}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{item.label}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-xl border border-teal/15 bg-teal/[0.04] p-4">
                  <p className="flex items-center gap-2 text-[12px] font-medium text-teal">
                    <Sparkles className="h-3.5 w-3.5" /> What makes this different
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-white/45">
                    {project.title} was built from a real campus problem and has been used by students outside its original team. The public repo includes setup notes and a reproducible demo.
                  </p>
                </div>
              </div>

              <aside className="space-y-4">
                <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Built by</p>
                  <div className="mt-3 flex items-center gap-2.5">
                    <Avatar name={project.author} size={38} online />
                    <div>
                      <p className="text-[12.5px] font-semibold text-white/85">{project.author}</p>
                      <p className="font-mono text-[8.5px] uppercase tracking-wider text-white/30">Project lead</p>
                    </div>
                  </div>
                  <div className="mt-4 border-t border-white/[0.06] pt-3">
                    <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">Team</p>
                    <div className="mt-2 flex items-center gap-2">
                      <AvatarStack names={project.team} size={26} />
                      <span className="text-[10.5px] text-white/40">{project.team.length} builders</span>
                    </div>
                  </div>
                </div>
                <div className="rounded-xl border border-orange/20 bg-orange/[0.05] p-4">
                  <p className="text-[12px] font-semibold text-white/80">Want to build on this?</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/40">
                    Start a related project or request a collaboration with the team.
                  </p>
                  <Button
                    to="/fyp"
                    size="sm"
                    variant="primary"
                    className="mt-3 w-full"
                    icon="arrow"
                    onClick={() => onClose()}
                  >
                    Request collaboration
                  </Button>
                </div>
              </aside>
            </div>
          )}

          {tab === 'Team' && (
            <div className="pt-5">
              <div className="grid gap-3 sm:grid-cols-2">
                {project.team.map((member) => {
                  const person = people.find((p) => p.name === member);
                  return (
                    <div key={member} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5">
                      <Avatar name={member} size={38} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[12.5px] font-semibold text-white/80">{member}</p>
                        <p className="truncate font-mono text-[8.5px] uppercase tracking-wider text-white/30">
                          {person?.role || 'Builder'} {person?.school ? `· ${person.school}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => toast(`Collaboration request sent to ${member.split(' ')[0]}`)}
                        className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-white/50 hover:border-orange/40 hover:text-orange"
                      >
                        Connect
                      </button>
                    </div>
                  );
                })}
              </div>
              <p className="mt-4 flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-white/25">
                <Users className="h-3 w-3" /> Teams on Student Hub keep ownership public by default.
              </p>
            </div>
          )}

          {tab === 'Feedback' && (
            <div className="pt-5">
              <form onSubmit={submit} className="flex items-center gap-2">
                <Avatar name="Aarav Mehta" size={30} />
                <div className="flex flex-1 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-3.5 pr-1 focus-within:border-orange/40">
                  <input
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Leave constructive feedback…"
                    className="min-w-0 flex-1 bg-transparent text-[12px] text-white/80 placeholder:text-white/25"
                  />
                  <button type="submit" className="grid h-7 w-7 place-items-center rounded-full bg-orange text-ink-950" aria-label="Send feedback">
                    <Send className="h-3 w-3" />
                  </button>
                </div>
              </form>
              <div className="mt-4 space-y-3">
                {comments.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="flex items-start gap-2.5">
                    <Avatar name={item.name} size={28} />
                    <div className="flex-1 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
                      <div className="flex items-center gap-2">
                        <p className="text-[11.5px] font-semibold text-white/70">{item.name}</p>
                        <span className="font-mono text-[8px] text-white/20">{item.time}</span>
                      </div>
                      <p className="mt-1 text-[12px] leading-relaxed text-white/50">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export function IdeaDetailModal({ idea, onClose }) {
  const { toast } = useApp();
  const [voted, setVoted] = useState(false);
  const [joined, setJoined] = useState(false);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([
    { name: 'Hamza Sheikh', text: 'The marketplace angle is strong, but the credit system needs a clear anti-abuse story.', time: '3h' },
    { name: 'Zainab Qureshi', text: 'Could the first version be single-campus only? Lower trust overhead.', time: '6h' },
  ]);

  if (!idea) return null;

  const submit = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((current) => [{ name: 'Aarav Mehta', text: comment.trim(), time: 'now' }, ...current]);
    setComment('');
    toast('Your feedback was added');
  };

  return (
    <Modal open={Boolean(idea)} onClose={onClose} size="lg" hideClose>
      <div className="p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn('rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider', toneFor(idea.category))}>
            {idea.category}
          </span>
          <span className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-white/40">
            {idea.stage}
          </span>
          <span className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/25">
            <Clock className="h-3 w-3" /> posted {timeAgo(idea.days)}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-full border border-white/15 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/50 hover:text-white"
          >
            Close
          </button>
        </div>

        <h2 className="mt-4 text-[clamp(1.7rem,3.6vw,2.7rem)] font-semibold leading-[1.1] tracking-tight">
          {idea.title}
        </h2>
        <p className="mt-3 text-[13.5px] leading-relaxed text-white/55">{idea.summary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setVoted((v) => !v)}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] font-semibold transition-all',
              voted ? 'border-teal/30 bg-teal/10 text-teal' : 'border-white/15 bg-white/[0.03] text-white/60 hover:border-white/30 hover:text-white',
            )}
          >
            <ChevronUp className={cn('h-4 w-4', voted && 'text-teal')} />
            {formatCount(idea.votes + (voted ? 1 : 0))} upvotes
          </button>
          <button
            type="button"
            onClick={() => {
              setJoined(true);
              toast('Collaboration interest sent to the author');
            }}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] font-semibold transition-all',
              joined ? 'border-teal/30 bg-teal/10 text-teal' : 'border-orange/40 bg-orange text-ink-950 hover:bg-orange-400',
            )}
          >
            {joined ? <><CheckCircle2 className="h-4 w-4" /> Interest sent</> : 'Join the build'}
          </button>
          <span className="ml-auto flex items-center gap-2 text-[11px] text-white/40">
            <Avatar name={idea.author} size={26} /> {idea.author}
          </span>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Validation timeline</p>
                <span className="font-mono text-[9px] text-orange">{idea.score}/100 signal</span>
              </div>
              <div className="space-y-3">
                {[
                  ['Problem posted', 'Complete', true],
                  ['Community feedback', 'In progress', true],
                  ['First prototype', 'Next step', false],
                  ['Campus pilot', 'Planned', false],
                ].map(([label, status, done], index) => (
                  <div key={label} className="flex items-center gap-3">
                    <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[8px]', done ? 'border-teal/40 bg-teal/10 text-teal' : 'border-white/10 text-white/25')}>
                      {done ? '✓' : index + 1}
                    </span>
                    <span className={cn('text-[11.5px]', done ? 'text-white/65' : 'text-white/30')}>{label}</span>
                    <span className="ml-auto font-mono text-[8px] uppercase tracking-wider text-white/20">{status}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Discussion ({comments.length})</p>
              <form onSubmit={submit} className="mt-2.5 flex items-center gap-2">
                <Avatar name="Aarav Mehta" size={28} />
                <div className="flex flex-1 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-3 pr-1 focus-within:border-orange/40">
                  <input
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Add a question or a risk…"
                    className="min-w-0 flex-1 bg-transparent text-[11.5px] text-white/80 placeholder:text-white/25"
                  />
                  <button type="submit" className="grid h-6 w-6 place-items-center rounded-full bg-orange text-ink-950" aria-label="Send comment">
                    <Send className="h-3 w-3" />
                  </button>
                </div>
              </form>
              <div className="mt-3 space-y-2.5">
                {comments.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="flex items-start gap-2.5">
                    <Avatar name={item.name} size={24} />
                    <div className="flex-1 rounded-lg bg-white/[0.03] px-3 py-2">
                      <div className="flex items-center gap-2">
                        <p className="text-[11px] font-semibold text-white/65">{item.name}</p>
                        <span className="font-mono text-[8px] text-white/20">{item.time}</span>
                      </div>
                      <p className="mt-0.5 text-[11.5px] leading-relaxed text-white/45">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-3">
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Skills needed</p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {['Product', 'React', 'Research', 'Design'].map((skill) => (
                  <span key={skill} className="rounded-md border border-white/10 px-2 py-0.5 font-mono text-[9px] text-white/45">{skill}</span>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-orange/20 bg-orange/[0.05] p-4">
              <p className="text-[11.5px] font-semibold text-white/75">Community signal</p>
              <div className="mt-2 space-y-1.5">
                <div className="flex justify-between font-mono text-[9px] text-white/35">
                  <span>Problem clarity</span><span className="text-orange">94</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[94%] bg-orange" /></div>
                <div className="flex justify-between font-mono text-[9px] text-white/35">
                  <span>Feasibility</span><span className="text-teal">81</span>
                </div>
                <div className="h-1 overflow-hidden rounded-full bg-white/10"><div className="h-full w-[81%] bg-teal" /></div>
              </div>
            </div>
            <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Next step</p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-white/45">
                Talk to 5 students who have this problem. The idea detail page is ready for a validation checklist API.
              </p>
              <Button to="/ai-lab" variant="ghost" size="sm" icon="arrow" className="mt-3 w-full" onClick={onClose}>
                Open in AI Lab
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </Modal>
  );
}
