import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Compass, Lightbulb, LifeBuoy, Sparkles } from 'lucide-react';
import Logo from '../components/ui/Logo';
import Button from '../components/ui/Button';

const suggestions = [
  { label: 'Explore the network', desc: 'Projects, people and campuses', to: '/explore', icon: Compass },
  { label: 'Browse 1,200+ ideas', desc: 'Find something worth building', to: '/ideas', icon: Lightbulb },
  { label: 'Open the AI Lab', desc: 'Stress-test your next concept', to: '/ai-lab', icon: Sparkles },
];

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-ink-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_50%_40%,black,transparent_72%)]" />
        <div className="glow-orange absolute left-1/2 top-0 h-[560px] w-[760px] -translate-x-1/2 opacity-40 blur-3xl" />
        <div className="glow-teal absolute -bottom-40 right-0 h-[420px] w-[520px] opacity-25 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange/50 to-transparent" />
      </div>

      <header className="relative z-10 flex items-center justify-between px-5 py-6 sm:px-8">
        <Logo />
        <Link
          to="/"
          className="group flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/30 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3 w-3 transition-transform group-hover:-translate-x-0.5" /> Back to site
        </Link>
      </header>

      <main className="relative z-10 flex flex-1 items-center px-5 py-12 sm:px-8">
        <div className="mx-auto w-full max-w-[1080px]">
          <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-orange/25 bg-orange/[0.06] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-orange">
                <Sparkles className="h-3 w-3" />
                Error 404 · route not found
              </span>

              <h1 className="display mt-6 text-[clamp(6rem,16vw,12rem)] leading-[0.82] text-bone">
                4<span className="text-orange">0</span>4
              </h1>

              <p className="mt-6 max-w-md text-[16px] font-medium leading-snug text-white/70">
                This page graduated, changed its major, or never existed.
              </p>
              <p className="mt-3 max-w-md text-[13px] leading-relaxed text-white/40">
                The link may be outdated or mistyped. Everything else in the network is exactly where you left it.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button to="/" icon="arrow">
                  Back to home
                </Button>
                <Button to="/explore" variant="ghost" icon="up">
                  Explore instead
                </Button>
              </div>

              <div className="mt-8 flex items-center gap-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/25">
                <LifeBuoy className="h-3 w-3" />
                Still stuck? Ask in the community help channel
                <ArrowRight className="h-3 w-3 text-white/15" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-white/[0.09] bg-ink-900/60 p-3 backdrop-blur"
            >
              <div className="flex items-center justify-between px-2 pb-3 pt-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-white/30">Try one of these</p>
                <span className="flex items-center gap-1 font-mono text-[8px] uppercase tracking-wider text-teal">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> live
                </span>
              </div>
              <div className="space-y-1.5">
                {suggestions.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="group flex items-center gap-3 rounded-xl border border-transparent px-3 py-3 transition-colors hover:border-white/10 hover:bg-white/[0.03]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white/[0.05] text-orange/80 transition-colors group-hover:bg-orange/15 group-hover:text-orange">
                      <item.icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[12.5px] font-semibold text-white/80">{item.label}</span>
                      <span className="block truncate font-mono text-[8.5px] uppercase tracking-wider text-white/25">{item.desc}</span>
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0 text-white/20 transition-transform group-hover:translate-x-0.5 group-hover:text-orange/60" />
                  </Link>
                ))}
              </div>

              <div className="mt-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-3">
                <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">
                  Already have an account?
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Button to="/login" size="sm" className="flex-1 justify-center">
                    Sign in
                  </Button>
                  <Button to="/signup" variant="ghost" size="sm" className="flex-1 justify-center">
                    Join free
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 flex items-center justify-between border-t border-white/[0.07] px-5 py-5 sm:px-8">
        <span className="font-mono text-[8.5px] uppercase tracking-[0.18em] text-white/20">Student Hub Labs · Est. 2024</span>
        <span className="font-mono text-[8.5px] uppercase tracking-wider text-white/25">Built for the curious</span>
      </footer>
    </div>
  );
}
