import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Check,
  Eye,
  EyeOff,
  GraduationCap,
  Lock,
  Mail,
  School,
  Sparkles,
  UserRound,
} from 'lucide-react';
import AuthShell from '../components/layout/AuthShell';
import Button from '../components/ui/Button';
import { useApp } from '../context/AppContext';
import { cn } from '../lib/utils';

const strengthLabels = ['Too short', 'Weak', 'Fair', 'Strong', 'Excellent'];

function passwordScore(value) {
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Z]/.test(value) && /[a-z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  return score;
}

export default function Signup() {
  const [form, setForm] = useState({ name: '', email: '', campus: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [terms, setTerms] = useState(false);
  const [error, setError] = useState('');
  const { login, toast } = useApp();
  const navigate = useNavigate();
  const score = passwordScore(form.password);

  const set = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
    setError('');
  };

  const submit = (event) => {
    event.preventDefault();
    if (form.name.trim().length < 2) return setError('Add your full name so teammates can find you.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) return setError('Use a valid campus email address.');
    if (form.campus.trim().length < 2) return setError('Tell us which campus you are joining from.');
    if (form.password.length < 8) return setError('Use at least 8 characters for your password.');
    if (!terms) return setError('Please accept the community guidelines to continue.');

    const handle = form.name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 18) || 'student';
    login('student', {
      name: form.name.trim(),
      email: form.email.trim(),
      campus: form.campus.trim(),
      handle,
      points: 0,
      streak: 0,
    });
    toast('Your student profile is ready — welcome to Student Hub');
    navigate('/dashboard', { replace: true });
  };

  return (
    <AuthShell mode="signup">
      <div className="mb-6">
        <p className="eyebrow text-orange">Join the network</p>
        <h2 className="display mt-3 text-[clamp(2.1rem,4vw,2.9rem)] text-bone">Start building.</h2>
        <p className="mt-3 text-[13px] leading-relaxed text-white/40">
          Free for verified students. No credit card, no portfolio required — just a problem you want to solve.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-3.5">
        <label className="block">
          <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Full name</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors focus-within:border-orange/50 focus-within:bg-white/[0.05]">
            <UserRound className="h-4 w-4 shrink-0 text-white/25" />
            <input
              value={form.name}
              onChange={set('name')}
              placeholder="Aarav Mehta"
              className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              autoComplete="name"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus email</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors focus-within:border-orange/50 focus-within:bg-white/[0.05]">
            <Mail className="h-4 w-4 shrink-0 text-white/25" />
            <input
              type="email"
              value={form.email}
              onChange={set('email')}
              placeholder="you@campus.edu"
              className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              autoComplete="email"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Campus</span>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors focus-within:border-orange/50 focus-within:bg-white/[0.05]">
            <Building2 className="h-4 w-4 shrink-0 text-white/25" />
            <input
              value={form.campus}
              onChange={set('campus')}
              placeholder="NUST · Computer Science"
              className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
            />
          </div>
        </label>

        <label className="block">
          <span className="mb-1.5 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">
            Password
            <span className="tracking-wider text-white/20">8+ characters</span>
          </span>
          <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-3 transition-colors focus-within:border-orange/50 focus-within:bg-white/[0.05]">
            <Lock className="h-4 w-4 shrink-0 text-white/25" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={set('password')}
              placeholder="Create a password"
              className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
              autoComplete="new-password"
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
          {form.password && (
            <div className="mt-2 flex items-center gap-2">
              <div className="flex flex-1 gap-1">
                {[0, 1, 2, 3].map((index) => (
                  <span
                    key={index}
                    className={cn(
                      'h-1 flex-1 rounded-full transition-colors',
                      index < score
                        ? score <= 1
                          ? 'bg-orange'
                          : score === 2
                            ? 'bg-[#ffc85c]'
                            : 'bg-teal'
                        : 'bg-white/10',
                    )}
                  />
                ))}
              </div>
              <span className="w-16 text-right font-mono text-[8px] uppercase tracking-wider text-white/30">
                {strengthLabels[score]}
              </span>
            </div>
          )}
        </label>

        <button
          type="button"
          onClick={() => setTerms((value) => !value)}
          className="flex items-start gap-2.5 py-1 text-left"
        >
          <span
            className={cn(
              'mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded border transition-colors',
              terms ? 'border-orange bg-orange text-ink-950' : 'border-white/20 bg-white/[0.03]',
            )}
          >
            {terms && <Check className="h-2.5 w-2.5" />}
          </span>
          <span className="text-[11px] leading-relaxed text-white/40">
            I agree to the community guidelines and understand this is a frontend demo with local-only data.
          </span>
        </button>

        {error && (
          <p className="rounded-lg border border-orange/25 bg-orange/[0.06] px-3 py-2 text-[11px] leading-relaxed text-orange/90">
            {error}
          </p>
        )}

        <Button type="submit" icon="arrow" className="mt-1 w-full">
          Create student account
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-white/[0.08]" />
        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-white/20">or</span>
        <span className="h-px flex-1 bg-white/[0.08]" />
      </div>

      <button
        type="button"
        onClick={() => toast('Campus SSO is a placeholder in this demo', 'info')}
        className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left transition-colors hover:border-white/25 hover:bg-white/[0.05]"
      >
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.06] text-teal">
          <School className="h-4 w-4" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[11.5px] font-semibold text-white/75">Continue with campus SSO</span>
          <span className="block font-mono text-[8px] uppercase tracking-wider text-white/25">180 partner universities</span>
        </span>
        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/25" />
      </button>

      <p className="mt-5 text-center text-[12px] text-white/35">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-orange transition-colors hover:text-orange-300">
          Sign in
        </Link>
      </p>

      <div className="mt-4 flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
        <Sparkles className="h-3 w-3 shrink-0 text-teal/60" />
        <p className="font-mono text-[8px] uppercase tracking-wider text-white/25">
          Verification is simulated · start exploring immediately
        </p>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3 font-mono text-[8px] uppercase tracking-[0.14em] text-white/20">
        <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3" /> 12.4k students</span>
        <span className="h-3 w-px bg-white/10" />
        <span className="flex items-center gap-1"><School className="h-3 w-3" /> 180 campuses</span>
      </div>
    </AuthShell>
  );
}
