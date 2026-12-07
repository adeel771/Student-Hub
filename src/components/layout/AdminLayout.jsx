import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Bell,
  ChartNoAxesCombined,
  ChevronDown,
  Command,
  FolderKanban,
  LayoutDashboard,
  Lock,
  LogOut,
  Menu,
  Search,
  ShieldAlert,
  Terminal,
  Users,
  X,
} from 'lucide-react';
import Avatar from '../ui/Avatar';
import SearchPalette from './SearchPalette';
import { LogoMark } from '../ui/Logo';
import { useApp } from '../../context/AppContext';
import { adminNav, moderationQueue } from '../../lib/data';
import { cn } from '../../lib/utils';

const iconMap = { LayoutDashboard, Users, ShieldAlert, FolderKanban, ChartNoAxesCombined };

function AdminSidebar({ onNavigate }) {
  return (
    <>
      <div className="flex h-[72px] items-center gap-3 border-b border-white/[0.07] px-4">
        <LogoMark className="h-8 w-8" />
        <div>
          <p className="text-[13px] font-extrabold tracking-tight text-bone">student hub</p>
          <p className="font-mono text-[8px] uppercase tracking-[0.24em] text-orange/80">Control room</p>
        </div>
        <span className="ml-auto rounded border border-orange/30 bg-orange/10 px-1.5 py-0.5 font-mono text-[7px] uppercase tracking-wider text-orange">
          private
        </span>
      </div>

      <div className="mx-3 mt-4 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
        <div className="flex items-center gap-2">
          <Lock className="h-3 w-3 text-teal" />
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/40">Restricted access</p>
        </div>
        <p className="mt-1.5 text-[10.5px] leading-relaxed text-white/30">
          Super admin session · all actions are logged.
        </p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        <p className="px-2.5 pb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">Administration</p>
        {adminNav.map((item) => {
          const Icon = iconMap[item.icon] || LayoutDashboard;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/admin'}
              onClick={onNavigate}
              className={({ isActive }) =>
                cn(
                  'group relative flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-[12.5px] font-medium transition-all',
                  isActive
                    ? 'bg-orange/[0.09] text-white'
                    : 'text-white/45 hover:bg-white/[0.035] hover:text-white/85',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="admin-active"
                      className="absolute left-0 top-1/2 h-5 w-[2px] -translate-y-1/2 rounded-full bg-orange"
                    />
                  )}
                  <Icon className={cn('h-4 w-4', isActive ? 'text-orange' : 'text-white/30')} />
                  {item.label}
                  {item.label === 'Content' && (
                    <span className="ml-auto rounded-full bg-orange/15 px-1.5 py-0.5 font-mono text-[8px] text-orange">5</span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}

        <div className="pt-5">
          <p className="px-2.5 pb-2 font-mono text-[9px] uppercase tracking-[0.2em] text-white/25">Quick actions</p>
          {[
            { label: 'Review queue', to: '/admin/content', icon: ShieldAlert },
            { label: 'Approve projects', to: '/admin/projects', icon: FolderKanban },
            { label: 'Student site', to: '/', icon: ArrowLeft },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={onNavigate}
              className="flex items-center gap-3 rounded-lg px-2.5 py-2 text-[12px] text-white/35 transition-colors hover:bg-white/[0.03] hover:text-white/75"
            >
              <item.icon className="h-3.5 w-3.5" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      <div className="border-t border-white/[0.07] p-3">
        <div className="rounded-lg border border-teal/15 bg-teal/[0.04] p-3">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-teal">
              <span className="h-1 w-1 animate-pulse rounded-full bg-teal" /> All systems
            </span>
            <span className="font-mono text-[9px] text-white/30">99.98%</span>
          </div>
          <div className="mt-2 flex items-end gap-0.5">
            {[42, 60, 38, 72, 55, 80, 64, 88, 74, 92, 84, 96].map((h, i) => (
              <span key={i} className="flex-1 rounded-sm bg-teal/40" style={{ height: `${h * 0.22}px` }} />
            ))}
          </div>
          <p className="mt-2 font-mono text-[8px] uppercase tracking-wider text-white/25">
            {moderationQueue.length} items need review
          </p>
        </div>

        <div className="mt-3 flex items-center gap-2.5 px-1.5 py-2">
          <Avatar name="Sana Malik" size={30} online />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11.5px] font-semibold text-white/80">Sana Malik</p>
            <p className="font-mono text-[8px] uppercase tracking-wider text-orange/70">Super admin</p>
          </div>
          <Terminal className="h-3.5 w-3.5 text-white/25" />
        </div>
      </div>
    </>
  );
}

export default function AdminLayout() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { logout, toast } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const active = useMemo(() => {
    const exact = adminNav.find((item) => item.to === location.pathname);
    return exact?.label || 'Overview';
  }, [location.pathname]);

  useEffect(() => setDrawerOpen(false), [location.pathname]);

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

  return (
    <div className="min-h-screen bg-[#070709]">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[248px] flex-col border-r border-white/[0.07] bg-[#0a0a0d] lg:flex">
        <AdminSidebar />
      </aside>

      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="fixed inset-y-0 left-0 z-[61] flex w-[280px] flex-col border-r border-white/10 bg-[#0a0a0d] lg:hidden"
            >
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="absolute right-3 top-3 z-10 grid h-7 w-7 place-items-center rounded-full border border-white/10 text-white/50"
                aria-label="Close navigation"
              >
                <X className="h-3.5 w-3.5" />
              </button>
              <AdminSidebar onNavigate={() => setDrawerOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-30 border-b border-white/[0.07] bg-[#070709]/90 backdrop-blur-xl">
          <div className="flex h-[60px] items-center gap-3 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-white/60 lg:hidden"
              aria-label="Open navigation"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="hidden items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-white/25 sm:flex">
              <Lock className="h-3 w-3 text-orange/60" />
              <span>Private</span>
              <span className="text-white/15">/</span>
              <span className="text-white/55">{active}</span>
            </div>

            <div className="ml-auto flex items-center gap-2">
              <span className="hidden items-center rounded-full border border-orange/25 bg-orange/[0.07] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-orange sm:flex">
                Super admin
              </span>
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="flex h-8 items-center gap-2 rounded-full border border-white/10 px-3 text-white/35 transition-colors hover:border-white/25 hover:text-white/70"
              >
                <Search className="h-3.5 w-3.5" />
                <span className="hidden font-mono text-[9px] uppercase tracking-wider sm:block">Search</span>
              </button>
              <button
                type="button"
                className="relative grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/50 hover:text-white"
                aria-label="Admin notifications"
                onClick={() => toast('5 items are waiting in the moderation queue', 'info')}
              >
                <Bell className="h-3.5 w-3.5" />
                <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-orange ring-2 ring-[#070709]" />
              </button>
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 py-1 pl-1 pr-2"
                  aria-label="Admin account menu"
                >
                  <Avatar name="Sana Malik" size={24} />
                  <ChevronDown className="h-3 w-3 text-white/30" />
                </button>
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-white/10 bg-ink-900 p-1.5 shadow-lift"
                    >
                      <p className="px-2.5 py-2 font-mono text-[9px] uppercase tracking-wider text-orange/70">Super admin</p>
                      <Link to="/" className="block rounded-lg px-2.5 py-2 text-[12px] text-white/60 hover:bg-white/5 hover:text-white">
                        View student site
                      </Link>
                      <Link to="/dashboard" className="block rounded-lg px-2.5 py-2 text-[12px] text-white/60 hover:bg-white/5 hover:text-white">
                        Student dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          logout();
                          toast('Admin session ended', 'info');
                          navigate('/login');
                        }}
                        className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[12px] text-orange/80 hover:bg-orange/10"
                      >
                        <LogOut className="h-3.5 w-3.5" /> End session
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </header>

        <main className="dashboard-grid min-h-[calc(100vh-60px)] px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
          <div className="mx-auto w-full max-w-[1360px]">
            <Outlet />
          </div>
        </main>
      </div>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
