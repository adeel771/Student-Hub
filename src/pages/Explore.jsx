import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Compass,
  Flame,
  GraduationCap,
  Lightbulb,
  Search,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { PageHero } from '../components/ui/Bits';
import Button from '../components/ui/Button';
import Tabs from '../components/ui/Tabs';
import IdeaCard from '../components/cards/IdeaCard';
import ProjectCard from '../components/cards/ProjectCard';
import CommunityCard from '../components/cards/CommunityCard';
import Avatar from '../components/ui/Avatar';
import { ProjectDetailModal, IdeaDetailModal } from '../components/app/DetailModals';
import { communities, ideaCategories, ideas, people, projectCategories, projects } from '../lib/data';
import { cn, formatCount } from '../lib/utils';
import { useApp } from '../context/AppContext';
import { Reveal, Stagger } from '../components/ui/Motion';

const pathways = [
  {
    icon: Lightbulb,
    label: 'I have a rough idea',
    desc: 'Pressure-test it with AI and the community before you write a line of code.',
    to: '/ai-lab',
    cta: 'Open the AI Lab',
    tone: 'orange',
  },
  {
    icon: Users,
    label: 'I want to join something',
    desc: 'Find a community or a project that is genuinely looking for your skills.',
    to: '/community',
    cta: 'Find your people',
    tone: 'teal',
  },
  {
    icon: GraduationCap,
    label: 'I need an FYP team',
    desc: 'Browse open final-year projects, choose a supervisor, and start with structure.',
    to: '/fyp',
    cta: 'Browse FYP projects',
    tone: 'violet',
  },
];

export default function Explore() {
  const [tab, setTab] = useState('ideas');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [followed, setFollowed] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedIdea, setSelectedIdea] = useState(null);
  const { toast } = useApp();

  const q = query.trim().toLowerCase();

  const filteredIdeas = useMemo(
    () =>
      ideas.filter(
        (idea) =>
          (category === 'All' || idea.category === category) &&
          (!q || `${idea.title} ${idea.summary} ${idea.tags.join(' ')}`.toLowerCase().includes(q)),
      ),
    [category, q],
  );

  const filteredProjects = useMemo(
    () =>
      projects.filter(
        (project) =>
          (category === 'All' || project.category === category) &&
          (!q || `${project.title} ${project.subtitle} ${project.tech.join(' ')}`.toLowerCase().includes(q)),
      ),
    [category, q],
  );

  const filteredPeople = useMemo(
    () => people.filter((person) => !q || `${person.name} ${person.school} ${person.skills.join(' ')}`.toLowerCase().includes(q)),
    [q],
  );

  const filteredCommunities = useMemo(
    () => communities.filter((community) => !q || `${community.name} ${community.tagline}`.toLowerCase().includes(q)),
    [q],
  );

  const categories = tab === 'projects' ? projectCategories : ideaCategories;
  const counts = {
    ideas: filteredIdeas.length,
    projects: filteredProjects.length,
    people: filteredPeople.length,
    communities: filteredCommunities.length,
  };

  const toggleFollow = (id) => {
    setFollowed((current) => {
      const isFollowing = current.includes(id);
      toast(isFollowing ? 'Removed from your following list' : 'Following this builder', isFollowing ? 'info' : 'success');
      return isFollowing ? current.filter((x) => x !== id) : [...current, id];
    });
  };

  return (
    <>
      <PageHero
        eyebrow="Explore the network"
        index="02"
        title={[
          { text: 'One network.' },
          { text: 'Endless starting points.', className: 'text-orange' },
        ]}
        description="Ideas, live projects, builders, and campus communities. Find something worth joining — or something worth starting."
        actions={
          <>
            <Button to="/signup" icon="up">Join Student Hub</Button>
            <Button to="/ai-lab" variant="ghost" icon="arrow">Generate an idea</Button>
          </>
        }
        aside={
          <div className="rounded-2xl border border-white/[0.09] bg-ink-900/70 p-4 backdrop-blur">
            <div className="flex items-center justify-between border-b border-white/[0.07] pb-3">
              <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal" /> Network live
              </span>
              <span className="font-mono text-[9px] text-teal">99.9%</span>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3">
              {[
                ['12.4k', 'Builders'],
                ['3.2k', 'Ideas'],
                ['940+', 'Projects'],
                ['180', 'Campuses'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-mono text-lg tracking-tight text-bone">{value}</p>
                  <p className="font-mono text-[8px] uppercase tracking-[0.14em] text-white/25">{label}</p>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center gap-2 border-t border-white/[0.07] pt-3">
              <div className="flex -space-x-2">
                {people.slice(0, 4).map((person) => (
                  <Avatar key={person.id} name={person.name} size={22} ring />
                ))}
              </div>
              <span className="text-[10px] text-white/35">1,284 building right now</span>
            </div>
          </div>
        }
      />

      <section className="relative py-10 sm:py-12">
        <div className="container-x">
          <Reveal className="rounded-2xl border border-white/[0.08] bg-ink-900/80 p-3 backdrop-blur sm:p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="flex flex-1 items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <Search className="h-4 w-4 shrink-0 text-orange" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search ideas, projects, builders, communities…"
                  className="w-full bg-transparent text-[13.5px] text-bone placeholder:text-white/25"
                />
                {query && (
                  <button type="button" onClick={() => setQuery('')} className="font-mono text-[9px] uppercase tracking-wider text-white/30 hover:text-white">
                    clear
                  </button>
                )}
                <span className="hidden rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/25 sm:block">⌘K</span>
              </div>
              <Tabs
                tabs={[
                  { value: 'ideas', label: 'Ideas', count: counts.ideas },
                  { value: 'projects', label: 'Projects', count: counts.projects },
                  { value: 'people', label: 'Builders', count: counts.people },
                  { value: 'communities', label: 'Communities', count: counts.communities },
                ]}
                value={tab}
                onChange={setTab}
                className="lg:w-auto"
              />
            </div>

            {['ideas', 'projects'].includes(tab) && (
              <div className="no-scrollbar mt-3 flex items-center gap-1.5 overflow-x-auto border-t border-white/[0.06] pt-3">
                <Compass className="mr-1 h-3 w-3 shrink-0 text-white/25" />
                {categories.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setCategory(item)}
                    className={cn(
                      'shrink-0 rounded-full border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors',
                      category === item
                        ? 'border-orange/40 bg-orange/10 text-orange'
                        : 'border-white/10 text-white/35 hover:border-white/25 hover:text-white/70',
                    )}
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}
          </Reveal>

          <div className="mt-8 flex items-center justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/30">
              {tab === 'ideas' && `${filteredIdeas.length} ideas`}
              {tab === 'projects' && `${filteredProjects.length} projects`}
              {tab === 'people' && `${filteredPeople.length} builders`}
              {tab === 'communities' && `${filteredCommunities.length} communities`}
              {query && ` matching “${query}”`}
            </p>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-wider text-white/25">
              <TrendingUp className="h-3 w-3 text-teal" /> Sorted by momentum
            </div>
          </div>

          {tab === 'ideas' && (
            <div className="mt-4 grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="grid gap-3 sm:grid-cols-2">
                {filteredIdeas.map((idea, index) => (
                  <IdeaCard key={idea.id} idea={idea} index={index} onOpen={setSelectedIdea} className="h-full" />
                ))}
                {filteredIdeas.length === 0 && (
                  <div className="col-span-full rounded-2xl border border-dashed border-white/15 py-16 text-center">
                    <p className="text-[14px] text-white/50">No ideas match that search.</p>
                    <Button to="/ai-lab" variant="ghost" size="sm" className="mt-4">Generate a new direction</Button>
                  </div>
                )}
              </div>

              <aside className="space-y-4">
                <div className="rounded-2xl border border-orange/20 bg-gradient-to-br from-orange/[0.12] to-ink-900 p-5">
                  <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-orange">
                    <Flame className="h-3 w-3" /> Idea of the week
                  </span>
                  <h3 className="mt-3 text-[21px] font-semibold leading-tight tracking-tight">
                    A campus-only AI agents marketplace
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-white/45">
                    Students publish small agents that automate campus life and earn credits when others use them.
                  </p>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Avatar name="Aarav Mehta" size={24} />
                      <span className="text-[10.5px] text-white/45">Aarav Mehta</span>
                    </div>
                    <span className="font-mono text-[15px] text-orange">96</span>
                  </div>
                  <Button variant="primary" size="sm" className="mt-4 w-full" onClick={() => setSelectedIdea(ideas[0])}>
                    Open idea
                  </Button>
                </div>

                <div className="rounded-2xl border border-white/[0.08] bg-ink-900 p-5">
                  <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-white/35">
                    <Sparkles className="h-3 w-3 text-teal" /> Looking for teammates
                  </p>
                  <div className="mt-3 space-y-3">
                    {people.slice(0, 3).map((person) => (
                      <div key={person.id} className="flex items-center gap-2.5">
                        <Avatar name={person.name} size={30} online={person.id === 'p2'} />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-medium text-white/70">{person.name}</p>
                          <p className="truncate font-mono text-[8px] uppercase tracking-wider text-white/25">{person.skills.slice(0, 2).join(' · ')}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleFollow(person.id)}
                          className={cn(
                            'rounded-full border px-2 py-1 text-[9px] transition-colors',
                            followed.includes(person.id)
                              ? 'border-teal/30 text-teal'
                              : 'border-white/15 text-white/40 hover:border-white/30 hover:text-white',
                          )}
                        >
                          {followed.includes(person.id) ? 'Following' : 'Follow'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </aside>
            </div>
          )}

          {tab === 'projects' && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} onOpen={setSelectedProject} />
              ))}
            </div>
          )}

          {tab === 'people' && (
            <Stagger className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" selector="[data-person]" stagger={0.06}>
              {filteredPeople.map((person) => (
                <div key={person.id} data-person className="group rounded-2xl border border-white/[0.08] bg-ink-900 p-5 transition-colors hover:border-white/20">
                  <div className="flex items-start justify-between">
                    <Avatar name={person.name} size={48} online={person.points > 7000} />
                    <button
                      type="button"
                      onClick={() => toggleFollow(person.id)}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10.5px] font-semibold transition-colors',
                        followed.includes(person.id)
                          ? 'border-teal/30 bg-teal/10 text-teal'
                          : 'border-white/15 text-white/55 hover:border-white/35 hover:text-white',
                      )}
                    >
                      {followed.includes(person.id) ? <><Check className="h-3 w-3" /> Following</> : 'Follow'}
                    </button>
                  </div>
                  <h3 className="mt-4 text-[15px] font-semibold tracking-tight">{person.name}</h3>
                  <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-white/30">{person.role} · {person.school}</p>
                  <p className="mt-2 line-clamp-2 text-[11.5px] leading-relaxed text-white/40">{person.bio}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {person.skills.map((skill) => (
                      <span key={skill} className="rounded bg-white/[0.04] px-1.5 py-0.5 font-mono text-[8.5px] text-white/35">{skill}</span>
                    ))}
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/[0.06] pt-3">
                    <span className="font-mono text-[9px] text-teal">{formatCount(person.points)} pts</span>
                    <Link to="/leaderboard" className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/30 hover:text-orange">
                      Profile <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </div>
                </div>
              ))}
            </Stagger>
          )}

          {tab === 'communities' && (
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCommunities.map((community, index) => (
                <CommunityCard key={community.id} community={community} onOpen={() => toast('Open the Community page to see the feed', 'info')} />
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-white/[0.07] py-16 sm:py-20">
        <div className="container-x">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-orange">Pick a starting point</p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.5vw,2.8rem)] font-semibold leading-tight tracking-tight">
                You do not need a perfect plan.
              </h2>
            </div>
            <p className="max-w-sm text-[12.5px] leading-relaxed text-white/35">
              Most projects here started with a messy idea and one other person. Choose the door that feels closest.
            </p>
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {pathways.map((pathway, index) => (
              <Reveal key={pathway.label} delay={index * 0.08}>
                <Link
                  to={pathway.to}
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-ink-900 p-5 transition-all hover:-translate-y-1 hover:border-white/20"
                >
                  <div>
                    <span className={cn(
                      'grid h-10 w-10 place-items-center rounded-xl border',
                      pathway.tone === 'orange' ? 'border-orange/25 bg-orange/10 text-orange' : pathway.tone === 'teal' ? 'border-teal/25 bg-teal/10 text-teal' : 'border-[#9b6bff]/25 bg-[#9b6bff]/10 text-[#c4a5ff]',
                    )}>
                      <pathway.icon className="h-4 w-4" />
                    </span>
                    <h3 className="mt-4 text-[17px] font-semibold tracking-tight">{pathway.label}</h3>
                    <p className="mt-2 text-[12px] leading-relaxed text-white/40">{pathway.desc}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/35 transition-colors group-hover:text-orange">
                    {pathway.cta} <ArrowUpRight className="h-3 w-3" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProjectDetailModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <IdeaDetailModal idea={selectedIdea} onClose={() => setSelectedIdea(null)} />
    </>
  );
}
