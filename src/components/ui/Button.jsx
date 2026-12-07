import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Plus, Sparkles } from 'lucide-react';
import { cn } from '../../lib/utils';

const variants = {
  primary: 'btn-primary',
  light: 'btn-light',
  ghost: 'btn-ghost',
  dark: 'btn-dark',
  teal: 'btn-teal',
  orangeOutline:
    'btn border border-orange/45 bg-orange/5 px-6 py-3.5 text-orange hover:bg-orange hover:text-ink-950',
};

const sizes = {
  sm: '!px-4 !py-2.5 !text-[12.5px]',
  md: '',
  lg: '!px-7 !py-4 !text-[15px]',
};

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  icon = 'arrow',
  iconPosition = 'right',
  type = 'button',
  disabled,
  ...rest
}) {
  const iconMap = { up: ArrowUpRight, arrow: ArrowRight, plus: Plus, sparkles: Sparkles };
  const Icon = iconMap[icon] || ArrowRight;
  const styles = cn(variants[variant] || variants.primary, sizes[size], 'group/btn', className);

  const content = (
    <>
      {icon && iconPosition === 'left' && (
        <Icon className="h-[15px] w-[15px] transition-transform duration-300 group-hover/btn:-translate-x-0.5" />
      )}
      <span>{children}</span>
      {icon && iconPosition === 'right' && (
        <Icon className="h-[15px] w-[15px] transition-transform duration-300 group-hover/btn:translate-x-0.5" />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={styles} onClick={onClick} {...rest}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
        className={styles}
        onClick={onClick}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={styles} {...rest}>
      {content}
    </button>
  );
}
