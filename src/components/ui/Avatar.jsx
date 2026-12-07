import { avatarGradient, cn, initials } from '../../lib/utils';

export default function Avatar({ name = 'Student', size = 40, className, ring = false, online = false }) {
  return (
    <span
      className={cn('relative inline-flex shrink-0', className)}
      style={{ width: size, height: size }}
      title={name}
    >
      <span
        className={cn(
          'grid h-full w-full place-items-center overflow-hidden rounded-full font-semibold text-white/95',
          ring && 'ring-2 ring-ink-950',
        )}
        style={{
          background: avatarGradient(name),
          fontSize: Math.max(9, size * 0.32),
          letterSpacing: '-0.02em',
        }}
      >
        {initials(name)}
      </span>
      {online && (
        <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-ink-950 bg-teal" />
      )}
    </span>
  );
}

export function AvatarStack({ names = [], size = 32, max = 4, className }) {
  const visible = names.slice(0, max);
  const rest = names.length - visible.length;
  return (
    <div className={cn('flex items-center', className)}>
      {visible.map((name, index) => (
        <Avatar
          key={`${name}-${index}`}
          name={name}
          size={size}
          ring
          className={index > 0 ? '-ml-2.5' : ''}
        />
      ))}
      {rest > 0 && (
        <span
          className="-ml-2.5 grid place-items-center rounded-full border-2 border-ink-950 bg-ink-700 font-mono text-[10px] font-medium text-white/70"
          style={{ width: size, height: size }}
        >
          +{rest}
        </span>
      )}
    </div>
  );
}
