import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import AuthShell from '../components/layout/AuthShell';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

export default function Login() {
  const [email, setEmail] = useState('aarav@nust.edu.pk');
  const [password, setPassword] = useState('studenthub-demo');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const { login, toast } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname;

  const enter = (role) => {
    login(role);
    toast(role === 'admin' ? 'Admin demo session started' : 'Welcome back, Aarav');
    navigate(role === 'admin' ? '/admin' : from || '/dashboard', { replace: true });
  };

  const submit = (event) => {
    event.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      toast('Use a valid email and a password of at least 4 characters', 'info');
      return;
    }
    login('student', { email });
    toast('Signed in to the student demo');
    navigate(from || '/dashboard', { replace: true });
  };

  return (
    <AuthShell mode="login">
      <div className="mb-7">
        <p className="eyebrow text-orange">Welcome back</p>
        <h2 className="display mt-3 text-[clamp(2.2rem,4vw,3rem)] text-bone">Sign in.</h2>
        <p className="mt-3 text-[13px] leading-relaxed text-white/40">
          Pick up where you left off. Your projects, drafts, and saved ideas are exactly where you left them.
        </p>
      </div>

      {from && (
        <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-orange/20 bg-orange/[0.05] px-3.5 py-3">
          <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange" />
          <p className="text-[11px] leading-relaxed text-white/45">Log in to continue to that page.</p>
        </div>
      )}

      <form onSubmit={submit} className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus email</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors focus-within:border-orange/50 focus-within:bg-white/[0.05]">
            <Mail className="h-4 w-4 shrink-0 text-white/25" />
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@campus.edu"
              className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              autoComplete="email"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Password</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors focus-within:border-orange/50 focus-within:bg-white/[0.05]">
            <Lock className="h-4 w-4 shrink-0 text-white/25" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
              className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              className="shrink-0 text-white/25 transition-colors hover:text-white/70"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </label>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setRemember((value) => !value)}
            className="group flex items-center gap-2 text-[11.5px] text-white/40"
          >
            <span
              className={cn(
                'grid h-4 w-4 place-items-center rounded border transition-colors',
                remember ? 'border-orange bg-orange text-ink-950' : 'border-white/20 bg-white/[0.03]',
              )}
            >
              {remember && (
                <svg viewBox="0 0 12 12" className="h-2.5 w-2.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M2.5 6.2 5 8.5l4.5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            Keep me signed in
          </button>
          <button
            type="button"
            onClick={() => toast('Password reset is not connected in this demo', 'info')}
            className="text-[11.5px] font-medium text-orange/80 transition-colors hover:text-orange"
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" icon="arrow" className="mt-1 w-full">
          Sign in to Student Hub
        </Button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/[0.08]" />
        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/20">or explore the demo</span>
        <span className="h-px flex-1 bg-white/[0.08]" />
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => enter('student')}
          className="group flex items-center gap-3 rounded-xl border border-orange/25 bg-orange/[0.06] px-3.5 py-3 text-left transition-colors hover:border-orange/50 hover:bg-orange/[0.1]"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange/15 text-orange">
            <GraduationCap className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11.5px] font-semibold text-white/80">Student demo</span>
            <span className="block font-mono text-[8px] uppercase tracking-wider text-white/30">aarav · NUST</span>
          </span>
          <ArrowRight className="ml-auto h-3.5 w-3.5 shrink-0 text-orange/60 transition-transform group-hover:translate-x-0.5" />
        </button>

        <button
          type="button"
          onClick={() => enter('admin')}
          className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 text-left transition-colors hover:border-white/25 hover:bg-white/[0.05]"
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-teal">
            <ShieldCheck className="h-4 w-4" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11.5px] font-semibold text-white/80">Admin demo</span>
            <span className="block font-mono text-[8px] uppercase tracking-wider text-white/30">control room</span>
          </span>
          <ArrowRight className="ml-auto h-3.5 w-3.5 shrink-0 text-white/25 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>

      <p className="mt-6 text-center text-[12px] text-white/35">
        New to Student Hub?{' '}
        <Link to="/signup" className="font-semibold text-orange transition-colors hover:text-orange-300">
          Create a student account
        </Link>
      </p>

      <div className="mt-5 flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-center">
        <Sparkles className="h-3 w-3 shrink-0 text-teal/60" />
        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">
          Demo authentication only · any email works
        </p>
      </div>

      <Link
        to="/admin"
        className="mt-4 flex items-center justify-center gap-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-white/20 transition-colors hover:text-white/50"
      >
        Campus admin? <span className="text-orange/60">Open the control room</span> <ArrowUpRight className="h-3 w-3" />
      </Link>
    </AuthShell>
  );
}
