import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import SmoothScroll from './components/system/SmoothScroll';
import PublicLayout from './components/layout/PublicLayout';
import DashboardLayout from './components/layout/DashboardLayout';
import AdminLayout from './components/layout/AdminLayout';

import Home from './pages/Home';
import Explore from './pages/Explore';
import Ideas from './pages/Ideas';
import AILab from './pages/AILab';
import Community from './pages/Community';
import Projects from './pages/Projects';
import FYP from './pages/FYP';
import Leaderboard from './pages/Leaderboard';
import Login from './pages/Login';
import Signup from './pages/Signup';
import NotFound from './pages/NotFound';

import Overview from './pages/dashboard/Overview';
import Profile from './pages/dashboard/Profile';
import DashboardProjects from './pages/dashboard/Projects';
import FYPWorkspace from './pages/dashboard/FYP';
import DashboardCommunity from './pages/dashboard/Community';
import Settings from './pages/dashboard/Settings';

import AdminOverview from './pages/admin/Overview';
import AdminUsers from './pages/admin/Users';
import AdminContent from './pages/admin/Content';
import AdminProjects from './pages/admin/Projects';
import AdminAnalytics from './pages/admin/Analytics';

function RequireAuth() {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}

function RequireAdmin() {
  const { user } = useApp();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  return <Outlet />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <SmoothScroll>
          <Routes>
            <Route element={<PublicLayout />}>
              <Route index element={<Home />} />
              <Route path="explore" element={<Explore />} />
              <Route path="ideas" element={<Ideas />} />
              <Route path="courses" element={<Navigate to="/ideas" replace />} />
              <Route path="ai-lab" element={<AILab />} />
              <Route path="community" element={<Community />} />
              <Route path="projects" element={<Projects />} />
              <Route path="fyp" element={<FYP />} />
              <Route path="leaderboard" element={<Leaderboard />} />
            </Route>

            <Route path="login" element={<Login />} />
            <Route path="signup" element={<Signup />} />

            <Route element={<RequireAuth />}>
              <Route path="dashboard" element={<DashboardLayout />}>
                <Route index element={<Overview />} />
                <Route path="profile" element={<Profile />} />
                <Route path="projects" element={<DashboardProjects />} />
                <Route path="fyp" element={<FYPWorkspace />} />
                <Route path="community" element={<DashboardCommunity />} />
                <Route path="settings" element={<Settings />} />
              </Route>
            </Route>

            <Route element={<RequireAdmin />}>
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<AdminOverview />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="content" element={<AdminContent />} />
                <Route path="projects" element={<AdminProjects />} />
                <Route path="analytics" element={<AdminAnalytics />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </SmoothScroll>
      </AppProvider>
    </BrowserRouter>
  );
}
