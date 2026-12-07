import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronRight,
  Flame,
  Hash,
  MessageSquare,
  PenLine,
  Plus,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { PageHead, Panel, MiniMeta, StatusPill } from '../../components/app/Console';
import Avatar, { AvatarStack } from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Tabs from '../../components/ui/Tabs';
import { PostCard, PostComposer } from '../../components/app/Feed';
import { communities, people } from '../../lib/data';
import { cn, formatCount } from '../../lib/utils';
import { useApp } from '../../context/AppContext';

const topics = [
  { tag: 'agent-sprint', posts: 184, tone: 'text-orange' },
  { tag: 'fyp-2027', posts: 126, tone: 'text-teal' },
  { tag: 'design-critique', posts: 96, tone: 'text-[#c4a5ff]' },
  { tag: 'open-data', posts: 72, tone: 'text-[#ffc85c]' },
  { tag: 'first-pr', posts: 58, tone: 'text-[#8fb5ff]' },
];

const events = [
  { title: 'Build log review · AI Guild', when: 'Today · 20:00 PKT', people: 42, live: true },
  { title: 'FYP supervisor AMA', when: 'Thu · 18:30 PKT', people: 118, live: false },
  { title: 'Design critique circle', when: 'Sat · 15:00 PKT', people: 24, live: false },
];

export default function DashboardCommunity() {
  const { posts, joinedCommunities, toggleJoinCommunity, toast } = useApp();
  const [tab, setTab] = useState('foryou');
  const [query, setQuery] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);

  const joined = useMemo(
    () => communities.filter((community) => joinedCommunities.includes(community.id)),
    [joinedCommunities],
  );
  const suggested = useMemo(
    () => communities.filter((community) => !joinedCommunities.includes(community.id)),
    [joinedCommunities],
  );
  const visible = useMemo(() => {
    let base = posts;
    if (tab === 'mine') base = posts.filter((post) => post.mine);
    if (tab === 'following') base = posts.filter((post) => joined.some((community) => community.name === post.community));
    if (!query.trim()) return base;
    return base.filter(
      (post) =>
        post.content.toLowerCase().includes(query.toLowerCase()) ||
        post.author.toLowerCase().includes(query.toLowerCase()) ||
        post.community.toLowerCase().includes(query.toLowerCase()),
    );
  }, [posts, tab, joined, query]);

  return (
    <div className="pb-4">
      <PageHead
        eyebrow="Community feed · 1,284 online"
        title={<>Build in the <span className="text-orange">open.</span></>}
        description="Ask better questions, share the messy middle, and give feedback that actually helps someone ship."
        actions={
          <>
            <Button variant="ghost" size="sm" to="/community" icon="up">Public communities</Button>
            <Button size="sm" icon="plus" iconPosition="left" onClick={() => setComposerOpen(true)}>New post</Button>
          </>
        }
        meta={
          <>
            <MiniMeta icon={Users}><span className="text-white/45">{joinedCommunities.length} communities joined</span></MiniMeta>
            <MiniMeta icon={MessageSquare}><span className="text-white/45">{posts.length} network posts</span></MiniMeta>
            <MiniMeta icon={Flame} className="text-orange/60"><span className="text-white/45">4-day posting streak</span></MiniMeta>
          </>
        }
      />

      <div className="grid gap-3 lg:grid-cols-[1.6fr_0.75fr]">
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setComposerOpen(true)}
            className="group flex w-full items-center gap-3 rounded-2xl border border-white/[0.08] bg-ink-900 p-3.5 text-left transition-colors hover:border-white/20 sm:p-4"
          >
            <Avatar name="Aarav Mehta" size={36} />
            <span className="flex-1 rounded-full border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-[12px] text-white/25 transition-colors group-hover:text-white/40">
              Share a build log, a blocker, or a small win…
            </span>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange text-ink-950">
              <PenLine className="h-4 w-4" />
            </span>
          </button>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <Tabs
              tabs={[
                { value: 'foryou', label: 'For you' },
                { value: 'following', label: 'Following' },
                { value: 'mine', label: 'My posts', count: posts.filter((post) => post.mine).length },
              ]}
              value={tab}
              onChange={setTab}
              size="sm"
              className="sm:max-w-xs"
            />
            <div className="flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3">
              <Search className="h-3.5 w-3.5 text-white/25" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search the feed"
                className="w-full bg-transparent text-[11.5px] text-white/75 placeholder:text-white/25 sm:w-40"
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} className="text-white/25 hover:text-white" aria-label="Clear search">
                  <X className="h-3 w-3" />
                </button>
              )}
            </div>
          </div>

          <div className="space-y-3">
            {visible.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
            {visible.length === 0 && (
              <div className="rounded-2xl border border-dashed border-white/10 bg-ink-900/50 px-6 py-14 text-center">
                <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-white/[0.04] text-white/30">
                  <MessageSquare className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[13px] font-semibold text-white/70">No posts match this view</p>
                <p className="mx-auto mt-1 max-w-sm text-[11px] leading-relaxed text-white/30">
                  Try another tab, clear the search, or start the conversation yourself.
                </p>
                <div className="mt-4 flex justify-center">
                  <Button size="sm" icon="plus" iconPosition="left" onClick={() => setComposerOpen(true)}>Write a post</Button>
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-white/[0.07] bg-ink-900 p-4 text-center">
            <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/25">End of the demo feed</p>
            <p className="mx-auto mt-1.5 max-w-sm text-[10.5px] leading-relaxed text-white/30">
              Posts are stored in your browser only. In production this feed would stream from the community service.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <Panel title="Your communities" description="Spaces you actually show up in" action={<Link to="/community" className="text-white/25 hover:text-orange"><ArrowUpRight className="h-3.5 w-3.5" /></Link>} noPadding>
            <div className="divide-y divide-white/[0.05]">
              {joined.slice(0, 4).map((community) => (
                <div key={community.id} className="flex items-center gap-2.5 px-3.5 py-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-orange/10 font-mono text-[9px] text-orange">
                    {community.name.split(' ').map((word) => word[0]).slice(0, 2).join('')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[10.5px] font-medium text-white/60">{community.name}</p>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">{formatCount(community.members)} members · {community.posts} posts</p>
                  </div>
                  <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                </div>
              ))}
              {joined.length === 0 && <p className="px-4 py-6 text-center text-[10.5px] text-white/30">Join a community to see it here.</p>}
            </div>
          </Panel>

          <Panel title="Suggested for you" description="Based on your active work">
            <div className="space-y-2">
              {suggested.slice(0, 3).map((community) => (
                <div key={community.id} className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10.5px] font-semibold text-white/65">{community.name}</p>
                      <p className="mt-0.5 line-clamp-2 text-[9.5px] leading-relaxed text-white/30">{community.tagline}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleJoinCommunity(community.id)}
                      className="shrink-0 rounded-full border border-orange/25 px-2 py-0.5 font-mono text-[7.5px] uppercase tracking-wider text-orange transition-colors hover:bg-orange hover:text-ink-950"
                    >
                      join
                    </button>
                  </div>
                </div>
              ))}
              {suggested.length === 0 && (
                <p className="flex items-center gap-1.5 text-[10px] text-teal"><Check className="h-3 w-3" /> You have joined every community.</p>
              )}
            </div>
          </Panel>

          <Panel title="Trending topics" description="What the network is discussing">
            <div className="space-y-1">
              {topics.map((topic) => (
                <button
                  key={topic.tag}
                  type="button"
                  onClick={() => setQuery(topic.tag.replace('-', ' '))}
                  className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1.5 text-left transition-colors hover:bg-white/[0.03]"
                >
                  <Hash className={cn('h-3 w-3 shrink-0', topic.tone)} />
                  <span className="min-w-0 flex-1 truncate text-[10.5px] text-white/50">{topic.tag}</span>
                  <span className="font-mono text-[8px] text-white/20">{topic.posts}</span>
                </button>
              ))}
            </div>
          </Panel>

          <Panel title="Live rooms" description="Drop in, listen, or ask" noPadding>
            <div className="divide-y divide-white/[0.05]">
              {events.map((event) => (
                <div key={event.title} className="flex items-start gap-2.5 px-3.5 py-2.5">
                  <span className={cn('mt-1 h-1.5 w-1.5 shrink-0 rounded-full', event.live ? 'animate-pulse bg-orange' : 'bg-white/20')} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] font-medium text-white/55">{event.title}</p>
                    <p className="font-mono text-[8px] uppercase tracking-wider text-white/20">{event.when}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 font-mono text-[8px] text-white/25"><Users className="h-2.5 w-2.5" /> {event.people}</span>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => toast('Room joining is not connected in this demo', 'info')} className="w-full border-t border-white/[0.06] px-3.5 py-2.5 text-left font-mono text-[8px] uppercase tracking-wider text-white/25 transition-colors hover:text-white/60">
              Browse all events
            </button>
          </Panel>

          <div className="rounded-2xl border border-white/[0.07] bg-ink-900 p-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-teal/70" />
              <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/35">Community bar</p>
            </div>
            <p className="mt-2 text-[10.5px] leading-relaxed text-white/35">
              Post the problem, not just the win. Specific questions get better answers, and build logs age better than announcements.
            </p>
            <div className="mt-3 flex items-center gap-2 border-t border-white/[0.06] pt-3">
              <AvatarStack names={people.slice(0, 4).map((person) => person.name)} size={22} />
              <span className="text-[9.5px] text-white/30">1,284 builders online now</span>
            </div>
          </div>
        </div>
      </div>

      <PostComposer open={composerOpen} onClose={() => setComposerOpen(false)} />
    </div>
  );
}
