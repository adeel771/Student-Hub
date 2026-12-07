import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

export function LogoMark({ className, tone = 'orange' }) {
  return (
    <span
      className={cn(
        'relative grid shrink-0 place-items-center overflow-hidden rounded-[10px]',
        tone === 'orange' ? 'bg-orange' : tone === 'bone' ? 'bg-bone' : 'bg-ink-950',
        className,
      )}
    >
      <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" aria-hidden="true">
        <path
          d="M16 2.5 19.4 12.6 29.5 16 19.4 19.4 16 29.5 12.6 19.4 2.5 16 12.6 12.6Z"
          fill={tone === 'dark' ? '#ff5a1f' : '#08080b'}
        />
        <circle cx="26.5" cy="5.5" r="2.4" fill={tone === 'orange' ? '#1fe3a6' : '#ff5a1f'} />
      </svg>
    </span>
  );
}

export default function Logo({ className, tone = 'light', compact = false, to = '/' }) {
  const isLight = tone === 'light';
  return (
    <Link
      to={to}
      aria-label="Student Hub home"
      className={cn('group inline-flex items-center gap-2.5', className)}
    >
      <LogoMark className="h-8 w-8 transition-transform duration-500 group-hover:rotate-90" />
      {!compact && (
        <span
          className={cn(
            'text-[19px] font-extrabold leading-none tracking-[-0.045em]',
            isLight ? 'text-bone' : 'text-ink-950',
          )}
        >
          student hub
          <span className={isLight ? 'text-orange' : 'text-orange-600'}>.</span>
        </span>
      )}
    </Link>
  );
}
