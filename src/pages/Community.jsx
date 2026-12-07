import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Compass,
  Heart,
  MessageCircle,
  Plus,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/ui/Bits';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import Modal from '../components/ui/Modal';
import CommunityCard from '../components/cards/CommunityCard';
import Avatar from '../components/ui/Avatar';
import { PostCard, PostComposer } from '../components/app/Feed';
import { communities, people } from '../lib/data';
import { useApp } from '../context/AppContext';
import { cn, formatCount } from '../lib/utils';
import { Reveal } from '../components/ui/Motion';

const events = [
  { day: '12', month: 'DEC', title: 'Build night: agents that do chores', time: '19:00 · Discord', host: 'AI Builders Guild', spots: 42 },
  { day: '14', month: 'DEC', title: 'Climate data office hours', time: '16:30 · Google Meet', host: 'Climate Lab', spots: 18 },
  { day: '18', month: 'DEC', title: 'FYP proposal clinic', time: '18:00 · Discord', host: 'FYP Finders', spots: 60 },
];

export default function Community() {
  const { posts, joinedCommunities, toast } = useApp();
  const [tab, setTab] = useState('For you');
  const [query, setQuery] = useState('');
  const [composerOpen, setComposerOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [followed, setFollowed] = useState(['p2']);
  const [communityName, setCommunityName] = useState('');
  const [communityAbout, setCommunityAbout] = useState('');

  const visibleCommunities = useMemo(
    () => communities.filter((c) => !query || c.name.toLowerCase().includes(query.toLowerCase())),
    [query],
  );

  const activeFeed = useMemo(() => {
    if (tab === 'Latest') return posts;
    if (tab === 'Following') {
      const joinedNames = communities.filter((c) => joinedCommunities.includes(c.id)).map((c) => c.name);
      return posts.filter((post) => joinedNames.includes(post.community) || post.mine);
    }
    return posts;
  }, [joinedCommunities, posts, tab]);

  const createCommunity = (event) => {
    event.preventDefault();
    if (!communityName.trim()) return;
    setCreateOpen(false);
    setCommunityName('');
    setCommunityAbout('');
    toast('Community draft created — invite your first three members');
  };

  const toggleFollow = (id) => {
    setFollowed((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));
  };

  return (
    <>
      <PageHero
        eyebrow="Student communities"
        index="04"
        title={[
          { text: 'Find the room where' },
          { text: 'your ideas sharpen.', className: 'text-teal' },
        ]}
        description="No performative networking. Just students sharing work in progress, asking better questions, and building together."
        actions={
          <>
            <Button onClick={() => setComposerOpen(true)} icon="plus" iconPosition="left">Start a discussion</Button>
            <Button onClick={() => setCreateOpen(true)} variant="ghost" icon="arrow">Create a community</Button>
          </>
        }
        meta={[
          { value: '8.6k', label: 'active members' },
          { value: '24', label: 'communities' },
          { value: '412', label: 'posts this week' },
          { value: '96', label: 'collabs formed' },
        ]}
      />

      <section className="py-10 sm:py-14">
        <div className="container-x">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow text-white/35">Browse by room</p>
              <h2 className="mt-2 text-[24px] font-semibold tracking-tight">Communities that are actually active</h2>
            </div>
            <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-2 sm:w-64">
              <Search className="h-3.5 w-3.5 text-white/30" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search communities"
                className="w-full bg-transparent text-[12px] text-white/70 placeholder:text-white/25"
              />
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleCommunities.slice(0, 8).map((community, index) => (
              <Reveal key={community.id} delay={index * 0.05}>
                <CommunityCard
                  community={community}
                  className="h-full"
                  onOpen={() => toast('Community detail pages are coming with the backend', 'info')}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.07] py-10 sm:py-12">
        <div className="container-x grid gap-6 lg:grid-cols-[1fr_320px]">
          <div>
            <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-ink-900 p-3 sm:flex-row sm:items-center">
              <Tabs tabs={['For you', 'Following', 'Latest']} value={tab} onChange={setTab} size="sm" className="w-fit" />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setComposerOpen(true)}
                  className="flex flex-1 items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.02] py-1.5 pl-1.5 pr-3 text-left transition-colors hover:border-white/25 sm:flex-none"
                >
                  <Avatar name="Aarav Mehta" size={26} />
                  <span className="text-[11.5px] text-white/30">Share something…</span>
                  <span className="ml-2 grid h-6 w-6 place-items-center rounded-full bg-orange text-ink-950">
                    <Plus className="h-3 w-3" />
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-4 space-y-4">
              {activeFeed.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
              {activeFeed.length === 0 && (
                <div className="rounded-2xl border border-dashed border-white/15 py-16 text-center">
                  <MessageCircle className="mx-auto h-5 w-5 text-white/20" />
                  <p className="mt-3 text-[13px] text-white/45">Nothing here yet. Join a community to fill this feed.</p>
                </div>
              )}
            </div>
          </div>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4">
              <div className="flex items-center justify-between">
                <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                  <Calendar className="h-3.5 w-3.5 text-teal" /> This week
                </p>
                <span className="font-mono text-[8px] uppercase tracking-wider text-white/20">3 events</span>
              </div>
              <div className="mt-3 space-y-2">
                {events.map((event) => (
                  <div key={event.title} className="group flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-2.5 transition-colors hover:border-white/15">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-teal/10">
                      <span className="text-[15px] font-bold leading-none text-teal">{event.day}</span>
                      <span className="font-mono text-[7px] uppercase tracking-wider text-teal/60">{event.month}</span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold leading-snug text-white/70 group-hover:text-white">{event.title}</p>
                      <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-white/25">{event.time}</p>
                      <p className="mt-0.5 font-mono text-[8px] text-teal/50">{event.spots} spots left</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="mt-3 w-full"
                icon="arrow"
                onClick={() => toast('Event registration is mocked in this demo', 'info')}
              >
                View calendar
              </Button>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                <Users className="h-3.5 w-3.5 text-orange" /> People to know
              </p>
              <div className="mt-3 space-y-3">
                {people.slice(1, 5).map((person) => (
                  <div key={person.id} className="flex items-center gap-2.5">
                    <Avatar name={person.name} size={30} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[11.5px] font-medium text-white/70">{person.name}</p>
                      <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{person.role}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleFollow(person.id)}
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[9px] transition-colors',
                        followed.includes(person.id)
                          ? 'border-teal/30 text-teal'
                          : 'border-white/15 text-white/40 hover:border-white/30 hover:text-white',
                      )}
                    >
                      {followed.includes(person.id) ? <><Check className="h-2.5 w-2.5" /> Following</> : 'Follow'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-teal/15 bg-teal/[0.035] p-4">
              <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-teal/70">
                <Sparkles className="h-3.5 w-3.5" /> House rules
              </p>
              <ul className="mt-3 space-y-2">
                {[
                  'Show work, not credentials.',
                  'Critique the idea, never the person.',
                  'No selling, no spam, no engagement bait.',
                  'Ask one clear question per post.',
                ].map((rule) => (
                  <li key={rule} className="flex items-start gap-2 text-[10.5px] leading-relaxed text-white/40">
                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-teal/60" /> {rule}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-4">
              <p className="text-[12px] font-semibold text-white/70">Your communities</p>
              <div className="mt-3 space-y-2">
                {communities.filter((c) => joinedCommunities.includes(c.id)).map((community) => (
                  <div key={community.id} className="flex items-center gap-2 text-[11px] text-white/45">
                    <span className="h-1.5 w-1.5 rounded-full bg-orange/60" />
                    {community.name}
                    <span className="ml-auto font-mono text-[8.5px] text-white/20">{formatCount(community.members)}</span>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <PostComposer open={composerOpen} onClose={() => setComposerOpen(false)} />

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Create a community"
        description="Start small. You can invite members after creating the room."
      >
        <form onSubmit={createCommunity} className="space-y-4 p-5 sm:p-6">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Community name</span>
            <input
              value={communityName}
              onChange={(event) => setCommunityName(event.target.value)}
              placeholder="e.g. Robotics Reading Room"
              className="field"
              required
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">What is it for?</span>
            <textarea
              value={communityAbout}
              onChange={(event) => setCommunityAbout(event.target.value)}
              rows={3}
              placeholder="One sentence on who should join and what happens inside."
              className="field resize-none"
            />
          </label>
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/30">Suggested structure</p>
            <div className="mt-2 grid grid-cols-2 gap-2 text-[10.5px] text-white/40">
              <span className="flex items-center gap-1.5"><Compass className="h-3 w-3 text-teal" /> Weekly build log</span>
              <span className="flex items-center gap-1.5"><Heart className="h-3 w-3 text-orange" /> Critique Friday</span>
              <span className="flex items-center gap-1.5"><Users className="h-3 w-3 text-white/30" /> Member intros</span>
              <span className="flex items-center gap-1.5"><ArrowUpRight className="h-3 w-3 text-white/30" /> Project showcase</span>
            </div>
          </div>
          <div className="flex justify-end gap-2 border-t border-white/[0.07] pt-4">
            <Button type="button" variant="ghost" size="sm" icon={false} onClick={() => setCreateOpen(false)}>Cancel</Button>
            <Button type="submit" size="sm" icon={false}>Create community</Button>
          </div>
        </form>
      </Modal>
    </>
  );
}
