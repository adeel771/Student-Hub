import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, Sparkles, Users } from 'lucide-react';
import Logo from '../ui/Logo';
import Avatar, { AvatarStack } from '../ui/Avatar';
import { people, testimonials } from '../../lib/data';

const checklist = {
  login: [
    'Your saved projects and drafts',
    'FYP workspace and supervisor notes',
    'Points, streaks, and season rank',
  ],
  signup: [
    'A public profile recruiters can trust',
    'AI idea sessions and project feedback',
    'FYP collaborators from 180 campuses',
  ],
};

export default function AuthShell({ mode = 'login', children }) {
  const isSignup = mode === 'signup';
  const quote = testimonials[isSignup ? 1 : 0];

  return (
    <div className="min-h-screen bg-ink-950 lg:grid lg:grid-cols-[1.05fr_0.95fr]">
      <aside className="relative hidden overflow-hidden border-r border-white/[0.07] lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="pointer-events-none absolute inset-0">
          <div className="grid-lines absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
          <div className="glow-orange absolute -left-24 top-24 h-[460px] w-[600px] opacity-50 blur-3xl" />
          <div className="glow-teal absolute -bottom-32 right-0 h-[420px] w-[480px] opacity-30 blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/50 to-transparent" />
        </div>

        <div className="relative z-10 flex items-center justify-between px-10 pt-8">
          <Logo />
          <Link to="/" className="group flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30 transition-colors hover:text-white">
            <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" /> Back to site
          </Link>
        </div>

        <div className="relative z-10 flex flex-1 flex-col justify-center px-10 py-10 xl:px-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-orange/25 bg-orange/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-orange">
              <Sparkles className="h-3 w-3" />
              {isSignup ? 'Season 02 · open to students' : 'The student innovation network'}
            </span>

            <h1 className="display mt-6 max-w-xl text-[clamp(2.8rem,4.6vw,4.6rem)] text-bone">
              {isSignup ? (
                <>
                  Your work deserves
                  <br />
                  a <span className="text-orange">public trail.</span>
                </>
              ) : (
                <>
                  The network kept
                  <br />
                  <span className="text-orange">building.</span>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-md text-[14px] leading-relaxed text-white/45">
              {isSignup
                ? 'Join 12,400 students turning campus problems into projects, research, and companies. Start with one honest idea.'
                : 'Sign back in to pick up your projects, communities, and the ideas you saved for later. Your momentum is waiting.'}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-md rounded-2xl border border-white/[0.09] bg-ink-900/60 p-5 backdrop-blur"
          >
            <div className="flex items-center justify-between">
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">
                {isSignup ? 'What you unlock' : 'Your workspace'}
              </p>
              <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-teal">
                <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> live
              </span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {checklist[mode].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[11.5px] leading-relaxed text-white/50">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal/70" />
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-white/[0.07] pt-4">
              <div className="flex items-center gap-2">
                <AvatarStack names={people.slice(0, 4).map((person) => person.name)} size={24} />
                <span className="text-[10px] text-white/35">1,284 online now</span>
              </div>
              <span className="flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-wider text-white/25">
                <Users className="h-3 w-3" /> 180 campuses
              </span>
            </div>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.24 }}
            className="mt-8 max-w-md border-l border-orange/30 pl-4"
          >
            <p className="text-[12.5px] leading-relaxed text-white/40">“{quote.quote}”</p>
            <footer className="mt-3 flex items-center gap-2.5">
              <Avatar name={quote.name} size={26} />
              <div>
                <p className="text-[10.5px] font-semibold text-white/60">{quote.name}</p>
                <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">{quote.role}</p>
              </div>
            </footer>
          </motion.blockquote>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/[0.07] px-10 py-5">
          <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/20">Student Hub Labs · Est. 2024</span>
          <span className="flex items-center gap-1 font-mono text-[8.5px] uppercase tracking-wider text-white/25">
            Built for the curious <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>
      </aside>

      <main className="relative flex min-h-screen flex-col">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,90,31,0.06),transparent_55%)]" />

        <div className="relative z-10 flex items-center justify-between px-5 pt-6 lg:hidden">
          <Logo />
          <Link to="/" className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/50" aria-label="Back to site">
            <ArrowLeft className="h-4 w-4" />
          </Link>
        </div>

        <div className="relative z-10 flex flex-1 items-center justify-center px-5 py-10 sm:px-8 lg:px-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[440px]"
          >
            {children}
            <p className="mt-6 text-center font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.14em] text-white/20">
              Frontend demo · no credentials are stored or transmitted
            </p>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
