import { useId } from 'react';
import { cn } from '../../lib/utils';

function buildPath(values, width = 600, height = 190, pad = 8) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  const span = max - min || 1;
  const step = (width - pad * 2) / (values.length - 1);
  const points = values.map((value, index) => ({
    x: pad + index * step,
    y: pad + (1 - (value - min) / span) * (height - pad * 2),
  }));

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i += 1) {
    const prev = points[i - 1];
    const curr = points[i];
    const cx = (prev.x + curr.x) / 2;
    d += ` C ${cx} ${prev.y}, ${cx} ${curr.y}, ${curr.x} ${curr.y}`;
  }
  return { d, points };
}

export function AreaChart({ data, color = '#ff5a1f', className, height = 190, showGrid = true, labels }) {
  const uid = useId().replace(/:/g, '');
  const { d, points } = buildPath(data, 600, height);
  const last = points[points.length - 1];

  return (
    <div className={cn('w-full', className)}>
      <svg viewBox={`0 0 600 ${height}`} className="h-auto w-full" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.28" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {showGrid &&
          [0.2, 0.4, 0.6, 0.8].map((fraction) => (
            <line
              key={fraction}
              x1="0"
              x2="600"
              y1={height * fraction}
              y2={height * fraction}
              stroke="rgba(255,255,255,0.06)"
              strokeDasharray="3 6"
            />
          ))}
        <path d={`${d} L 600 ${height} L 0 ${height} Z`} fill={`url(#area-${uid})`} />
        <path d={d} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
        <circle cx={last.x} cy={last.y} r="4" fill={color} />
        <circle cx={last.x} cy={last.y} r="8" fill={color} fillOpacity="0.18" />
      </svg>
      {labels && (
        <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-wider text-white/20">
          {labels.map((label, index) => (
            <span key={`${label}-${index}`}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function BarChart({ data, color = '#1fe3a6', className, height = 140, highlightLast = true, labels }) {
  const max = Math.max(...data);
  return (
    <div className={cn('w-full', className)}>
      <div className="flex items-end gap-1.5" style={{ height }}>
        {data.map((value, index) => (
          <div key={index} className="group/bar relative flex-1">
            <div
              className="w-full rounded-t-[3px] transition-all duration-500 group-hover/bar:opacity-100"
              style={{
                height: `${(value / max) * height}px`,
                background:
                  highlightLast && index === data.length - 1
                    ? color
                    : `color-mix(in srgb, ${color} 28%, transparent)`,
              }}
            />
          </div>
        ))}
      </div>
      {labels && (
        <div className="mt-2 flex justify-between font-mono text-[8px] uppercase tracking-wider text-white/20">
          {labels.map((label, index) => (
            <span key={`${label}-${index}`}>{label}</span>
          ))}
        </div>
      )}
    </div>
  );
}

export function Donut({ segments, size = 150, thickness = 12, className, centerLabel, centerValue }) {
  const total = segments.reduce((sum, segment) => sum + segment.value, 0);
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={thickness} />
        {segments.map((segment) => {
          const length = (segment.value / total) * circumference;
          const dash = `${Math.max(length - 4, 0)} ${circumference - Math.max(length - 4, 0)}`;
          const element = (
            <circle
              key={segment.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={segment.color}
              strokeWidth={thickness}
              strokeDasharray={dash}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          );
          offset += length;
          return element;
        })}
      </svg>
      {(centerValue || centerLabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-xl tracking-tight text-bone">{centerValue}</span>
          <span className="font-mono text-[8px] uppercase tracking-wider text-white/30">{centerLabel}</span>
        </div>
      )}
    </div>
  );
}

export function Sparkline({ data, color = '#1fe3a6', width = 100, height = 32 }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const step = width / (data.length - 1);
  const points = data
    .map((value, index) => `${index * step},${height - 3 - ((value - min) / (max - min || 1)) * (height - 6)}`)
    .join(' ');
  return (
    <svg viewBox={`0 0 ${width} ${height}`} width={width} height={height} aria-hidden="true">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProgressRing({ value, size = 64, color = '#ff5a1f', label, className }) {
  const radius = size / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className={cn('relative inline-flex items-center justify-center', className)} style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={`${(value / 100) * circumference} ${circumference}`}
        />
      </svg>
      <span className="absolute font-mono text-[11px] text-bone">
        {label || `${value}%`}
      </span>
    </div>
  );
}

const progressTones = {
  orange: 'bg-orange',
  teal: 'bg-teal',
  violet: 'bg-[#9b6bff]',
  amber: 'bg-[#ffc85c]',
  blue: 'bg-[#8fb5ff]',
};

export function Progress({ value = 0, tone = 'orange', height = 'h-1.5', className, label }) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className={cn('w-full overflow-hidden rounded-full bg-white/[0.07]', height, className)}
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(clamped)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className={cn('h-full rounded-full transition-[width] duration-700 ease-out', progressTones[tone] || progressTones.orange)}
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
