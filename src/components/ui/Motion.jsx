import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Word-by-word heading reveal. Accepts `parts` so colour treatments can be
 * mixed inside a single heading without nested scroll triggers.
 */
export function AnimatedHeading({
  as: Tag = 'h2',
  parts = [],
  className,
  delay = 0,
  stagger = 0.045,
  scroll = true,
  start = 'top 90%',
}) {
  const ref = useRef(null);

  const tokens = [];
  parts.forEach((part) => {
    if (part.break) tokens.push({ break: true });
    String(part.text || '')
      .split(/\s+/)
      .filter(Boolean)
      .forEach((word) => tokens.push({ word, className: part.className }));
  });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const words = el.querySelectorAll('.reveal-word');
    if (reduceMotion()) {
      gsap.set(words, { yPercent: 0, opacity: 1 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { yPercent: 120, opacity: 0, rotate: 2.5 },
        {
          yPercent: 0,
          opacity: 1,
          rotate: 0,
          duration: 1.05,
          ease: 'power4.out',
          stagger,
          delay,
          scrollTrigger: scroll ? { trigger: el, start, once: true } : undefined,
        },
      );
    }, el);

    return () => ctx.revert();
  }, [delay, scroll, stagger, start]);

  return (
    <Tag ref={ref} className={className}>
      {tokens.map((token, index) => {
        if (token.break) return <br key={`br-${index}`} />;
        return (
          <span key={`${token.word}-${index}`}>
            <span className="reveal-word-wrap">
              <span className={cn('reveal-word', token.className)}>{token.word}</span>
            </span>
            {index < tokens.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

export function Reveal({ children, className, delay = 0, y = 36, once = true, as: Tag = 'div', amount = 'top 92%' }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduceMotion()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          ease: 'power3.out',
          delay,
          scrollTrigger: { trigger: el, start: amount, once },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [amount, delay, once, y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export function Stagger({ children, className, selector, delay = 0, y = 40, once = true, stagger = 0.09 }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const items = selector ? el.querySelectorAll(selector) : Array.from(el.children);
    if (reduceMotion()) {
      gsap.set(items, { opacity: 1, y: 0 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: 'power3.out',
          stagger,
          delay,
          scrollTrigger: { trigger: el, start: 'top 90%', once },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [delay, once, selector, stagger, y]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function Counter({ value = 0, suffix = '', prefix = '', className, duration = 2, decimals = 0 }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (reduceMotion()) {
      el.textContent = `${prefix}${value.toLocaleString()}${suffix}`;
      return undefined;
    }
    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: value,
        duration,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        onUpdate: () => {
          el.textContent = `${prefix}${Number(obj.val).toLocaleString(undefined, {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })}${suffix}`;
        },
      });
    }, el);
    return () => ctx.revert();
  }, [decimals, duration, prefix, suffix, value]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}

export function Marquee({ children, className, reverse = false, speed = 40, pauseOnHover = true }) {
  return (
    <div className={cn('group relative flex overflow-hidden', className)}>
      <div
        className={cn(
          'flex w-max shrink-0 items-center',
          reverse ? 'animate-marquee-reverse' : 'animate-marquee',
          pauseOnHover && 'group-hover:[animation-play-state:paused]',
        )}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export function Parallax({ children, className, amount = 60 }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: amount },
        {
          y: -amount,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [amount]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function useTilt({ max = 8 } = {}) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || reduceMotion()) return undefined;
    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      gsap.to(el, {
        rotateY: x * max,
        rotateX: -y * max,
        transformPerspective: 900,
        duration: 0.5,
        ease: 'power2.out',
      });
    };
    const onLeave = () => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.7, ease: 'power3.out' });
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [max]);

  return ref;
}
