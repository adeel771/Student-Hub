import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { feedPosts, notifications as seedNotifications } from '../lib/data';
import { readStore, writeStore } from '../lib/utils';

const AppContext = createContext(null);

export const demoUser = {
  name: 'Aarav Mehta',
  email: 'aarav@nust.edu.pk',
  handle: 'aaravbuilds',
  campus: 'NUST · Computer Science',
  role: 'student',
  points: 8420,
  streak: 14,
  avatarHue: 14,
};

const seedSaved = ['pr1', 'pr3'];
const seedJoined = ['c1', 'c3', 'c7'];

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => readStore('user', null));
  const [savedProjects, setSavedProjects] = useState(() => readStore('saved', seedSaved));
  const [joinedCommunities, setJoinedCommunities] = useState(() => readStore('joined', seedJoined));
  const [likedProjects, setLikedProjects] = useState(() => readStore('likedProjects', ['pr1']));
  const [likedPosts, setLikedPosts] = useState(() => readStore('likedPosts', []));
  const [posts, setPosts] = useState(() => readStore('posts', feedPosts));
  const [notificationList, setNotificationList] = useState(() => readStore('notifications', seedNotifications));
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((message, tone = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setToasts((current) => [...current.slice(-2), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((t) => t.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id) => {
    setToasts((current) => current.filter((t) => t.id !== id));
  }, []);

  const login = useCallback((role = 'student', payload = {}) => {
    const nextUser =
      role === 'admin'
        ? {
            name: 'Sana Malik',
            email: 'admin@studenthub.io',
            handle: 'sana.admin',
            campus: 'Student Hub HQ',
            role: 'admin',
            points: 0,
            streak: 0,
            avatarHue: 168,
          }
        : { ...demoUser, ...payload, role: 'student' };
    setUser(nextUser);
    writeStore('user', nextUser);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    writeStore('user', null);
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((current) => {
      const next = { ...(current || demoUser), ...patch, role: 'student' };
      writeStore('user', next);
      return next;
    });
  }, []);

  const resetDemo = useCallback(() => {
    try {
      Object.keys(window.localStorage)
        .filter((key) => key.startsWith('studenthub:'))
        .forEach((key) => window.localStorage.removeItem(key));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const toggleSaveProject = useCallback(
    (id) => {
      setSavedProjects((current) => {
        const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
        writeStore('saved', next);
        toast(current.includes(id) ? 'Removed from your showcase' : 'Saved to your showcase');
        return next;
      });
    },
    [toast],
  );

  const toggleLikeProject = useCallback((id) => {
    setLikedProjects((current) => {
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      writeStore('likedProjects', next);
      return next;
    });
  }, []);

  const toggleJoinCommunity = useCallback(
    (id) => {
      setJoinedCommunities((current) => {
        const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
        writeStore('joined', next);
        toast(current.includes(id) ? 'Left the community' : 'Joined the community', current.includes(id) ? 'info' : 'success');
        return next;
      });
    },
    [toast],
  );

  const addPost = useCallback(
    (post) => {
      setPosts((current) => {
        const next = [
          {
            id: `f${Date.now()}`,
            author: user?.name || 'Student',
            authorId: 'me',
            community: post.community || 'AI Builders Guild',
            time: 'just now',
            content: post.content,
            likes: 0,
            comments: 0,
            tag: post.tag || 'discussion',
            hue: 14,
            media: null,
            mine: true,
          },
          ...current,
        ];
        writeStore('posts', next);
        return next;
      });
      toast('Post published to your community');
    },
    [toast, user],
  );

  const toggleLikePost = useCallback((id) => {
    setLikedPosts((current) => {
      const next = current.includes(id) ? current.filter((x) => x !== id) : [...current, id];
      writeStore('likedPosts', next);
      return next;
    });
  }, []);

  const markAllRead = useCallback(() => {
    setNotificationList((current) => {
      const next = current.map((n) => ({ ...n, unread: false }));
      writeStore('notifications', next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({
      user,
      login,
      logout,
      updateUser,
      resetDemo,
      savedProjects,
      toggleSaveProject,
      likedProjects,
      toggleLikeProject,
      joinedCommunities,
      toggleJoinCommunity,
      posts,
      addPost,
      likedPosts,
      toggleLikePost,
      notifications: notificationList,
      markAllRead,
      toast,
    }),
    [
      user,
      login,
      logout,
      updateUser,
      resetDemo,
      savedProjects,
      toggleSaveProject,
      likedProjects,
      toggleLikeProject,
      joinedCommunities,
      toggleJoinCommunity,
      posts,
      addPost,
      likedPosts,
      toggleLikePost,
      notificationList,
      markAllRead,
      toast,
    ],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-5 right-4 z-[100] flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2 sm:bottom-7 sm:right-7">
        <AnimatePresence initial={false}>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-white/10 bg-ink-800/95 px-4 py-3.5 shadow-lift backdrop-blur-xl"
            >
              {t.tone === 'info' ? (
                <Info className="h-4 w-4 shrink-0 text-white/50" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0 text-teal" />
              )}
              <p className="text-[13px] font-medium text-white/90">{t.message}</p>
              <button
                type="button"
                onClick={() => dismissToast(t.id)}
                className="ml-auto text-white/35 transition-colors hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used inside AppProvider');
  return context;
}
