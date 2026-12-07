import { cn } from '../../lib/utils';

function Chrome({ children, label = 'studenthub.app', className, dark = false }) {
  return (
    <div
      className={cn(
        'w-full overflow-hidden rounded-lg border border-white/15 shadow-2xl',
        dark ? 'bg-[#0a0a0d]' : 'bg-[#0d0d11]',
        className,
      )}
    >
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.04] px-2.5 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-[#ff5f57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#febc2e]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 truncate font-mono text-[7px] text-white/35">{label}</span>
      </div>
      {children}
    </div>
  );
}

function LineChart({ color = '#ff5a1f', uid = 'a' }) {
  return (
    <svg viewBox="0 0 240 80" className="h-full w-full" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <linearGradient id={`fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 66 C18 60 26 54 42 55 S66 43 82 46 104 30 122 33 146 22 162 24 186 12 204 15 226 6 240 4 V80 H0Z"
        fill={`url(#fill-${uid})`}
      />
      <path
        d="M0 66 C18 60 26 54 42 55 S66 43 82 46 104 30 122 33 146 22 162 24 186 12 204 15 226 6 240 4"
        fill="none"
        stroke={color}
        strokeWidth="1.6"
      />
    </svg>
  );
}

export default function ProjectArt({ variant = 'dashboard', hue = 14, className, compact = false }) {
  const accent = `hsl(${hue} 90% 60%)`;
  const accentSoft = `hsl(${hue} 85% 60% / 0.16)`;

  const backdrops = {
    dashboard: 'from-[#15100c] via-[#0b0b0f] to-[#08080b]',
    browser: 'from-[#0c1418] via-[#0b0b0f] to-[#08080b]',
    mobile: 'from-[#101418] via-[#0b0b0f] to-[#08080b]',
    map: 'from-[#0b1310] via-[#0b0b0f] to-[#08080b]',
    data: 'from-[#12100a] via-[#0b0b0f] to-[#08080b]',
    chat: 'from-[#151016] via-[#0b0b0f] to-[#08080b]',
    terminal: 'from-[#0a1014] via-[#0b0b0f] to-[#08080b]',
    wireframe: 'from-[#0f1218] via-[#0b0b0f] to-[#08080b]',
  };

  return (
    <div
      className={cn(
        'relative flex items-center justify-center overflow-hidden bg-gradient-to-br',
        backdrops[variant] || backdrops.dashboard,
        compact ? 'p-4' : 'p-5 sm:p-6',
        'aspect-[16/10]',
        className,
      )}
    >
      <div className="grid-lines absolute inset-0 opacity-30" />
      <div
        className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full blur-3xl"
        style={{ background: accentSoft }}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.06),transparent_55%)]" />

      {variant === 'dashboard' && (
        <Chrome label="fleet.studenthub.app" className="relative z-10 w-full max-w-[92%]">
          <div className="flex h-[124px]">
            <div className="w-[18%] border-r border-white/[0.07] p-2">
              <div className="mb-3 h-1.5 w-6 rounded-full" style={{ background: accent }} />
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="mb-2 h-1 rounded-full bg-white/12" style={{ width: `${60 + (i % 3) * 12}%` }} />
              ))}
            </div>
            <div className="flex-1 p-2.5">
              <div className="mb-2 flex items-center justify-between">
                <div className="h-1.5 w-12 rounded-full bg-white/25" />
                <div className="h-3 w-8 rounded-full" style={{ background: accentSoft }} />
              </div>
              <div className="mb-2 grid grid-cols-3 gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="rounded border border-white/10 bg-white/[0.03] p-1.5">
                    <div className="mb-1 h-[3px] w-5 rounded-full bg-white/20" />
                    <div className="h-2 w-8 rounded-sm bg-white/50" />
                  </div>
                ))}
              </div>
              <div className="h-12 rounded border border-white/10 bg-white/[0.02] p-1">
                <LineChart color={accent} uid={`dash-${hue}`} />
              </div>
            </div>
          </div>
        </Chrome>
      )}

      {variant === 'browser' && (
        <Chrome label="mosaic.studenthub.app" className="relative z-10 w-full max-w-[90%]">
          <div className="h-[128px] p-3">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-[3px]" style={{ background: accent }} />
                <div className="h-1 w-8 rounded-full bg-white/30" />
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="h-1 w-4 rounded-full bg-white/15" />
                ))}
              </div>
            </div>
            <div className="grid grid-cols-[1.2fr_0.8fr] gap-2.5">
              <div>
                <div className="mb-1.5 h-2.5 w-[85%] rounded-sm bg-white/70" />
                <div className="mb-1 h-2.5 w-[62%] rounded-sm" style={{ background: accent }} />
                <div className="mb-2 mt-2 space-y-1">
                  <div className="h-[3px] w-full rounded-full bg-white/15" />
                  <div className="h-[3px] w-[80%] rounded-full bg-white/15" />
                </div>
                <div className="h-4 w-14 rounded-full" style={{ background: accent }} />
              </div>
              <div className="rounded-md border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-1.5">
                <div className="mb-1 h-6 rounded bg-white/[0.07]" />
                <div className="grid grid-cols-2 gap-1">
                  <div className="h-4 rounded bg-white/[0.06]" />
                  <div className="h-4 rounded" style={{ background: accentSoft }} />
                </div>
              </div>
            </div>
          </div>
        </Chrome>
      )}

      {variant === 'mobile' && (
        <div className="relative z-10 flex w-full items-center justify-center gap-3">
          <div className="relative hidden w-[46%] rotate-[-4deg] sm:block">
            <Chrome label="analytics" className="opacity-60">
              <div className="h-[92px] p-2">
                <div className="mb-2 h-1.5 w-8 rounded-full bg-white/20" />
                <div className="mb-1.5 flex gap-1">
                  <div className="h-9 flex-1 rounded bg-white/[0.06]" />
                  <div className="h-9 flex-1 rounded" style={{ background: accentSoft }} />
                </div>
                <div className="h-8 rounded bg-white/[0.04]" />
              </div>
            </Chrome>
          </div>
          <div className="relative w-[46%] min-w-[112px] max-w-[150px] rotate-[3deg] overflow-hidden rounded-[16px] border border-white/25 bg-[#0a0a0e] p-1.5 shadow-2xl">
            <div className="mx-auto mb-1.5 h-1 w-8 rounded-full bg-white/20" />
            <div className="overflow-hidden rounded-[11px] bg-gradient-to-b from-white/[0.06] to-transparent p-2">
              <div className="mb-2 flex items-center justify-between">
                <div className="h-1.5 w-10 rounded-full bg-white/40" />
                <div className="h-3 w-3 rounded-full" style={{ background: accent }} />
              </div>
              <div className="mb-2 h-10 rounded-md border border-white/10 bg-white/[0.04] p-1.5">
                <div className="mb-1 h-[3px] w-8 rounded-full bg-white/25" />
                <div className="h-2.5 w-12 rounded-sm bg-white/60" />
              </div>
              {[0, 1, 2].map((i) => (
                <div key={i} className="mb-1.5 flex items-center gap-1.5">
                  <div className="h-4 w-4 rounded" style={{ background: i === 1 ? accentSoft : 'rgba(255,255,255,0.07)' }} />
                  <div className="flex-1">
                    <div className="mb-1 h-[3px] w-[75%] rounded-full bg-white/20" />
                    <div className="h-[2px] w-[45%] rounded-full bg-white/10" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {variant === 'map' && (
        <div className="relative z-10 h-full w-full max-w-[94%] overflow-hidden rounded-lg border border-white/12 bg-[#0b1210]">
          <svg viewBox="0 0 300 180" className="h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <rect width="300" height="180" fill="#0a1110" />
            <g stroke="rgba(255,255,255,0.07)" strokeWidth="1">
              {Array.from({ length: 9 }).map((_, i) => (
                <line key={`v${i}`} x1={i * 36} y1="0" x2={i * 36} y2="180" />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <line key={`h${i}`} x1="0" y1={i * 34} x2="300" y2={i * 34} />
              ))}
            </g>
            <path d="M-10 130 C50 120 60 90 110 92 S170 60 220 70 280 40 310 46" fill="none" stroke="rgba(255,255,255,0.18)" strokeWidth="8" />
            <path d="M-10 130 C50 120 60 90 110 92 S170 60 220 70 280 40 310 46" fill="none" stroke={accent} strokeWidth="1.6" strokeDasharray="5 4" />
            <path d="M40 20 C60 55 108 48 120 90 S150 150 200 160" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
            <g fill={accent}>
              <circle cx="110" cy="92" r="4" />
              <circle cx="110" cy="92" r="9" fill="none" stroke={accent} strokeOpacity="0.4" />
              <circle cx="220" cy="70" r="3" />
              <circle cx="60" cy="118" r="3" fill="#1fe3a6" />
            </g>
            {[[22, 24, 34, 22], [190, 88, 42, 26], [246, 104, 34, 20], [64, 44, 30, 18]].map(([x, y, w, h], i) => (
              <rect key={i} x={x} y={y} width={w} height={h} rx="3" fill="rgba(255,255,255,0.045)" stroke="rgba(255,255,255,0.06)" />
            ))}
          </svg>
          <div className="absolute left-2.5 top-2.5 rounded border border-white/15 bg-black/55 px-1.5 py-1 font-mono text-[6px] tracking-wider text-white/60 backdrop-blur">
            CAMPUS · LIVE
          </div>
          <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded border border-white/15 bg-black/55 px-1.5 py-1 backdrop-blur">
            <span className="h-1 w-1 rounded-full bg-teal" />
            <span className="font-mono text-[6px] text-white/60">14 sensors</span>
          </div>
        </div>
      )}

      {variant === 'data' && (
        <Chrome label="pulse.studenthub.app" className="relative z-10 w-full max-w-[90%]">
          <div className="p-3">
            <div className="mb-2 flex items-end justify-between">
              <div>
                <div className="mb-1 h-[3px] w-10 rounded-full bg-white/20" />
                <div className="h-3.5 w-16 rounded-sm bg-white/70" />
              </div>
              <div className="rounded-full px-1.5 py-0.5 font-mono text-[6px]" style={{ background: accentSoft, color: accent }}>
                +18.4%
              </div>
            </div>
            <div className="mb-2 flex h-[70px] items-end gap-1.5">
              {[38, 58, 44, 72, 52, 86, 64, 92, 70, 100, 82, 96].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-[2px]"
                  style={{
                    height: `${h}%`,
                    background: i > 8 ? accent : 'rgba(255,255,255,0.13)',
                  }}
                />
              ))}
            </div>
            <div className="flex justify-between border-t border-white/[0.07] pt-1.5">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={`${d}${i}`} className="font-mono text-[6px] text-white/25">{d}</span>
              ))}
            </div>
          </div>
        </Chrome>
      )}

      {variant === 'chat' && (
        <Chrome label="handoff.studenthub.app" className="relative z-10 w-full max-w-[86%]">
          <div className="space-y-2 p-3">
            <div className="flex items-start gap-1.5">
              <div className="h-4 w-4 shrink-0 rounded-full bg-white/15" />
              <div className="rounded-md rounded-tl-none bg-white/[0.07] px-2 py-1.5">
                <div className="mb-1 h-[3px] w-20 rounded-full bg-white/25" />
                <div className="h-[3px] w-14 rounded-full bg-white/15" />
              </div>
            </div>
            <div className="flex items-start justify-end gap-1.5">
              <div className="rounded-md rounded-tr-none px-2 py-1.5" style={{ background: accentSoft }}>
                <div className="mb-1 h-[3px] w-16 rounded-full" style={{ background: accent }} />
                <div className="h-[3px] w-12 rounded-full bg-white/20" />
              </div>
              <div className="h-4 w-4 shrink-0 rounded-full" style={{ background: accent }} />
            </div>
            <div className="flex items-start gap-1.5">
              <div className="grid h-4 w-4 shrink-0 place-items-center rounded-full" style={{ background: accent }}>
                <span className="font-mono text-[5px] font-bold text-black">AI</span>
              </div>
              <div className="rounded-md rounded-tl-none border border-white/10 bg-white/[0.04] px-2 py-1.5">
                <div className="mb-1 flex gap-1">
                  <span className="h-1 w-1 animate-pulse rounded-full bg-white/50" />
                  <span className="h-1 w-1 animate-pulse rounded-full bg-white/50 [animation-delay:150ms]" />
                  <span className="h-1 w-1 animate-pulse rounded-full bg-white/50 [animation-delay:300ms]" />
                </div>
                <div className="h-[3px] w-20 rounded-full bg-white/15" />
              </div>
            </div>
            <div className="mt-1 flex items-center gap-1 rounded-md border border-white/10 bg-black/30 px-2 py-1.5">
              <div className="h-[3px] flex-1 rounded-full bg-white/10" />
              <div className="grid h-3 w-3 place-items-center rounded-sm" style={{ background: accent }}>
                <span className="text-[5px] text-black">↑</span>
              </div>
            </div>
          </div>
        </Chrome>
      )}

      {variant === 'terminal' && (
        <div className="relative z-10 w-full max-w-[90%] overflow-hidden rounded-lg border border-white/15 bg-[#080a0d]/95 shadow-2xl">
          <div className="flex items-center gap-1.5 border-b border-white/10 px-2.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            <span className="ml-1 font-mono text-[6px] text-white/30">agent.log</span>
          </div>
          <div className="space-y-1.5 p-3 font-mono text-[7px] leading-none">
            <p className="text-white/30"><span style={{ color: accent }}>$</span> studenthub run timetable-agent</p>
            <p className="text-white/45">→ scanning 14 rooms / 212 students</p>
            <p className="text-[#1fe3a6]">✓ conflict detected: CS-204 ↔ EE-118</p>
            <p className="text-white/45">→ proposing swap window…</p>
            <p className="text-white/70">✓ accepted by both parties</p>
            <p className="text-white/30"><span style={{ color: accent }}>$</span> <span className="animate-pulse">▌</span></p>
          </div>
        </div>
      )}

      {variant === 'wireframe' && (
        <div className="relative z-10 flex w-full max-w-[92%] items-center justify-between gap-2">
          {['Discover', 'Shortlist', 'Upload', 'Approve'].map((step, i) => (
            <div key={step} className="flex flex-1 items-center gap-1">
              <div className="flex-1 rounded-md border border-white/12 bg-white/[0.04] p-2">
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="grid h-3.5 w-3.5 place-items-center rounded-full font-mono text-[5px]" style={{ background: i === 0 ? accent : 'rgba(255,255,255,0.1)', color: i === 0 ? '#000' : 'rgba(255,255,255,0.5)' }}>
                    {i + 1}
                  </span>
                  <div className="h-1 w-1 rounded-full bg-white/20" />
                </div>
                <div className="mb-1 h-[3px] w-full rounded-full bg-white/25" />
                <div className="h-[2px] w-2/3 rounded-full bg-white/10" />
                <div className="mt-1.5 h-4 rounded border border-dashed border-white/10 bg-white/[0.02]" />
              </div>
              {i < 3 && <div className="h-px w-2 shrink-0 bg-white/20" />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
