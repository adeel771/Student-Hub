import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export function initials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

const avatarPalettes = [
  ['#ff5a1f', '#6b1d05'],
  ['#1fe3a6', '#05493a'],
  ['#7c6cff', '#241a63'],
  ['#ffc85c', '#5c3b00'],
  ['#4cc9f0', '#083344'],
  ['#ff6ea9', '#4a0b26'],
];

export function hueFromString(str = '') {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

export function avatarGradient(name = '') {
  const palette = avatarPalettes[hueFromString(name) % avatarPalettes.length];
  return `linear-gradient(140deg, ${palette[0]}, ${palette[1]})`;
}

export function formatCount(n) {
  if (n >= 1000000) return `${(n / 1000000).toFixed(1).replace('.0', '')}m`;
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace('.0', '')}k`;
  return `${n}`;
}

export function readStore(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(`studenthub:${key}`);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStore(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(`studenthub:${key}`, JSON.stringify(value));
  } catch {
    /* storage unavailable — demo continues without persistence */
  }
}

export function timeAgo(days) {
  if (days === 0) return 'today';
  if (days === 1) return '1 day ago';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export const categoryTone = {
  AI: 'text-orange bg-orange/10 border-orange/25',
  'Web3': 'text-teal bg-teal/10 border-teal/25',
  FinTech: 'text-[#8fb5ff] bg-[#3d6bff]/10 border-[#3d6bff]/30',
  Health: 'text-[#ff8fb5] bg-[#ff4d88]/10 border-[#ff4d88]/25',
  'Climate': 'text-[#9ee06a] bg-[#7ac943]/10 border-[#7ac943]/25',
  EdTech: 'text-[#c4a5ff] bg-[#9b6bff]/10 border-[#9b6bff]/25',
  Robotics: 'text-[#ffc85c] bg-[#ffb800]/10 border-[#ffb800]/25',
  Design: 'text-[#ff9b7a] bg-[#ff7a50]/10 border-[#ff7a50]/25',
  default: 'text-white/70 bg-white/5 border-white/15',
};

export function toneFor(category) {
  return categoryTone[category] || categoryTone.default;
}
