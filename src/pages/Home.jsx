import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  FileUp,
  GitBranch,
  GraduationCap,
  Lightbulb,
  Lock,
  Quote,
  Rocket,
  Sparkles,
  Star,
  Trophy,
  Users,
  WandSparkles,
} from 'lucide-react';
import {
  communities,
  faqs,
  fypProjects,
  ideas,
  leaderboard,
  people,
  projects,
  stats,
  successStories,
  testimonials,
} from '../lib/data';
import { AnimatedHeading, Counter, Marquee, Reveal, Stagger, useTilt } from '../components/ui/Motion';
import Avatar, { AvatarStack } from '../components/ui/Avatar';
import SectionHead from '../components/ui/SectionHead';
import Button from '../components/ui/Button';
import IdeaCard from '../components/cards/IdeaCard';
import ProjectCard, { ProjectRow } from '../components/cards/ProjectCard';
import CommunityCard from '../components/cards/CommunityCard';
import ProjectArt from '../components/visuals/ProjectArt';
import Tabs from '../components/ui/Tabs';
import Accordion from '../components/ui/Accordion';
import { ArrowCardLink, Progress } from '../components/ui/Bits';
import { cn, formatCount } from '../lib/utils';
import { useApp } from '../context/AppContext';

/* ---------------------------------- HERO --------------------------------- */

const labPrompts = [
  {
    prompt: 'I want to help students share expensive lab equipment between campuses.',
    ideas: [
      'Hourly equipment lending with a trust score',
      'A “lab passport” verified by faculty',
      'Insurance-lite deposit micro-payments',
    ],
    score: 92,
  },
  {
    prompt: 'Students keep missing deadlines because group work lives in five different chats.',
    ideas: [
      'One shared timeline per project',
      'Auto-extract tasks from conversations',
      'A weekly “what is actually left” digest',
    ],
    score: 89,
  },
  {
    prompt: 'I want to turn final year projects into something recruiters actually trust.',
    ideas: [
      'Verified proof-of-work profiles',
      'Supervisor-signed project pages',
      'Public demo links with usage analytics',
    ],
    score: 94,
  },
];

function HeroLabCard() {
  const tiltRef = useTilt({ max: 4 });
  const [active, setActive] = useState(0);
  const item = labPrompts[active];

  useEffect(() => {
    const timer = window.setInterval(() => setActive((v) => (v + 1) % labPrompts.length), 5200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="relative mx-auto w-full max-w-[520px] lg:mr-0" style={{ perspective: '1200px' }}>
      <div className="pointer-events-none absolute -inset-8 rounded-[40px] border border-white/[0.05]" />
      <div className="pointer-events-none absolute -inset-8 rounded-[40px] border border-white/[0.03] [transform:rotate(-4deg)]" />

      <div ref={tiltRef} className="relative rounded-2xl border border-white/12 bg-ink-900/85 p-3 shadow-lift backdrop-blur-xl sm:p-4">
        <div className="flex items-center gap-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange">
            <WandSparkles className="h-3.5 w-3.5 text-ink-950" />
          </span>
          <div className="leading-none">
            <p className="text-[11.5px] font-semibold text-white/85">Student Hub Idea Lab</p>
            <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/30">Simulated AI preview</p>
          </div>
          <span className="ml-auto flex items-center gap-1.5 rounded-full border border-teal/25 bg-teal/[0.08] px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-teal">
            <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> ready
          </span>
        </div>

        <div className="mt-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3.5">
          <div className="flex items-start gap-2.5">
            <Avatar name="You" size={24} />
            <div className="min-w-0">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">Your prompt</p>
              <motion.p
                key={`${active}-prompt`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mt-1 text-[12px] leading-relaxed text-white/70"
              >
                {item.prompt}
              </motion.p>
            </div>
          </div>

          <div className="my-3.5 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/[0.07]" />
            <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-orange/70">student hub suggests</span>
            <div className="h-px flex-1 bg-white/[0.07]" />
          </div>

          <div className="space-y-2">
            {item.ideas.map((idea, index) => (
              <motion.div
                key={`${active}-${idea}`}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15 + index * 0.09, duration: 0.35 }}
                className="group flex items-center gap-2.5 rounded-lg border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-orange/30"
              >
                <span className="font-mono text-[9px] text-orange/60">0{index + 1}</span>
                <p className="flex-1 text-[11.5px] text-white/65">{idea}</p>
                <Sparkles className="h-3 w-3 text-white/20 transition-colors group-hover:text-orange" />
              </motion.div>
            ))}
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-teal/15 bg-teal/[0.04] px-3 py-2.5">
            <div className="flex items-center gap-2">
              <CircleCheck className="h-3.5 w-3.5 text-teal" />
              <span className="text-[10.5px] text-white/55">Validation angle generated</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1 w-14 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-teal" style={{ width: `${item.score}%` }} />
              </div>
              <span className="font-mono text-[10px] text-teal">{item.score}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          {labPrompts.map((_, index) => (
            <button
              key={index}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Show prompt ${index + 1}`}
              className={cn(
                'h-1 rounded-full transition-all duration-500',
                index === active ? 'w-6 bg-orange' : 'w-2 bg-white/15 hover:bg-white/30',
              )}
            />
          ))}
          <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.14em] text-white/20">
            {String(active + 1).padStart(2, '0')} / 03
          </span>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-3 -top-8 hidden w-[190px] rounded-xl border border-white/12 bg-ink-850/95 p-3 shadow-lift backdrop-blur-xl sm:block"
      >
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-white/30">
            <Users className="h-3 w-3 text-teal" /> Teammates
          </span>
          <span className="font-mono text-[9px] text-teal">3 matched</span>
        </div>
        <div className="mt-2.5 flex items-center">
          <AvatarStack names={['Zainab Qureshi', 'Maya Fernandes', 'Dev Patel']} size={24} max={3} />
          <span className="ml-auto font-mono text-[8px] text-white/25">92% fit</span>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-7 -left-2 hidden w-[210px] rounded-xl border border-white/12 bg-ink-850/95 p-3 shadow-lift backdrop-blur-xl sm:block"
      >
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange/15 text-orange">
            <Trophy className="h-3.5 w-3.5" />
          </span>
          <div>
            <p className="text-[10.5px] font-semibold text-white/80">+120 points today</p>
            <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">14-day streak</p>
          </div>
        </div>
        <div className="mt-2.5 flex gap-0.5">
          {Array.from({ length: 14 }).map((_, index) => (
            <span
              key={index}
              className={cn('h-3 flex-1 rounded-[2px]', index > 10 ? 'bg-orange' : 'bg-orange/25')}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pb-12 pt-28 sm:pt-32 lg:pb-16 lg:pt-36">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,black,transparent)]" />
        <div className="glow-orange absolute -left-40 -top-32 h-[620px] w-[720px] opacity-60 blur-2xl" />
        <div className="glow-teal absolute -right-48 top-1/3 h-[500px] w-[560px] opacity-50 blur-3xl" />
        <div className="absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        <svg className="absolute -right-16 top-10 h-[420px] w-[420px] opacity-[0.13]" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle cx="200" cy="200" r="180" stroke="white" />
          <circle cx="200" cy="200" r="140" stroke="white" strokeDasharray="2 8" />
          <circle cx="200" cy="200" r="90" stroke="#ff5a1f" />
        </svg>
      </div>

      <div className="container-x relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-10">
          <div>
            <Reveal y={14} className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.035] px-3 py-1.5 backdrop-blur">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-teal" />
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55">
                AI-powered student innovation
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-orange/90">Season 02</span>
            </Reveal>

            <AnimatedHeading
              as="h1"
              scroll={false}
              delay={0.1}
              stagger={0.055}
              parts={[
                { text: 'Where student' },
                { text: 'ideas become' },
                { text: 'real products.', className: 'text-orange' },
              ]}
              className="display max-w-[12ch] text-[clamp(3rem,7.4vw,6.6rem)] text-bone"
            />

            <Reveal delay={0.45} y={24}>
              <p className="mt-7 max-w-lg text-[15px] leading-relaxed text-white/55 sm:text-[16px]">
                Student Hub is the network where students generate ideas with AI, build with their
                campus, ship real projects, and get discovered for the work they can actually do.
              </p>
            </Reveal>

            <Reveal delay={0.55} y={22} className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/signup" size="lg" icon="up">
                Join the network
              </Button>
              <Button to="/projects" variant="ghost" size="lg" icon="arrow">
                Explore projects
              </Button>
            </Reveal>

            <Reveal delay={0.65} y={20} className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-3">
              <div className="flex items-center gap-3">
                <AvatarStack names={['Aarav Mehta', 'Zainab Qureshi', 'Rohan Iyer', 'Maya Fernandes']} size={30} />
                <div>
                  <p className="text-[11.5px] font-medium text-white/70">12,400+ student builders</p>
                  <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/30">180 campuses · 38 countries</p>
                </div>
              </div>
              <div className="hidden h-8 w-px bg-white/10 sm:block" />
              <div className="flex items-center gap-1.5">
                <div className="flex gap-0.5 text-orange">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/35">Loved by builders</span>
              </div>
            </Reveal>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <HeroLabCard />
          </motion.div>
        </div>
      </div>

      <div className="container-x relative z-10 mt-16">
        <div className="grid grid-cols-2 gap-y-6 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.07}
              className={cn(
                'flex flex-col gap-1 px-1 sm:px-6',
                index !== 0 && 'sm:border-l sm:border-white/[0.08]',
                index === 2 && 'border-l border-white/[0.08] sm:border-l',
              )}
            >
              <span className="font-mono text-[clamp(1.8rem,3vw,2.6rem)] font-medium leading-none tracking-tight text-bone">
                <Counter value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-1 text-[11.5px] font-medium text-white/55">{stat.label}</span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/25">{stat.note}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ CAMPUS MARQUEE ----------------------------- */

const campuses = ['NUST', 'LUMS', 'IIT DELHI', 'VIT', 'BITS PILANI', 'GIKI', 'FAST', 'NIT TRICHY', 'AUB', 'AKU', 'UMT', 'MANIPAL'];

function CampusMarquee() {
  return (
    <section className="relative overflow-hidden border-y border-white/[0.07] bg-ink-900/40 py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex items-center gap-6">
        <span className="ml-5 hidden shrink-0 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25 lg:block">
          Building across
        </span>
        <Marquee speed={45} className="mask-fade-x">
          {campuses.map((campus) => (
            <span key={campus} className="mx-6 flex items-center gap-3 text-white/35">
              <span className="whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em]">{campus}</span>
              <span className="h-1 w-1 rounded-full bg-orange/40" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ------------------------------ TRENDING IDEAS ----------------------------- */

function TrendingIdeas() {
  const [category, setCategory] = useState('All');
  const scrollerRef = useRef(null);
  const navigate = useNavigate();

  const filtered = ideas
    .filter((idea) => category === 'All' || idea.category === category)
    .slice(0, 7);

  const scrollBy = (direction) => {
    scrollerRef.current?.scrollBy({ left: direction * 340, behavior: 'smooth' });
  };

  const categories = ['All', 'AI', 'Climate', 'Health', 'EdTech', 'FinTech'];

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-0 top-1/3 h-[360px] w-[360px] rounded-full bg-orange/[0.05] blur-3xl" />
      </div>
      <div className="container-x relative z-10">
        <SectionHead
          index="01"
          eyebrow="Trending this week"
          title={[{ text: 'Ideas gaining' }, { text: 'momentum.', className: 'text-orange' }]}
          description="Real problems, posted by students, sharpened by the community. Upvote what deserves to exist."
          action={
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/55 transition-colors hover:border-white/30 hover:text-white"
                aria-label="Scroll ideas left"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-white/55 transition-colors hover:border-white/30 hover:text-white"
                aria-label="Scroll ideas right"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <Button to="/ideas" variant="ghost" size="sm">All ideas</Button>
            </div>
          }
        />

        <div className="mt-8 flex items-center justify-between gap-4">
          <Tabs tabs={categories} value={category} onChange={setCategory} size="sm" className="w-fit max-w-full" />
          <span className="hidden font-mono text-[9px] uppercase tracking-[0.16em] text-white/25 sm:block">
            Drag · scroll · upvote
          </span>
        </div>

        <div
          ref={scrollerRef}
          className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:-mx-7 sm:px-7 lg:-mx-10 lg:px-10"
        >
          {filtered.map((idea, index) => (
            <div key={idea.id} className="w-[290px] shrink-0 snap-start sm:w-[330px]">
              <IdeaCard idea={idea} index={index} onOpen={() => navigate('/ideas')} className="h-full" />
            </div>
          ))}
          <Link
            to="/ideas"
            className="group flex w-[220px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-5 transition-colors hover:border-orange/40 hover:bg-orange/[0.03]"
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/40 transition-all group-hover:border-orange group-hover:text-orange">
              <ArrowUpRight className="h-4 w-4" />
            </span>
            <div>
              <p className="text-[15px] font-semibold text-white/75">Have a different idea?</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-white/35">Publish it in two minutes and let the network pressure-test it.</p>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-[0.14em] text-orange">
                Share an idea <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- AI LAB -------------------------------- */

function AILabIntro() {
  const [index, setIndex] = useState(0);
  const current = labPrompts[index];

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((v) => (v + 1) % labPrompts.length), 5600);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-hidden border-y border-teal/10 bg-[#06100c]">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_60%_at_70%_50%,black,transparent)]" />
        <div className="glow-teal absolute right-0 top-0 h-[520px] w-[700px] opacity-60 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-[300px] w-[300px] rounded-full bg-teal/[0.06] blur-3xl" />
      </div>

      <div className="container-x relative z-10 py-20 sm:py-24 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal y={14} className="mb-6 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-teal">02</span>
              <span className="h-px w-8 bg-teal/30" />
              <span className="eyebrow text-teal/70">Student Hub AI Lab</span>
            </Reveal>
            <AnimatedHeading
              parts={[
                { text: 'Stuck at the' },
                { text: 'blank page?' },
                { text: 'Start with an idea.', className: 'text-teal' },
              ]}
              className="display max-w-[13ch] text-[clamp(2.5rem,5.2vw,4.6rem)] text-bone"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-white/50">
                Describe the problem you keep noticing on campus. Student Hub turns it into angles,
                risks, a validation plan, and the exact skills you need to build it.
              </p>
            </Reveal>

            <Stagger className="mt-8 grid gap-2.5 sm:grid-cols-2" stagger={0.08}>
              {[
                ['Generate', 'Three distinct product angles, not one generic answer.'],
                ['Pressure-test', 'Risk map, assumptions, and who already failed at this.'],
                ['Assemble', 'A skill checklist and a suggested founding team.'],
                ['Track', 'Turn the idea into a project with milestones.'],
              ].map(([title, desc], i) => (
                <div key={title} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-3.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[9px] text-teal/60">0{i + 1}</span>
                    <p className="text-[12.5px] font-semibold text-white/80">{title}</p>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-white/35">{desc}</p>
                </div>
              ))}
            </Stagger>

            <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/ai-lab" variant="teal" icon="up">Open the AI Lab</Button>
              <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white/25">
                <Lock className="h-3 w-3" /> Demo · no data leaves your device
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.15} y={40} className="relative">
            <div className="absolute -inset-3 rounded-3xl border border-teal/10" />
            <div className="relative overflow-hidden rounded-2xl border border-teal/20 bg-ink-950/80 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl">
              <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-teal" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/40">idea.session</span>
                </div>
                <span className="rounded-full border border-white/10 px-2 py-1 font-mono text-[8px] uppercase tracking-wider text-white/30">
                  mock model
                </span>
              </div>

              <div className="p-4">
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-teal px-4 py-3 text-[12px] leading-relaxed text-ink-950">
                  {current.prompt}
                </div>

                <div className="mt-4 flex items-start gap-2.5">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-teal/30 bg-teal/10">
                    <Sparkles className="h-3 w-3 text-teal" />
                  </span>
                  <div className="flex-1 rounded-2xl rounded-tl-sm border border-white/[0.08] bg-white/[0.03] p-3.5">
                    <p className="font-mono text-[8px] uppercase tracking-[0.18em] text-teal/60">Direction 01</p>
                    <p className="mt-1.5 text-[12.5px] font-medium leading-relaxed text-white/80">{current.ideas[0]}</p>
                    <div className="mt-3.5 space-y-1.5">
                      {current.ideas.slice(1).map((idea) => (
                        <div key={idea} className="flex items-start gap-2 text-[11px] text-white/40">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-white/25" />
                          {idea}
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {['Validate with 10 students', 'Effort: medium', 'Skills: React + AI'].map((tag) => (
                        <span key={tag} className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[8px] text-white/35">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                  <WandSparkles className="h-3.5 w-3.5 text-teal/60" />
                  <span className="flex-1 text-[11px] text-white/25">Refine the idea or ask what to build first…</span>
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-teal text-ink-950">
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.015] px-4 py-2.5">
                <div className="flex items-center gap-2 font-mono text-[8px] uppercase tracking-wider text-white/25">
                  <span className="h-1 w-1 rounded-full bg-teal" /> {index + 1} of 3 sample sessions
                </div>
                <div className="flex gap-1">
                  {labPrompts.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Show sample ${i + 1}`}
                      onClick={() => setIndex(i)}
                      className={cn('h-1 rounded-full transition-all', i === index ? 'w-5 bg-teal' : 'w-1.5 bg-white/15')}
                    />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- FEATURED PROJECTS ---------------------------- */

function FeaturedProjects() {
  const navigate = useNavigate();
  const feature = projects[0];

  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHead
          index="03"
          eyebrow="Shipped by students"
          title={[{ text: 'Proof of work,' }, { text: 'not promises.', className: 'text-orange' }]}
          description="Live products with real users, public repositories, and the names of the students who built them."
          action={<Button to="/projects" variant="ghost" size="md">Browse all projects</Button>}
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="lg:col-span-2 lg:row-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.09] bg-ink-900">
              <div className="relative overflow-hidden">
                <ProjectArt
                  variant={feature.variant}
                  hue={feature.hue}
                  className="aspect-[16/8] transition-transform duration-[1200ms] group-hover:scale-[1.02] sm:aspect-[16/7]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-orange px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-ink-950">
                    <Trophy className="h-3 w-3" /> Project of the week
                  </span>
                </div>
                <div className="absolute right-4 top-4 flex gap-1.5">
                  {[feature.github].map((link) => (
                    <a
                      key={link}
                      href={link}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/40 text-white/60 backdrop-blur transition-colors hover:border-white/35 hover:text-white"
                      aria-label="View source"
                      onClick={(event) => event.stopPropagation()}
                    >
                      <GitBranch className="h-3.5 w-3.5" />
                    </a>
                  ))}
                  <a
                    href={feature.live}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-black/40 text-white/60 backdrop-blur transition-colors hover:border-orange hover:text-orange"
                    aria-label="Open live project"
                    onClick={(event) => event.stopPropagation()}
                  >
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-orange/25 bg-orange/10 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-orange">
                    {feature.category}
                  </span>
                  {feature.tech.map((tech) => (
                    <span key={tech} className="rounded-full border border-white/10 px-2.5 py-1 font-mono text-[9px] text-white/35">
                      {tech}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-none tracking-tight">
                  {feature.title}
                  <span className="ml-2 align-middle font-mono text-[11px] font-normal tracking-wider text-white/25">v2.4</span>
                </h3>
                <p className="mt-2 text-[13.5px] text-white/45">{feature.description}</p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                  <div className="flex items-center gap-2.5">
                    <AvatarStack names={feature.team} size={28} />
                    <div className="leading-tight">
                      <p className="text-[11.5px] font-medium text-white/70">Built by {feature.team.length} students</p>
                      <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">Rohan, Lina & Sara</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-[10px] text-white/35">
                    <span>{formatCount(feature.likes)} likes</span>
                    <span>{formatCount(feature.views)} views</span>
                    <button
                      type="button"
                      onClick={() => navigate('/projects')}
                      className="inline-flex items-center gap-1 rounded-full bg-bone px-3.5 py-2 text-[11px] font-semibold text-ink-950 transition-colors hover:bg-white"
                    >
                      View project <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.1}>
            <ProjectCard project={projects[1]} onOpen={() => navigate('/projects')} compact />
          </Reveal>
          <Reveal delay={0.18}>
            <ProjectCard project={projects[2]} onOpen={() => navigate('/projects')} compact />
          </Reveal>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          <Reveal className="min-w-0 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 px-5 py-2">
            <div className="flex items-center justify-between border-b border-white/[0.07] py-3">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" /> Live right now
              </span>
              <Link to="/projects" className="font-mono text-[9px] uppercase tracking-wider text-white/30 hover:text-orange">
                View all
              </Link>
            </div>
            {projects.slice(3, 6).map((project) => (
              <ProjectRow key={project.id} project={project} onOpen={() => navigate('/projects')} />
            ))}
          </Reveal>

          <Reveal delay={0.1} className="relative overflow-hidden rounded-2xl border border-orange/20 bg-gradient-to-br from-orange/[0.14] via-ink-900 to-ink-900 p-6">
            <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange/20 blur-3xl" />
            <div className="flex h-full flex-col justify-between">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-orange/80">Open call</span>
                <h3 className="mt-3 text-[26px] font-semibold leading-tight tracking-tight">
                  Need a frontend builder for a climate project?
                </h3>
                <p className="mt-2 text-[12.5px] leading-relaxed text-white/45">
                  Sara is looking for one collaborator to help ship Verdant before the spring demo day.
                </p>
              </div>
              <div className="mt-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Avatar name="Sara Aziz" size={26} />
                  <span className="text-[11px] text-white/55">Sara Aziz · Aga Khan</span>
                </div>
                <Button to="/fyp" size="sm" variant="ghost" icon="arrow">Offer to help</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- COMMUNITY ------------------------------- */

function CommunityShowcase() {
  const navigate = useNavigate();
  return (
    <section className="relative overflow-hidden border-y border-white/[0.07] bg-[#08110d] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_50%_60%_at_80%_30%,black,transparent)]" />
        <div className="glow-teal absolute -right-32 top-0 h-[500px] w-[640px] opacity-50 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[300px] w-[400px] rounded-full bg-teal/[0.04] blur-3xl" />
      </div>

      <div className="container-x relative z-10">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <SectionHead
              index="04"
              eyebrow="Student communities"
              title={[{ text: 'Your campus.' }, { text: 'Your people.', className: 'text-teal' }]}
              description="Communities are where ideas get honest feedback, teams form, and projects stop being side quests."
              className="!block"
            />
            <Reveal className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/community" variant="teal" icon="arrow">Explore communities</Button>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">
                {communities.length * 390}+ active members
              </span>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {[
              { value: '38', label: 'Countries', tone: 'text-teal' },
              { value: '412', label: 'Posts this week', tone: 'text-bone' },
              { value: '96', label: 'Collabs formed', tone: 'text-bone' },
              { value: '4.9', label: 'Avg. helpfulness', tone: 'text-orange' },
            ].map((item) => (
              <div key={item.label} className="rounded-xl border border-white/[0.08] bg-white/[0.025] p-4 backdrop-blur">
                <p className={cn('font-mono text-2xl tracking-tight', item.tone)}>{item.value}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">{item.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {communities.slice(0, 4).map((community, index) => (
            <Reveal key={community.id} delay={index * 0.07}>
              <CommunityCard community={community} onOpen={() => navigate('/community')} className="bg-[#0b1512] h-full" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 overflow-hidden rounded-2xl border border-white/[0.08] bg-black/20 px-5 py-4">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <p className="flex items-center gap-2 text-[12px] text-white/45">
              <Users className="h-3.5 w-3.5 text-teal" />
              Campus chapters are led by students, for students.
            </p>
            <Link to="/community" className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-teal hover:text-teal-300">
              Start a chapter on your campus <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------- FYP ---------------------------------- */

function FypSection() {
  return (
    <section className="relative overflow-hidden bg-orange py-20 text-ink-950 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-[0.14]" style={{ filter: 'invert(1)' }} />
        <div className="absolute -right-20 -top-20 h-[420px] w-[420px] rounded-full border border-ink-950/15" />
        <div className="absolute -right-6 -top-6 h-[300px] w-[300px] rounded-full border border-ink-950/10" />
        <div className="absolute -bottom-40 left-1/3 h-[400px] w-[400px] rounded-full bg-white/25 blur-3xl" />
      </div>

      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <Reveal y={14} className="mb-6 flex items-center gap-3">
              <span className="font-mono text-[11px] tracking-[0.2em] text-ink-950/60">05</span>
              <span className="h-px w-8 bg-ink-950/25" />
              <span className="eyebrow text-ink-950/65">FYP collaboration workspace</span>
            </Reveal>
            <AnimatedHeading
              parts={[{ text: 'Your final year' }, { text: 'project should not' }, { text: 'be a group chat.' }]}
              className="display max-w-[14ch] text-[clamp(2.5rem,5.3vw,4.7rem)] text-ink-950"
            />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-lg text-[15px] leading-relaxed text-ink-950/70">
                Find serious teammates across campuses, organise every document in one place, and
                keep your supervisor in the loop without another email chain.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
              {[
                { icon: Users, title: 'Find collaborators', desc: 'Match on skills, timezone, and commitment.' },
                { icon: FileUp, title: 'Organise docs', desc: 'Proposals, chapters, reviews, and versions.' },
                { icon: CircleCheck, title: 'Track milestones', desc: 'Clear progress your supervisor can see.' },
                { icon: GraduationCap, title: 'Publish the result', desc: 'Turn the FYP into a public project page.' },
              ].map((item, index) => (
                <Reveal key={item.title} delay={0.15 + index * 0.06} className="flex items-start gap-3 rounded-xl border border-ink-950/15 bg-ink-950/[0.04] p-3.5">
                  <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-ink-950/70" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-ink-950">{item.title}</p>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-ink-950/55">{item.desc}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/fyp" variant="dark" size="lg" icon="arrow">Open FYP workspace</Button>
              <Link to="/dashboard/fyp" className="inline-flex items-center gap-1.5 px-2 py-3 text-[13px] font-semibold text-ink-950/70 underline decoration-ink-950/30 underline-offset-4 transition-colors hover:text-ink-950">
                See a live workspace
              </Link>
            </Reveal>
          </div>

          <Reveal delay={0.2} y={36} className="relative">
            <div className="rounded-2xl border border-ink-950/20 bg-ink-950 p-4 text-bone shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="grid h-6 w-6 place-items-center rounded-md bg-orange/15 text-orange">
                    <GraduationCap className="h-3 w-3" />
                  </span>
                  <span className="text-[11.5px] font-semibold text-white/80">FYP Workspace</span>
                </div>
                <span className="rounded-full border border-teal/25 bg-teal/10 px-2 py-0.5 font-mono text-[8px] uppercase tracking-wider text-teal">
                  On track
                </span>
              </div>

              <div className="mt-4 space-y-2">
                {[
                  { name: 'Chapter 01 — Proposal', status: 'Approved', progress: 100 },
                  { name: 'Chapter 02 — Literature Review', status: 'In review', progress: 72 },
                  { name: 'Chapter 03 — Methodology', status: 'Draft', progress: 38 },
                ].map((doc) => (
                  <div key={doc.name} className="rounded-lg border border-white/[0.08] bg-white/[0.025] p-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-2 text-[10.5px] text-white/65">
                        <BookOpen className="h-3 w-3 text-white/30" />
                        {doc.name}
                      </span>
                      <span className={cn('font-mono text-[8px] uppercase tracking-wider', doc.status === 'Approved' ? 'text-teal' : doc.status === 'In review' ? 'text-[#ffc85c]' : 'text-white/25')}>
                        {doc.status}
                      </span>
                    </div>
                    <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
                      <div className={cn('h-full rounded-full', doc.status === 'Approved' ? 'bg-teal' : 'bg-orange')} style={{ width: `${doc.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 rounded-lg border border-white/[0.08] bg-white/[0.02] p-2.5">
                <div className="flex items-center">
                  <AvatarStack names={['Maya Fernandes', 'Arjun Nair', 'Sara Aziz']} size={22} />
                  <span className="ml-2 text-[10px] text-white/45">3 collaborators</span>
                </div>
                <span className="font-mono text-[8px] uppercase tracking-wider text-white/25">Due Apr 2027</span>
              </div>

              <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-white/15 bg-white/[0.02] px-3 py-2.5">
                <FileUp className="h-3.5 w-3.5 text-orange" />
                <span className="text-[10px] text-white/40">Drop files to upload a new version</span>
                <span className="ml-auto rounded bg-white/10 px-1.5 py-0.5 font-mono text-[8px] text-white/40">.pdf</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------- HOW IT WORKS ------------------------------ */

const steps = [
  {
    icon: Lightbulb,
    title: 'Bring the problem',
    desc: 'Start with something you have noticed on campus. Post it, or open the AI Lab when you need a starting point.',
    tag: 'Ideate',
  },
  {
    icon: Users,
    title: 'Find your people',
    desc: 'Join a community, match with collaborators, and get feedback from students who have built before.',
    tag: 'Assemble',
  },
  {
    icon: Rocket,
    title: 'Ship the thing',
    desc: 'Turn the idea into a project with a live URL, a public repo, and milestones that prove progress.',
    tag: 'Build',
  },
  {
    icon: Trophy,
    title: 'Get discovered',
    desc: 'Earn points and badges, climb the leaderboard, and let recruiters find work you can actually show.',
    tag: 'Earn',
  },
];

function HowItWorks() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <SectionHead
          index="06"
          eyebrow="The loop"
          title={[{ text: 'How Student Hub' }, { text: 'actually works.', className: 'text-orange' }]}
          description="No passive learning. A continuous loop from a problem worth solving to work worth showing."
          align="center"
        />

        <div className="relative mt-14">
          <div className="absolute left-0 top-[38px] hidden h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent lg:block" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 0.1} className="relative">
                <div className="flex items-center gap-3 lg:flex-col lg:items-start">
                  <span className="relative z-10 grid h-[76px] w-[76px] shrink-0 place-items-center rounded-2xl border border-white/10 bg-ink-900">
                    <step.icon className="h-6 w-6 text-orange" />
                    <span className="absolute -right-1.5 -top-1.5 grid h-6 w-6 place-items-center rounded-full border border-white/10 bg-ink-950 font-mono text-[9px] text-white/45">
                      0{index + 1}
                    </span>
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-orange/60 lg:mt-5">{step.tag}</span>
                </div>
                <h3 className="mt-3 text-[20px] font-semibold tracking-tight lg:mt-2">{step.title}</h3>
                <p className="mt-2 max-w-[28ch] text-[13px] leading-relaxed text-white/40">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-14 flex flex-wrap items-center justify-center gap-4">
          <Button to="/signup" size="lg" icon="up">Start the loop</Button>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/25">Free for students · forever</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------- LEADERBOARD ------------------------------ */

function LeaderboardPreview() {
  const [range, setRange] = useState('week');
  const rows = leaderboard[range];
  const byId = (id) => people.find((person) => person.id === id);
  const podium = [rows[1], rows[0], rows[2]];

  return (
    <section className="relative overflow-hidden border-y border-white/[0.07] bg-[#070d0c] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-25" />
        <div className="glow-teal absolute left-1/3 top-0 h-[420px] w-[620px] opacity-30 blur-3xl" />
      </div>
      <div className="container-x relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <SectionHead
              index="07"
              eyebrow="The leaderboard"
              title={[{ text: 'Effort is' }, { text: 'visible here.', className: 'text-teal' }]}
              description="Points come from shipping, helping, and finishing what you start. Not from posting hot takes."
            />
            <Reveal className="mt-8">
              <Tabs tabs={['week', 'month', 'all']} value={range} onChange={setRange} size="sm" className="w-fit" />
            </Reveal>
            <Reveal delay={0.15} className="mt-8 space-y-3">
              {[
                ['Ship a project', '+150 pts', Rocket],
                ['Complete an FYP milestone', '+80 pts', GraduationCap],
                ['Helpful community answer', '+25 pts', Users],
                ['7-day build streak', '+120 pts', Sparkles],
              ].map(([label, points, Icon]) => (
                <div key={label} className="flex items-center gap-3 border-b border-white/[0.06] pb-3">
                  <Icon className="h-3.5 w-3.5 text-white/30" />
                  <span className="text-[12px] text-white/50">{label}</span>
                  <span className="ml-auto font-mono text-[11px] text-teal/80">{points}</span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.2} className="mt-8">
              <Button to="/leaderboard" variant="teal" icon="up">See full leaderboard</Button>
            </Reveal>
          </div>

          <div>
            <div className="grid grid-cols-3 items-end gap-2 sm:gap-4">
              {podium.map((entry, index) => {
                const person = byId(entry.personId);
                const isFirst = entry.rank === 1;
                return (
                  <div key={entry.personId} className={cn('text-center', isFirst && 'order-first sm:order-none')}>
                    <div className={cn('relative mx-auto mb-3 w-fit', isFirst && '-mt-6')}>
                      {isFirst && (
                        <span className="absolute -top-5 left-1/2 -translate-x-1/2">
                          <Trophy className="h-4 w-4 text-[#ffc85c]" />
                        </span>
                      )}
                      <div className={cn('rounded-full p-[2px]', isFirst ? 'bg-gradient-to-b from-[#ffc85c] to-orange' : 'bg-white/10')}>
                        <Avatar name={person.name} size={isFirst ? 62 : 48} className="ring-2 ring-[#070d0c]" />
                      </div>
                      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-[#070d0c] px-1.5 py-0.5 font-mono text-[8px] text-white/50">
                        #{entry.rank}
                      </span>
                    </div>
                    <p className="truncate text-[11.5px] font-semibold text-white/80 sm:text-[13px]">{person.name.split(' ')[0]}</p>
                    <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">{person.school.split(' · ')[0]}</p>
                    <div className={cn('mx-auto mt-2 flex h-8 items-end justify-center rounded-t-md sm:h-10', isFirst ? 'bg-teal/15' : 'bg-white/[0.04]')}>
                      <span className="pb-1.5 font-mono text-[11px] text-teal">{entry.points.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/80">
              <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">Top builders</span>
                <span className="font-mono text-[9px] uppercase tracking-wider text-white/25">Points</span>
              </div>
              {rows.slice(3, 8).map((entry) => {
                const person = byId(entry.personId);
                return (
                  <Link
                    key={entry.personId}
                    to="/leaderboard"
                    className="group flex items-center gap-3 border-b border-white/[0.05] px-4 py-2.5 transition-colors last:border-0 hover:bg-white/[0.03]"
                  >
                    <span className="w-4 font-mono text-[10px] text-white/25">{entry.rank}</span>
                    <Avatar name={person.name} size={28} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-medium text-white/75 group-hover:text-white">{person.name}</p>
                      <p className="truncate font-mono text-[8.5px] uppercase tracking-wider text-white/25">{person.school}</p>
                    </div>
                    <span className={cn('font-mono text-[9px]', entry.delta > 0 ? 'text-teal' : entry.delta < 0 ? 'text-orange/70' : 'text-white/25')}>
                      {entry.delta > 0 ? `▲${entry.delta}` : entry.delta < 0 ? `▼${Math.abs(entry.delta)}` : '—'}
                    </span>
                    <span className="w-14 text-right font-mono text-[11px] text-white/60">{entry.points.toLocaleString()}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- TESTIMONIALS ------------------------------ */

function Testimonials() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <div className="container-x">
        <SectionHead
          index="08"
          eyebrow="From the network"
          title={[{ text: 'Students who' }, { text: 'stopped waiting.', className: 'text-orange' }]}
          description="Five honest notes from builders in the network. No stock photos, no fake placement claims."
          action={<Button to="/explore" variant="ghost" size="md">Meet the builders</Button>}
        />
      </div>

      <div className="mask-fade-x mt-12">
        <Marquee speed={52} className="items-stretch">
          {testimonials.map((item) => (
            <figure
              key={item.id}
              className="mx-2 flex h-[250px] w-[330px] shrink-0 flex-col justify-between rounded-2xl border border-white/[0.08] bg-ink-900 p-5 sm:w-[360px]"
            >
              <Quote className="h-6 w-6 text-orange/60" />
              <blockquote className="mt-4 flex-1 text-[13.5px] leading-relaxed text-white/65">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-5 flex items-center gap-2.5 border-t border-white/[0.07] pt-4">
                <Avatar name={item.name} size={32} />
                <div>
                  <p className="text-[12px] font-semibold text-white/80">{item.name}</p>
                  <p className="font-mono text-[8.5px] uppercase tracking-wider text-white/30">{item.role}</p>
                </div>
                <span className="ml-auto flex gap-0.5 text-orange">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-2.5 w-2.5 fill-current" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </Marquee>
      </div>
    </section>
  );
}

/* ------------------------------ SUCCESS STORIES ---------------------------- */

function SuccessStories() {
  return (
    <section id="stories" className="relative overflow-hidden border-y border-white/[0.07] bg-[#0a0908] py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="glow-orange absolute -left-24 top-1/4 h-[400px] w-[500px] opacity-30 blur-3xl" />
        <div className="grid-lines absolute inset-0 opacity-20 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
      </div>
      <div className="container-x relative z-10">
        <SectionHead
          index="09"
          eyebrow="Success stories"
          title={[{ text: 'The work that' }, { text: 'went live.', className: 'text-orange' }]}
          description="Not case studies written by a marketing team. Student projects that moved from a campus problem to production."
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {successStories.map((story, index) => {
            const person = people.find((p) => p.id === story.personId);
            return (
              <Reveal key={story.id} delay={index * 0.09}>
                <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900 transition-all duration-500 hover:-translate-y-1 hover:border-white/20">
                  <div
                    className="relative h-[190px] overflow-hidden"
                    style={{
                      background: `radial-gradient(120% 120% at 15% 0%, hsl(${story.hue} 70% 22%), #0b0b0f 65%)`,
                    }}
                  >
                    <div className="grid-lines absolute inset-0 opacity-30" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/60 backdrop-blur">
                      {story.tag}
                    </span>
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                      <div>
                        <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/35">Duration</p>
                        <p className="mt-1 text-[15px] font-semibold text-white/85">{story.duration}</p>
                      </div>
                      <div className="flex gap-4">
                        {story.metrics.map((metric) => (
                          <div key={metric.label} className="text-right">
                            <p className="font-mono text-[8px] uppercase tracking-[0.12em] text-white/35">{metric.label}</p>
                            <p className="mt-1 text-[17px] font-semibold tracking-tight" style={{ color: `hsl(${story.hue} 80% 70%)` }}>
                              {metric.value}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[18px] font-semibold leading-snug tracking-tight text-white/85 transition-colors group-hover:text-white">
                      {story.title}
                    </h3>
                    <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-white/40">{story.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
                      <div className="flex items-center gap-2">
                        <Avatar name={person.name} size={26} />
                        <span className="text-[11px] text-white/50">{person.name}</span>
                      </div>
                      <Link to="/projects" className="inline-flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/35 transition-colors hover:text-orange">
                        Read story <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- FAQ ---------------------------------- */

function FAQ() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHead
              index="10"
              eyebrow="Questions, answered"
              title={[{ text: 'Before you' }, { text: 'jump in.', className: 'text-orange' }]}
              description="The short version. If something is still unclear, a real person replies in the community."
            />
            <Reveal delay={0.15} className="mt-8 rounded-2xl border border-white/[0.08] bg-ink-900 p-5">
              <div className="flex items-center gap-2.5">
                <Avatar name="Zainab Qureshi" size={34} online />
                <div>
                  <p className="text-[12.5px] font-semibold text-white/80">Talk to a student lead</p>
                  <p className="font-mono text-[8.5px] uppercase tracking-wider text-white/30">Typically replies in 2 hours</p>
                </div>
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-white/40">
                Not sure which community fits? Ask Zainab. She has helped 60+ students find their first collab.
              </p>
              <Button to="/community" variant="ghost" size="sm" className="mt-4 w-full" icon="arrow">
                Ask in the community
              </Button>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:pt-2">
            <Accordion items={faqs} defaultOpen={0} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------- CTA ---------------------------------- */

function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.07] py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="glow-orange absolute left-1/2 top-1/2 h-[560px] w-[900px] -translate-x-1/2 -translate-y-1/2 opacity-50 blur-3xl" />
        <div className="grid-lines absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,black,transparent)]" />
        <svg className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-[0.08]" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <circle cx="200" cy="200" r="190" stroke="white" strokeDasharray="1 10" />
          <circle cx="200" cy="200" r="150" stroke="#ff5a1f" strokeDasharray="40 20" />
          <circle cx="200" cy="200" r="90" stroke="white" />
        </svg>
      </div>

      <div className="container-x relative z-10 text-center">
        <Reveal y={14} className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-3 py-1.5 backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange" />
          <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/50">Season 02 · applications open</span>
        </Reveal>

        <AnimatedHeading
          as="h2"
          parts={[{ text: 'Build something' }, { text: 'worth showing.', className: 'text-orange' }]}
          className="display mx-auto max-w-[15ch] text-[clamp(3rem,8vw,7.2rem)] text-bone"
        />

        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-lg text-[15px] leading-relaxed text-white/50">
            Join 12,400+ students turning campus problems into real products. Bring the idea — the network brings the rest.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button to="/signup" size="lg" icon="up">Join Student Hub free</Button>
          <Button to="/ai-lab" variant="ghost" size="lg" icon="arrow">Try the AI Lab first</Button>
        </Reveal>

        <Reveal delay={0.4} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[9px] uppercase tracking-[0.14em] text-white/25">
          <span className="flex items-center gap-1.5"><CircleCheck className="h-3 w-3 text-teal" /> Free for students</span>
          <span className="flex items-center gap-1.5"><CircleCheck className="h-3 w-3 text-teal" /> 38 countries</span>
          <span className="flex items-center gap-1.5"><CircleCheck className="h-3 w-3 text-teal" /> No credit card</span>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------- PAGE ---------------------------------- */

export default function Home() {
  return (
    <>
      <Hero />
      <CampusMarquee />
      <TrendingIdeas />
      <AILabIntro />
      <FeaturedProjects />
      <CommunityShowcase />
      <FypSection />
      <HowItWorks />
      <LeaderboardPreview />
      <Testimonials />
      <SuccessStories />
      <FAQ />
      <FinalCTA />
    </>
  );
}
