import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, GitBranch, Briefcase, Camera, Play } from 'lucide-react';
import Logo from '../ui/Logo';
import { footerLinks } from '../../lib/data';
import { useApp } from '../../context/AppContext';
import { Reveal } from '../ui/Motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const { toast } = useApp();

  const subscribe = (event) => {
    event.preventDefault();
    if (!email.includes('@')) {
      toast('Enter a valid email to subscribe', 'info');
      return;
    }
    toast('You are on the list — welcome to the network');
    setEmail('');
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-ink-950">
      <div className="pointer-events-none absolute inset-0">
        <div className="grid-lines absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <div className="glow-orange absolute -bottom-48 left-1/2 h-[420px] w-[900px] -translate-x-1/2 opacity-40 blur-3xl" />
      </div>

      <div className="container-x relative z-10 pt-16 sm:pt-20">
        <Reveal>
          <div className="grid gap-12 border-b border-white/[0.08] pb-16 lg:grid-cols-[1.15fr_1.35fr]">
            <div className="max-w-md">
              <Logo />
              <p className="mt-5 text-[14px] leading-relaxed text-white/45">
                The innovation layer for student campuses. Generate ideas, find your people, ship real
                projects, and leave university with proof of what you can do.
              </p>

              <form onSubmit={subscribe} className="mt-8">
                <label htmlFor="footer-email" className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35">
                  The weekly dispatch
                </label>
                <div className="mt-3 flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] p-1 pl-4 focus-within:border-orange/50">
                  <input
                    id="footer-email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    type="email"
                    placeholder="you@campus.edu"
                    className="min-w-0 flex-1 bg-transparent text-[13px] text-bone placeholder:text-white/25"
                  />
                  <button
                    type="submit"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange text-ink-950 transition-transform hover:scale-105"
                    aria-label="Subscribe"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
                <p className="mt-2.5 text-[10.5px] text-white/25">
                  One email, every Tuesday. No noise, no growth hacks.
                </p>
              </form>

              <div className="mt-8 flex items-center gap-2">
                {[
                  { icon: GitBranch, label: 'GitHub' },
                  { icon: Briefcase, label: 'LinkedIn' },
                  { icon: Camera, label: 'Instagram' },
                  { icon: Play, label: 'YouTube' },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="https://example.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/45 transition-all hover:-translate-y-0.5 hover:border-orange/40 hover:text-orange"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footerLinks.map((column) => (
                <div key={column.title}>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/30">{column.title}</p>
                  <ul className="mt-4 space-y-2.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          to={link.to}
                          className="link-underline text-[13px] text-white/55 transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <div className="col-span-2 mt-2 sm:col-span-3">
                <div className="flex flex-col justify-between gap-4 rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                    </span>
                    <p className="text-[12px] text-white/55">
                      <span className="text-white/85">1,284 students</span> building right now
                    </p>
                  </div>
                  <Link
                    to="/login"
                    className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-orange hover:text-orange-300"
                  >
                    Enter the control room <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="relative flex items-center justify-center overflow-hidden py-10 sm:py-14">
          <h2 className="select-none whitespace-nowrap font-extrabold leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.13)] text-[clamp(4.5rem,17vw,15rem)]">
            STUDENT HUB
          </h2>
          <span className="absolute right-2 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[9px] uppercase tracking-[0.3em] text-white/20 lg:block">
            Built for the curious
          </span>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/25">
            © 2026 Student Hub Labs · Student innovation, amplified
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {['Privacy', 'Terms', 'Community guidelines', 'Accessibility'].map((item) => (
              <Link
                key={item}
                to="/community"
                className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30 transition-colors hover:text-white/70"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
