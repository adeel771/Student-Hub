import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  Menu,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import Logo from '../ui/Logo';
import Avatar from '../ui/Avatar';
import SearchPalette from './SearchPalette';
import { useApp } from '../../context/AppContext';
import { cn } from '../../lib/utils';

const links = [
  { label: 'Explore', to: '/explore' },
  { label: 'Ideas', to: '/ideas' },
  { label: 'AI Lab', to: '/ai-lab', accent: true },
  { label: 'Community', to: '/community' },
  { label: 'Projects', to: '/projects' },
];

const moreLinks = [
  { label: 'FYP Workspace', to: '/fyp', desc: 'Final year projects, docs & teammates' },
  { label: 'Leaderboard', to: '/leaderboard', desc: 'See who is shipping this week' },
  { label: 'Student Dashboard', to: '/dashboard', desc: 'Your projects, points and progress' },
  { label: 'Success Stories', to: '/#stories', desc: 'Student work that went live' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(true);
  const { user } = useApp();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMoreOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKey = (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    if (menuOpen) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <AnimatePresence initial={false}>
          {bannerOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 36, opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative overflow-hidden border-b border-orange-400/20 bg-[#120b07]"
            >
              <div className="container-x flex h-9 items-center justify-center gap-3 text-center">
                <span className="hidden items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.2em] text-orange sm:flex">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-orange" />
                  Season 02
                </span>
                <span className="h-3 w-px bg-white/15" />
                <p className="truncate text-[11.5px] text-white/65 sm:text-[12px]">
                  The Student Hub Student Innovation Sprint is open —{' '}
                  <span className="text-white/90">ship something real by January.</span>
                </p>
                <Link
                  to="/signup"
                  className="hidden shrink-0 items-center gap-1 text-[11px] font-semibold text-orange hover:text-orange-300 md:flex"
                >
                  Join the sprint <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
              <button
                type="button"
                onClick={() => setBannerOpen(false)}
                aria-label="Dismiss announcement"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-white/35 transition-colors hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="container-wide pt-3">
          <nav
            className={cn(
              'relative flex h-[62px] items-center gap-3 rounded-2xl border px-3 transition-all duration-500 sm:px-4',
              scrolled
                ? 'border-white/[0.12] bg-ink-950/80 shadow-[0_18px_60px_-20px_rgba(0,0,0,0.9)] backdrop-blur-2xl'
                : 'border-white/[0.07] bg-ink-950/45 backdrop-blur-xl',
            )}
          >
            <Logo className="mr-1 shrink-0" />

            <div className="mx-auto hidden items-center gap-0.5 lg:flex">
              {links.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    cn(
                      'relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-300 xl:px-4',
                      isActive ? 'text-bone' : 'text-white/55 hover:text-white',
                    )
                  }
                >
                  {({ isActive }) => (
                    <span className="relative flex items-center gap-1.5">
                      {isActive && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute -inset-x-3.5 -inset-y-2 rounded-full bg-white/[0.07]"
                          transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{link.label}</span>
                      {link.accent && (
                        <span className="relative z-10 h-1 w-1 rounded-full bg-orange shadow-[0_0_8px_rgba(255,90,31,0.9)]" />
                      )}
                    </span>
                  )}
                </NavLink>
              ))}

              <div
                className="relative"
                onMouseEnter={() => setMoreOpen(true)}
                onMouseLeave={() => setMoreOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setMoreOpen((v) => !v)}
                  className="flex items-center gap-1 rounded-full px-3.5 py-2 text-[13px] font-medium text-white/55 transition-colors hover:text-white xl:px-4"
                  aria-expanded={moreOpen}
                >
                  More <ChevronDown className={cn('h-3 w-3 transition-transform', moreOpen && 'rotate-180')} />
                </button>
                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.99 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 top-full w-[320px] pt-3"
                    >
                      <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 p-2 shadow-lift backdrop-blur-2xl">
                        {moreLinks.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            className="group flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-white/[0.05]"
                          >
                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-white/20 transition-colors group-hover:bg-orange" />
                            <span>
                              <span className="flex items-center gap-1 text-[13px] font-medium text-white/80 group-hover:text-white">
                                {item.label}
                                <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                              </span>
                              <span className="mt-0.5 block text-[11px] text-white/35">{item.desc}</span>
                            </span>
                          </Link>
                        ))}
                        <div className="mx-2 my-1.5 h-px bg-white/[0.07]" />
                        <Link
                          to="/admin"
                          className="flex items-center gap-2 rounded-xl px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white/35 transition-colors hover:bg-white/[0.05] hover:text-white/70"
                        >
                          <Sparkles className="h-3 w-3" /> Admin control room
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="ml-auto flex items-center gap-1.5 lg:ml-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden h-9 items-center gap-2 rounded-full border border-white/10 px-3 text-white/45 transition-colors hover:border-white/25 hover:text-white sm:flex"
                aria-label="Search"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="font-mono text-[10px] tracking-wide">⌘K</span>
              </button>

              {user ? (
                <Link
                  to="/dashboard"
                  className="ml-1 flex items-center gap-2 rounded-full border border-white/10 py-1 pl-1 pr-3 transition-colors hover:border-white/25"
                >
                  <Avatar name={user.name} size={28} />
                  <span className="hidden text-[12px] font-medium text-white/75 xl:block">Dashboard</span>
                  <LayoutDashboard className="hidden h-3.5 w-3.5 text-white/40 xl:block" />
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="hidden rounded-full px-3.5 py-2 text-[13px] font-medium text-white/60 transition-colors hover:text-white sm:block"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className="group ml-0.5 inline-flex items-center gap-1.5 rounded-full bg-orange px-4 py-2.5 text-[12.5px] font-semibold text-ink-950 shadow-[0_10px_30px_-10px_rgba(255,90,31,0.8)] transition-all hover:bg-orange-400 sm:px-5"
                  >
                    Join Student Hub
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </>
              )}

              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-white/12 text-white/70 transition-colors hover:text-white lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="h-4 w-4" />
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[70] flex flex-col bg-ink-950 lg:hidden"
          >
            <div className="pointer-events-none absolute inset-0">
              <div className="glow-orange absolute -top-32 left-1/2 h-[400px] w-[500px] -translate-x-1/2 opacity-60 blur-2xl" />
              <div className="grid-lines absolute inset-0 opacity-40" />
            </div>
            <div className="container-x relative flex h-[76px] shrink-0 items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="container-x relative flex flex-1 flex-col justify-between overflow-y-auto pb-8">
              <nav className="mt-4 flex flex-col">
                {[...links, ...moreLinks.slice(0, 3)].map((link, index) => (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + index * 0.045, duration: 0.4 }}
                  >
                    <Link
                      to={link.to}
                      className="group flex items-center justify-between border-b border-white/[0.08] py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[10px] text-white/25">0{index + 1}</span>
                        <span className="text-[27px] font-semibold tracking-tight text-bone transition-colors group-hover:text-orange sm:text-3xl">
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange" />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-8 flex flex-col gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    className="rounded-xl border border-white/15 py-3.5 text-center text-[13px] font-semibold text-white/80"
                  >
                    Log in
                  </Link>
                  <Link
                    to="/signup"
                    className="rounded-xl bg-orange py-3.5 text-center text-[13px] font-semibold text-ink-950"
                  >
                    Join Student Hub
                  </Link>
                </div>
                <div className="flex items-center justify-between pt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/25">
                  <span>Student innovation network</span>
                  <span>Est. 2024</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
