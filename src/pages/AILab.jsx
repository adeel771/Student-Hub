import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Bot,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock,
  Command,
  Lightbulb,
  Lock,
  Plus,
  RotateCcw,
  Send,
  Sparkles,
  Users,
  WandSparkles,
  Zap,
} from 'lucide-react';
import Avatar from '../components/ui/Avatar';
import Button from '../components/ui/Button';
import { ProgressRing } from '../components/visuals/Charts';
import { cn } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { AnimatedHeading, Reveal } from '../components/ui/Motion';

const presets = [
  {
    id: 'lab',
    label: 'Shared lab equipment',
    prompt: 'Students need short-term access to expensive lab equipment, while departments sit on idle inventory.',
    response: {
      title: 'A verified lending layer for campus hardware',
      directions: [
        'Start with one department and one category (oscilloscopes) instead of every lab item.',
        'Use faculty verification instead of building a complex reputation system on day one.',
        'Charge a small insurance fee per booking, not a marketplace commission.',
      ],
      risks: ['Asset damage disputes', 'Booking no-shows', 'Department buy-in'],
      skills: ['React', 'Postgres', 'Operations'],
      score: 91,
    },
  },
  {
    id: 'fyp',
    label: 'FYP documentation chaos',
    prompt: 'Final year students manage proposals, supervisor feedback, and versions across email, WhatsApp, and random folders.',
    response: {
      title: 'A single source of truth for final year projects',
      directions: [
        'Own the document review loop first — uploads, comments, and approvals.',
        'Make supervisor visibility the killer feature, not student task management.',
        'Ship a public project page at the end so the work becomes portfolio evidence.',
      ],
      risks: ['Institutional procurement cycles', 'Document permission complexity', 'Low willingness to pay'],
      skills: ['Product', 'React', 'Supabase'],
      score: 88,
    },
  },
  {
    id: 'community',
    label: 'Dead campus communities',
    prompt: 'Campus clubs create WhatsApp groups that die after two weeks because nobody owns the next activity.',
    response: {
      title: 'A community operating system for student clubs',
      directions: [
        'Replace the group chat with a weekly rhythm: one prompt, one demo, one commitment.',
        'Give each community a visible streak and a rotating host role.',
        'Measure helpful replies, not message volume — volume kills communities.',
      ],
      risks: ['Moderation load', 'Empty-room problem', 'Notification fatigue'],
      skills: ['Community', 'Design', 'Node'],
      score: 84,
    },
  },
  {
    id: 'ai',
    label: 'AI study companion',
    prompt: 'Students record lectures but never revisit them. Notes are messy and disconnected from what will be examined.',
    response: {
      title: 'Lecture recordings that become study maps',
      directions: [
        'Focus on the 20% of lecture moments that map to exam questions.',
        'Do processing on-device or with a clear privacy contract — trust is the product.',
        'Let students correct the concept map. Corrections are the moat.',
      ],
      risks: ['Recording consent', 'Hallucinated summaries', 'Storage costs'],
      skills: ['AI', 'FastAPI', 'React'],
      score: 93,
    },
  },
];

const initialMessages = [
  {
    role: 'assistant',
    content:
      'Welcome to the Idea Lab. Describe a problem you have noticed on campus — be specific about who struggles and what happens today. I will give you three buildable directions, the main risks, and the skills you need.',
    meta: 'intro',
  },
];

export default function AILab() {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [preset, setPreset] = useState(presets[0]);
  const [saved, setSaved] = useState(false);
  const [credits, setCredits] = useState(18);
  const timeoutRef = useRef(null);
  const scrollRef = useRef(null);
  const { toast } = useApp();

  useEffect(() => () => window.clearTimeout(timeoutRef.current), []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const send = (raw) => {
    const text = (raw ?? input).trim();
    if (!text || thinking) return;
    setMessages((current) => [...current, { role: 'user', content: text, meta: `prompt ${current.length}` }]);
    setInput('');
    setThinking(true);
    setCredits((c) => Math.max(0, c - 1));

    const matched =
      presets.find((item) =>
        text.toLowerCase().includes(item.label.split(' ')[0].toLowerCase()),
      ) || preset;

    timeoutRef.current = window.setTimeout(() => {
      setMessages((current) => [
        ...current,
        {
          role: 'assistant',
          content: `Here are three directions for “${text.length > 72 ? `${text.slice(0, 72)}…` : text}”.`,
          plan: matched.response,
          meta: 'generated',
        },
      ]);
      setThinking(false);
    }, 1150);
  };

  const reset = () => {
    window.clearTimeout(timeoutRef.current);
    setMessages(initialMessages);
    setThinking(false);
    toast('Session cleared', 'info');
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.07] pt-32 pb-10 sm:pt-36">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-lines absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_0%,black,transparent)]" />
          <div className="glow-teal absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 opacity-40 blur-3xl" />
        </div>
        <div className="container-x relative z-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <Reveal y={12} className="mb-5 inline-flex items-center gap-2 rounded-full border border-teal/25 bg-teal/[0.06] px-3 py-1.5">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" />
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-teal/80">Student Hub AI · simulated preview</span>
              </Reveal>
              <AnimatedHeading
                as="h1"
                scroll={false}
                parts={[{ text: 'From blank page' }, { text: 'to buildable idea.', className: 'text-teal' }]}
                className="display text-[clamp(2.6rem,6vw,5rem)] text-bone"
              />
              <Reveal delay={0.3}>
                <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-white/50">
                  A thinking partner for the messy stage. Describe the problem; get angles, risks,
                  a validation plan, and a skill checklist. No sign-up required for this demo.
                </p>
              </Reveal>
            </div>
            <Reveal delay={0.25} className="flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/35">
                <Lock className="h-3 w-3" /> On-device demo state
              </span>
              <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-wider text-white/35">
                <Zap className="h-3 w-3 text-orange" /> {credits} credits left
              </span>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="relative py-6 sm:py-8">
        <div className="container-x">
          <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-900 shadow-lift">
            <div className="grid min-h-[640px] lg:grid-cols-[230px_1fr] xl:grid-cols-[230px_1fr_286px]">
              {/* sessions rail */}
              <aside className="hidden flex-col border-r border-white/[0.07] bg-ink-950/40 p-3 lg:flex">
                <button
                  type="button"
                  onClick={reset}
                  className="flex items-center justify-center gap-2 rounded-lg border border-teal/25 bg-teal/[0.08] py-2.5 text-[11.5px] font-semibold text-teal transition-colors hover:bg-teal/15"
                >
                  <Plus className="h-3.5 w-3.5" /> New session
                </button>

                <p className="px-2 pb-2 pt-5 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/25">Today</p>
                {[
                  ['Campus equipment lending', true],
                  ['FYP documentation flow', false],
                  ['AI study companion', false],
                ].map(([label, active]) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => toast('Historical sessions are mocked in this demo', 'info')}
                    className={cn(
                      'mb-1 flex items-start gap-2 rounded-lg px-2.5 py-2 text-left text-[11px] leading-snug transition-colors',
                      active ? 'bg-white/[0.06] text-white/75' : 'text-white/35 hover:bg-white/[0.03] hover:text-white/60',
                    )}
                  >
                    <Command className={cn('mt-0.5 h-3 w-3 shrink-0', active ? 'text-teal' : 'text-white/25')} />
                    <span className="line-clamp-2">{label}</span>
                  </button>
                ))}

                <p className="px-2 pb-2 pt-4 font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/25">Prompt library</p>
                <div className="space-y-1">
                  {presets.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setPreset(item);
                        setInput(item.prompt);
                      }}
                      className="flex w-full items-start gap-2 rounded-lg px-2.5 py-2 text-left text-[10.5px] leading-snug text-white/35 transition-colors hover:bg-white/[0.03] hover:text-white/65"
                    >
                      <Lightbulb className="mt-0.5 h-3 w-3 shrink-0 text-orange/50" />
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="mt-auto rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                  <div className="flex items-center justify-between font-mono text-[8.5px] uppercase tracking-wider text-white/30">
                    <span>Monthly credits</span>
                    <span className="text-teal">{credits}/20</span>
                  </div>
                  <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                    <div className="h-full rounded-full bg-teal transition-all duration-500" style={{ width: `${(credits / 20) * 100}%` }} />
                  </div>
                  <p className="mt-2 text-[9.5px] leading-relaxed text-white/25">Resets on the 1st. Demo credits are not real.</p>
                </div>
              </aside>

              {/* chat */}
              <div className="flex min-h-[640px] flex-col">
                <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <span className="grid h-7 w-7 place-items-center rounded-lg bg-teal/15">
                      <WandSparkles className="h-3.5 w-3.5 text-teal" />
                    </span>
                    <div>
                      <p className="text-[12px] font-semibold text-white/80">Idea session</p>
                      <p className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-white/25">
                        <span className="h-1 w-1 rounded-full bg-teal" /> model · studenthub-preview
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={reset}
                      className="flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1.5 text-[10px] text-white/35 hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" /> Reset
                    </button>
                    <span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-white/25">demo</span>
                  </div>
                </div>

                <div ref={scrollRef} className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-5" data-lenis-prevent>
                  {messages.map((message, index) =>
                    message.role === 'user' ? (
                      <div key={index} className="flex justify-end">
                        <div className="max-w-[85%]">
                          <div className="flex items-center justify-end gap-2 pb-1.5">
                            <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">you</span>
                            <Avatar name="Aarav Mehta" size={18} />
                          </div>
                          <div className="rounded-2xl rounded-br-sm bg-teal px-4 py-3 text-[12.5px] leading-relaxed text-ink-950">
                            {message.content}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div key={index} className="flex gap-2.5">
                        <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-teal/25 bg-teal/10">
                          <Sparkles className="h-3.5 w-3.5 text-teal" />
                        </span>
                        <div className="min-w-0 max-w-[92%] flex-1">
                          <div className="flex items-center gap-2 pb-1.5">
                            <span className="text-[10px] font-semibold text-white/55">Student Hub AI</span>
                            <span className="font-mono text-[8px] uppercase tracking-wider text-white/20">preview</span>
                          </div>
                          <div className="rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.03] p-3.5 sm:p-4">
                            <p className="text-[12.5px] leading-relaxed text-white/70">{message.content}</p>

                            {message.plan && (
                              <div className="mt-3 space-y-3">
                                <div className="rounded-xl border border-teal/15 bg-teal/[0.03] p-3">
                                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-teal/70">Suggested direction</p>
                                  <p className="mt-1 text-[13px] font-semibold leading-snug text-white/85">{message.plan.title}</p>
                                </div>
                                <div>
                                  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">Three angles</p>
                                  <div className="mt-1.5 space-y-1.5">
                                    {message.plan.directions.map((direction, i) => (
                                      <div key={direction} className="flex gap-2 text-[11.5px] leading-relaxed text-white/50">
                                        <span className="font-mono text-[9px] text-orange/60">0{i + 1}</span>
                                        {direction}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                                <div className="grid gap-2 sm:grid-cols-2">
                                  <div className="rounded-lg border border-white/[0.07] p-2.5">
                                    <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-orange/70">
                                      <CircleAlert className="h-3 w-3" /> Main risks
                                    </p>
                                    <ul className="mt-1.5 space-y-1">
                                      {message.plan.risks.map((risk) => (
                                        <li key={risk} className="text-[10.5px] text-white/40">· {risk}</li>
                                      ))}
                                    </ul>
                                  </div>
                                  <div className="rounded-lg border border-white/[0.07] p-2.5">
                                    <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-teal/70">
                                      <CheckCircle2 className="h-3 w-3" /> Skills to assemble
                                    </p>
                                    <div className="mt-1.5 flex flex-wrap gap-1">
                                      {message.plan.skills.map((skill) => (
                                        <span key={skill} className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[8.5px] text-white/45">{skill}</span>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-2.5">
                                  <span className="font-mono text-[8.5px] uppercase tracking-wider text-white/25">Signal score</span>
                                  <span className="font-mono text-[11px] text-teal">{message.plan.score}/100</span>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setSaved(true);
                                      toast('Idea snapshot saved to your dashboard (demo)');
                                    }}
                                    className="ml-auto inline-flex items-center gap-1 rounded-full border border-white/10 px-2.5 py-1 text-[9.5px] text-white/45 hover:border-teal/40 hover:text-teal"
                                  >
                                    <Bookmark className="h-3 w-3" /> Save
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => toast('Project creation will connect to the dashboard API', 'info')}
                                    className="inline-flex items-center gap-1 rounded-full bg-bone px-2.5 py-1 text-[9.5px] font-semibold text-ink-950"
                                  >
                                    Create project <ArrowUpRight className="h-3 w-3" />
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    ),
                  )}

                  {thinking && (
                    <div className="flex gap-2.5">
                      <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-teal/25 bg-teal/10">
                        <Bot className="h-3.5 w-3.5 text-teal" />
                      </span>
                      <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.03] px-4 py-3">
                        {[0, 1, 2].map((i) => (
                          <span
                            key={i}
                            className="h-1.5 w-1.5 animate-bounce rounded-full bg-teal/60"
                            style={{ animationDelay: `${i * 120}ms` }}
                          />
                        ))}
                        <span className="ml-1.5 font-mono text-[9px] uppercase tracking-wider text-white/25">mapping directions</span>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/[0.07] p-3 sm:p-4">
                  <div className="no-scrollbar mb-2.5 flex gap-1.5 overflow-x-auto">
                    {presets.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setPreset(item);
                          send(item.prompt);
                        }}
                        className="shrink-0 rounded-full border border-white/10 bg-white/[0.02] px-2.5 py-1 text-[10px] text-white/40 transition-colors hover:border-teal/30 hover:text-teal"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <form
                    onSubmit={(event) => {
                      event.preventDefault();
                      send();
                    }}
                    className="flex items-end gap-2 rounded-xl border border-white/12 bg-white/[0.03] p-2 focus-within:border-teal/40"
                  >
                    <textarea
                      value={input}
                      onChange={(event) => setInput(event.target.value)}
                      onKeyDown={(event) => {
                        if (event.key === 'Enter' && !event.shiftKey) {
                          event.preventDefault();
                          send();
                        }
                      }}
                      rows={2}
                      placeholder="Describe the problem. Who struggles, and what happens today?"
                      className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-1.5 text-[12.5px] leading-relaxed text-bone placeholder:text-white/25"
                    />
                    <button
                      type="submit"
                      disabled={!input.trim() || thinking}
                      className="mb-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal text-ink-950 transition-all hover:bg-teal-400 disabled:opacity-30"
                      aria-label="Send prompt"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  </form>
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[8px] uppercase tracking-wider text-white/20">
                    <span className="flex items-center gap-1"><Command className="h-2.5 w-2.5" /> Enter to send · Shift+Enter for a new line</span>
                    <span>Simulated output · not a real model</span>
                  </div>
                </div>
              </div>

              {/* insight rail */}
              <aside className="hidden flex-col border-l border-white/[0.07] bg-ink-950/40 xl:flex">
                <div className="border-b border-white/[0.07] p-4">
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/25">Idea snapshot</p>
                  <div className="mt-3 flex items-center gap-3">
                    <ProgressRing value={preset.response.score} size={62} color="#1fe3a6" />
                    <div>
                      <p className="text-[12px] font-semibold leading-snug text-white/75">{preset.response.title}</p>
                      <p className="mt-1 font-mono text-[8px] uppercase tracking-wider text-white/25">Signal based on 12 inputs</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 overflow-y-auto p-4" data-lenis-prevent>
                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/25">Suggested next step</p>
                    <div className="mt-2 rounded-lg border border-teal/15 bg-teal/[0.04] p-3">
                      <p className="text-[11px] leading-relaxed text-white/50">
                        Interview 5 students who have this problem. Do not build the solution until at least 3 describe it unprompted.
                      </p>
                      <div className="mt-2 flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-teal/70">
                        <Clock className="h-3 w-3" /> ~90 minutes
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/25">Risks to watch</p>
                    <div className="mt-2 space-y-1.5">
                      {preset.response.risks.map((risk) => (
                        <div key={risk} className="flex items-center gap-2 rounded-md border border-white/[0.06] px-2.5 py-1.5 text-[10px] text-white/40">
                          <CircleAlert className="h-3 w-3 shrink-0 text-orange/60" />
                          {risk}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/25">Team shape</p>
                    <div className="mt-2 flex items-center gap-2">
                      {preset.response.skills.slice(0, 3).map((skill) => (
                        <span key={skill} className="flex-1 rounded-md border border-white/10 bg-white/[0.03] px-1.5 py-2 text-center font-mono text-[8.5px] text-white/45">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                    <p className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-wider text-white/25">
                      <WandSparkles className="h-3 w-3 text-orange" /> Related ideas
                    </p>
                    {['Lab equipment lending network', 'Student agent marketplace'].map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toast('Open the Ideas board to explore related posts', 'info')}
                        className="mt-2 flex w-full items-center justify-between gap-2 text-left text-[10px] text-white/35 hover:text-white/70"
                      >
                        {item} <ChevronRight className="h-3 w-3 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-auto border-t border-white/[0.07] p-3">
                  <Button
                    variant="teal"
                    size="sm"
                    className="w-full"
                    icon="up"
                    onClick={() => {
                      setSaved(true);
                      toast('Idea snapshot saved (demo)');
                    }}
                  >
                    {saved ? 'Snapshot saved' : 'Save this idea'}
                  </Button>
                </div>
              </aside>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-orange/15 bg-orange/[0.04] px-4 py-2.5">
            <p className="flex items-center gap-2 text-[10.5px] text-white/40">
              <Lock className="h-3 w-3 text-orange/70" />
              This is a frontend demonstration. The AI is simulated with sample content; no prompts are sent anywhere.
            </p>
            <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/20">API-ready interface</span>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.07] py-16">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow text-teal">Under the hood</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.5vw,2.7rem)] font-semibold leading-tight tracking-tight">
                A structured thinking tool.<br />Not a magic button.
              </h2>
              <p className="mt-3 max-w-md text-[12.5px] leading-relaxed text-white/35">
                The lab is designed to make your thinking visible. Every output is a draft you can
                challenge, edit, or throw away.
              </p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { icon: Lightbulb, title: 'Problem framing', desc: 'Turns a vague frustration into a specific user, context, and gap.' },
                { icon: CircleAlert, title: 'Risk mapping', desc: 'Names the assumptions that could kill the idea before you spend a semester.' },
                { icon: Users, title: 'Team shaping', desc: 'Suggests the skills you need and where to find them in the network.' },
              ].map((item, index) => (
                <Reveal key={item.title} delay={index * 0.08} className="rounded-xl border border-white/[0.08] bg-ink-900 p-4">
                  <item.icon className="h-4 w-4 text-teal" />
                  <p className="mt-3 text-[12.5px] font-semibold text-white/75">{item.title}</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-white/35">{item.desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
