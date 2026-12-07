import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  ChevronDown,
  Command,
  FolderKanban,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Menu,
  MessagesSquare,
  Plus,
  Search,
  Settings,
  Sparkles,
  UserRound,
  X,
  Zap,
} from 'lucide-react';
import Logo from '../ui/Logo';
import Avatar from '../ui/Avatar';
import SearchPalette from './SearchPalette';
import { useApp } from '../../context/AppContext';
import { studentNav } from '../../lib/data';
import { cn } from '../../lib/utils';

const iconMap = { LayoutDashboard, UserRound, FolderKanban, GraduationCap, MessagesSquare, Settings };

function SidebarContent({ onNavigate }) {
  const { user } = useApp();
  const name = user?.name || 'Aarav Mehta';
  return (
    <>
      <div className="flex h-[72px] items-center justify-between border-b border-white/[0.07] px-5">
        <Logo />
        <span className="rounded-md border border-white/10 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">
          student
        </span>
      </div>

      <div className="px-3 py-4">
        <button
          type="button"
          className="flex w-full items-center gap-2.5 rounded-xl border border-white/[0.08] bg-white/[0.03] px-3 py-2.5 text-left transition-colors hover:border-white/20"
        >
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-orange/15 text-orange">
            <Zap className="h-3.5 w-3.5" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[12px] font-semibold text-white/85">NUST · Builders</span>
            <span className="block font-mono text-[9px] uppercase tracking-wider text-white/30">Personal workspace</span>
          </span>
          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-white/30" />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 pb-4">
        <p className="px-3 pb-2 pt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">Workspace</p>
        {studentNav.map((item) => {
          const Icon = iconMap[item.icon] || LayoutDashboard;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-all',
                  isActive
                    ? 'bg-white/[0.07] text-white'
                    : 'text-white/45 hover:bg-white/[0.03] hover:text-white/85',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="dash-active"
                      className="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-full bg-orange"
                    />
                  )}
                  <Icon className={cn('h-4 w-4', isActive ? 'text-orange' : 'text-white/35 group-hover:text-white/60')} />
                  {item.label}
                  {item.label === 'Community' && (
                    <span className="ml-auto rounded-full bg-teal/15 px-1.5 py-0.5 font-mono text-[8px] text-teal">3</span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}

        <div className="pt-4">
          <p className="px-3 pb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">Shortcuts</p>
          {[
            { label: 'AI Idea Lab', to: '/ai-lab', icon: Sparkles },
            { label: 'Public profile', to: '/dashboard/profile', icon: ArrowUpRight },
            { label: 'Admin portal', to: '/admin', icon: Command },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={onNavigate}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-[12.5px] text-white/35 transition-colors hover:bg-white/[0.03] hover:text-white/75"
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/[0.07] p-3">
        <div className="relative overflow-hidden rounded-xl border border-orange/20 bg-gradient-to-br from-orange/[0.12] to-transparent p-3.5">
          <div className="pointer-events-none absolute -right-6 -top-6 h-16 w-16 rounded-full bg-orange/25 blur-2xl" />
          <div className="flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-orange/80">Next milestone</p>
            <span className="font-mono text-[9px] text-white/40">84%</span>
          </div>
          <p className="mt-2 text-[12.5px] font-semibold text-white/85">Campus Legend</p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[84%] rounded-full bg-orange" />
          </div>
          <p className="mt-2 text-[10.5px] text-white/35">1,580 pts to level up</p>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-xl px-2 py-2">
          <Avatar name={name} size={32} online />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-white/85">{name}</p>
            <p className="truncate font-mono text-[9px] text-white/30">{user?.email || 'aarav@nust.edu.pk'}</p>
          </div>
          <Link to="/" className="text-white/30 transition-colors hover:text-white" aria-label="Back to site">
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </>
  );
}

export default function DashboardLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const { user, logout, notifications, markAllRead, toast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();
  const notifRef = useRef(null);
  const userRef = useRef(null);

  const active = useMemo(() => {
    const exact = studentNav.find((item) => item.to === location.pathname);
    return exact?.label || 'Overview';
  }, [location.pathname]);

  const unread = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    setDrawerOpen(false);
    setNotifOpen(false);
    setUserOpen(false);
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
    const onClick = (event) => {
      if (notifRef.current && !notifRef.current.contains(event.target)) setNotifOpen(false);
      if (userRef.current && !userRef.current.contains(event.target)) setUserOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  return (
    <div className="min-h-screen bg-ink-950">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-white/[0.07] bg-ink-900/80 backdrop-blur-xl lg:flex">
        <SidebarContent />
      </aside>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="fixed inset-y-0 left-0 z-[61] flex w-[286px] flex-col border-r border-white/10 bg-ink-900 lg:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="absolute right-3 top-3 z-10 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/50"
                aria-label="Close navigation"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <SidebarContent onNavigate={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-[264px]">
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-ink-950/85 backdrop-blur-xl">
          <div className="flex h-[64px] items-center gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/60 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/30 sm:flex">
              <Link to="/dashboard" className="hover:text-white/60">Student</Link>
              <span className="text-white/15">/</span>
              <span className="text-white/65">{active}</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 text-white/35 transition-colors hover:border-white/25 hover:text-white/70"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden text-[11.5px] sm:block">Search anything</span>
                <span className="hidden rounded border border-white/10 px-1 font-mono text-[9px] sm:block">⌘K</span>
              </button>

              <Link
                to="/dashboard/projects"
                className="hidden h-9 items-center gap-1.5 rounded-full bg-orange px-3.5 text-[11.5px] font-semibold text-ink-950 transition-colors hover:bg-orange-400 sm:flex"
              >
                <Plus className="h-3.5 w-3.5" /> New project
              </Link>

              <div className="relative" ref={notifRef}>
                <button
                  type="button"
                  onClick={() => {
                    setNotifOpen((v) => !v);
                    setUserOpen(false);
                  }}
                  className="relative grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/55 transition-colors hover:text-white"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                  {unread > 0 && (
                    <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-orange ring-2 ring-ink-950" />
                  )}
                </button>
                <AnimatePresence>
                  {notifOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.99 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-full mt-2 w-[min(92vw,360px)] overflow-hidden rounded-2xl border border-white/10 bg-ink-900/98 shadow-lift backdrop-blur-2xl"
                    >
                      <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3">
                        <p className="text-[12.5px] font-semibold">Notifications</p>
                        <button
                          type="button"
                          onClick={markAllRead}
                          className="font-mono text-[9px] uppercase tracking-wider text-orange hover:text-orange-300"
                        >
                          Mark all read
                        </button>
                      </div>
                      <div className="max-h-[320px] overflow-y-auto" data-lenis-prevent>
                        {notifications.map((n) => (
                          <div
                            key={n.id}
                            className={cn(
                              'flex gap-3 border-b border-white/[0.05] px-4 py-3 transition-colors hover:bg-white/[0.03]',
                              n.unread && 'bg-orange/[0.025]',
                            )}
                          >
                            <span className={cn('mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full', n.unread ? 'bg-orange' : 'bg-white/20')} />
                            <div className="min-w-0">
                              <p className="text-[12px] font-medium text-white/80">{n.title}</p>
                              <p className="mt-0.5 text-[11px] leading-relaxed text-white/35">{n.body}</p>
                              <p className="mt-1 font-mono text-[9px] uppercase tracking-wider text-white/20">{n.time} ago</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Link to="/dashboard" className="block px-4 py-2.5 text-center font-mono text-[9px] uppercase tracking-wider text-white/40 hover:text-white">
                        View all activity
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="relative" ref={userRef}>
                <button
                  type="button"
                  onClick={() => {
                    setUserOpen((v) => !v);
                    setNotifOpen(false);
                  }}
                  className="flex items-center gap-2 rounded-full border border-white/10 py-1 pl-1 pr-2 transition-colors hover:border-white/25"
                  aria-label="Account menu"
                >
                  <Avatar name={user?.name || 'Aarav Mehta'} size={26} />
                  <ChevronDown className="h-3 w-3 text-white/35" />
                </button>
                <AnimatePresence>
                  {userOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.99 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 top-full mt-2 w-56 overflow-hidden rounded-xl border border-white/10 bg-ink-900/98 p-1.5 shadow-lift backdrop-blur-2xl"
                    >
                      <div className="px-3 py-2">
                        <p className="truncate text-[12px] font-semibold text-white/85">{user?.name || 'Aarav Mehta'}</p>
                        <p className="truncate font-mono text-[9px] text-white/30">{user?.email || 'aarav@nust.edu.pk'}</p>
                      </div>
                      <div className="my-1 h-px bg-white/[0.07]" />
                      {studentNav.slice(0, 2).map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          className="block rounded-lg px-3 py-2 text-[12px] text-white/60 hover:bg-white/[0.05] hover:text-white"
                        >
                          {item.label}
                        </Link>
                      ))}
                      <Link to="/" className="block rounded-lg px-3 py-2 text-[12px] text-white/60 hover:bg-white/[0.05] hover:text-white">
                        Back to website
                      </Link>
                      <div className="my-1 h-px bg-white/[0.07]" />
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          setUserOpen(false);
                          toast('Signed out of the demo session', 'info');
                          navigate('/');
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-[12px] text-orange/80 hover:bg-orange/10 hover:text-orange"
                      >
                        <LogOut className="h-3.5 w-3.5" /> Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="dashboard-grid min-h-[calc(100vh-64px)] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1320px]">
            <Outlet />
          </div>
        </main>
      </div>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
