import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Heart,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Send,
  Share2,
  Sparkles,
  Terminal,
} from 'lucide-react';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import Modal from '../ui/Modal';
import { useApp } from '../../context/AppContext';
import { communities } from '../../lib/data';
import { cn, formatCount, timeAgo } from '../../lib/utils';

const seedComments = {
  f1: [
    { name: 'Sara Aziz', text: 'The negotiation log is the most underrated artifact of this build. Publish it?', time: '8m' },
    { name: 'Lina Haddad', text: 'How are you handling conflicting preferences from both students?', time: '4m' },
  ],
  f2: [
    { name: 'Noor Fatima', text: 'One owner per document changed our FYP entirely. Huge yes.', time: '42m' },
  ],
};

function PostMedia({ media, hue }) {
  if (!media) return null;
  if (media === 'terminal') {
    return (
      <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#07090c]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
          <span className="ml-1 font-mono text-[8px] text-white/25">agent.log</span>
        </div>
        <div className="space-y-1.5 p-3.5 font-mono text-[9px] leading-relaxed sm:text-[10px]">
          <p className="text-white/30"><span className="text-orange">$</span> negotiate --rooms CS-204 EE-118</p>
          <p className="text-white/40">→ 2 students · 1 shared lab slot</p>
          <p className="text-teal">✓ proposal accepted by both</p>
          <p className="text-white/40">→ writing audit entry…</p>
        </div>
      </div>
    );
  }
  if (media === 'wireframe') {
    return (
      <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border border-white/10 bg-[#0a0c10] p-3">
        {['Discover', 'Upload', 'Review'].map((label, index) => (
          <div key={label} className="rounded-lg border border-white/10 bg-white/[0.03] p-2">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[7px] uppercase tracking-wider text-white/30">{label}</span>
              <span className={cn('h-1 w-1 rounded-full', index === 2 ? 'bg-orange' : 'bg-white/20')} />
            </div>
            <div className="mb-1 h-1.5 w-full rounded-sm bg-white/15" />
            <div className="h-1 w-2/3 rounded-sm bg-white/10" />
            <div className="mt-2 h-6 rounded border border-dashed border-white/10" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div
      className="mt-4 flex h-36 items-center justify-center overflow-hidden rounded-xl border border-white/10"
      style={{ background: `radial-gradient(110% 130% at 20% 0%, hsl(${hue} 70% 20%), #0b0b0f 70%)` }}
    >
      <div className="grid-lines absolute h-36 w-full opacity-30" />
      <div className="relative text-center">
        <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/40">heat map</p>
        <p className="mt-1 text-[20px] font-semibold tracking-tight text-white/80">1,200 m²</p>
        <p className="font-mono text-[8px] uppercase tracking-wider text-white/30">surface flagged</p>
      </div>
    </div>
  );
}

export function PostCard({ post, compact = false }) {
  const { likedPosts, toggleLikePost, toast } = useApp();
  const liked = likedPosts.includes(post.id);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [comments, setComments] = useState(seedComments[post.id] || []);
  const [comment, setComment] = useState('');
  const [saved, setSaved] = useState(false);

  const addComment = (event) => {
    event.preventDefault();
    if (!comment.trim()) return;
    setComments((current) => [...current, { name: 'Aarav Mehta', text: comment.trim(), time: 'now' }]);
    setComment('');
    toast('Comment added to the discussion');
  };

  return (
    <article className={cn('rounded-2xl border border-white/[0.08] bg-ink-900 p-5', compact && 'p-4')}>
      <header className="flex items-start gap-3">
        <Avatar name={post.author} size={compact ? 34 : 38} online={post.authorId === 'p1'} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <p className="text-[13px] font-semibold text-white/85">{post.author}</p>
            <span className="font-mono text-[9px] text-white/25">·</span>
            <span className="font-mono text-[9px] uppercase tracking-wider text-white/30">{post.time}</span>
          </div>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-orange/70">
            {post.community}
          </p>
        </div>
        <button type="button" className="rounded-full p-1.5 text-white/25 transition-colors hover:bg-white/5 hover:text-white" aria-label="Post options">
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </header>

      <p className="mt-3.5 text-[13px] leading-relaxed text-white/65">{post.content}</p>

      {post.tag && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-md bg-white/[0.04] px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-white/35">
            #{post.tag.replace(' ', '-')}
          </span>
          {post.mine && (
            <span className="rounded-md bg-orange/10 px-2 py-0.5 font-mono text-[8.5px] uppercase tracking-wider text-orange">
              your post
            </span>
          )}
        </div>
      )}

      <PostMedia media={post.media} hue={post.hue} />

      <div className="mt-4 flex items-center gap-1 border-t border-white/[0.06] pt-3">
        <button
          type="button"
          onClick={() => toggleLikePost(post.id)}
          aria-label={liked ? 'Unlike post' : 'Like post'}
          className={cn(
            'flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] transition-colors',
            liked ? 'text-orange' : 'text-white/40 hover:bg-white/5 hover:text-white',
          )}
        >
          <Heart className={cn('h-3.5 w-3.5', liked && 'fill-current')} />
          {formatCount(post.likes + (liked ? 1 : 0))}
        </button>
        <button
          type="button"
          onClick={() => setCommentsOpen((v) => !v)}
          aria-label={commentsOpen ? 'Hide comments' : 'Show comments'}
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] text-white/40 transition-colors hover:bg-white/5 hover:text-white"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {post.comments + comments.length - (seedComments[post.id]?.length || 0)}
        </button>
        <button
          type="button"
          onClick={() => {
            if (navigator.clipboard) navigator.clipboard.writeText(`${window.location.origin}/community`);
            toast('Post link copied to clipboard');
          }}
          aria-label="Share post"
          className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[11.5px] text-white/40 transition-colors hover:bg-white/5 hover:text-white"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Share</span>
        </button>
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          className={cn('ml-auto rounded-full p-1.5 transition-colors', saved ? 'text-teal' : 'text-white/30 hover:text-white')}
          aria-label="Bookmark post"
        >
          <Sparkles className="h-3.5 w-3.5" />
        </button>
      </div>

      <AnimatePresence initial={false}>
        {commentsOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 space-y-2.5 border-t border-white/[0.06] pt-3.5">
              {comments.length === 0 && (
                <p className="text-[11.5px] text-white/30">No comments yet. Start the conversation.</p>
              )}
              {comments.map((item, index) => (
                <div key={`${item.name}-${index}`} className="flex items-start gap-2.5">
                  <Avatar name={item.name} size={24} />
                  <div className="flex-1 rounded-lg bg-white/[0.03] px-3 py-2">
                    <div className="flex items-center gap-2">
                      <p className="text-[11px] font-semibold text-white/70">{item.name}</p>
                      <span className="font-mono text-[8px] text-white/20">{item.time}</span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] leading-relaxed text-white/50">{item.text}</p>
                  </div>
                </div>
              ))}
              <form onSubmit={addComment} className="flex items-center gap-2">
                <Avatar name="Aarav Mehta" size={26} />
                <div className="flex flex-1 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] py-1 pl-3 pr-1 focus-within:border-orange/40">
                  <input
                    value={comment}
                    onChange={(event) => setComment(event.target.value)}
                    placeholder="Add a thoughtful reply…"
                    className="min-w-0 flex-1 bg-transparent text-[11.5px] text-white/80 placeholder:text-white/25"
                  />
                  <button
                    type="submit"
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange text-ink-950 transition-transform hover:scale-105"
                    aria-label="Send comment"
                  >
                    <Send className="h-3 w-3" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export function PostComposer({ open, onClose, defaultCommunity }) {
  const { addPost, toast, user } = useApp();
  const authorName = user?.name || 'Aarav Mehta';
  const [content, setContent] = useState('');
  const [community, setCommunity] = useState(defaultCommunity || 'AI Builders Guild');
  const [tag, setTag] = useState('build log');

  const submit = (event) => {
    event.preventDefault();
    if (!content.trim()) return;
    addPost({ content: content.trim(), community, tag });
    setContent('');
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose} title="Start a discussion" description="Post to a community. Text only in this demo." size="md">
      <form onSubmit={submit} className="p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <Avatar name={authorName} size={36} />
          <div>
            <p className="text-[12.5px] font-semibold text-white/80">{authorName}</p>
            <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">Posting publicly to the network</p>
          </div>
        </div>

        <textarea
          value={content}
          onChange={(event) => setContent(event.target.value)}
          rows={5}
          placeholder="What are you building, stuck on, or curious about?"
          className="mt-4 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] p-4 text-[14px] leading-relaxed text-bone placeholder:text-white/25 focus:border-orange/50"
          autoFocus
        />

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Community</span>
            <select
              value={community}
              onChange={(event) => setCommunity(event.target.value)}
              className="field appearance-none bg-ink-850"
            >
              {communities.map((item) => (
                <option key={item.id} value={item.name}>{item.name}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block font-mono text-[9px] uppercase tracking-[0.14em] text-white/35">Tag</span>
            <select
              value={tag}
              onChange={(event) => setTag(event.target.value)}
              className="field appearance-none bg-ink-850"
            >
              {['build log', 'discussion', 'design', 'question', 'win'].map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {[
            { icon: ImageIcon, label: 'Image', action: () => toast('Image hosting is not connected in this demo', 'info') },
            { icon: Terminal, label: 'Code', action: () => setContent((v) => `${v}${v ? '\n\n' : ''}\`\`\`\n// paste code\n\`\`\``) },
            { icon: Sparkles, label: 'AI assist', action: () => toast('AI drafting is simulated in this demo', 'info') },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] text-white/40 transition-colors hover:bg-white/5 hover:text-white"
            >
              <item.icon className="h-3.5 w-3.5" /> {item.label}
            </button>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/[0.07] pt-4">
          <p className="font-mono text-[9px] uppercase tracking-wider text-white/25">Frontend demo · no server yet</p>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" size="sm" onClick={onClose} icon={false}>Cancel</Button>
            <Button type="submit" size="sm" icon={false} disabled={!content.trim()}>Publish post</Button>
          </div>
        </div>
      </form>
    </Modal>
  );
}
