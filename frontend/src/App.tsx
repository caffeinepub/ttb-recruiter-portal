import React from 'react';
import {
  RouterProvider,
  createRouter,
  createRoute,
  createRootRoute,
  Outlet,
  redirect,
} from '@tanstack/react-router';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import OpenRoles from './pages/OpenRoles';
import SubmitCandidate from './pages/SubmitCandidate';
import Apply from './pages/Apply';
import RecruiterDashboard from './pages/RecruiterDashboard';
import AdminDashboard from './pages/AdminDashboard';
import AdminPanel from './pages/AdminPanel';
import RoleSelector from './components/RoleSelector';
import { RoleProvider, useRole } from './contexts/RoleContext';
import { RolesProvider } from './contexts/RolesContext';
import { CandidatesProvider } from './contexts/CandidatesContext';
import { RecruitersProvider } from './contexts/RecruitersContext';
import { ReferralTrackingProvider } from './contexts/ReferralTrackingContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Root layout with nav + footer
const rootRoute = createRootRoute({
  component: () => (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  ),
});

const homeRoute = createRoute({ getParentRoute: () => rootRoute, path: '/', component: Home });
const rolesRoute = createRoute({ getParentRoute: () => rootRoute, path: '/roles', component: OpenRoles });
const submitRoute = createRoute({ getParentRoute: () => rootRoute, path: '/submit', component: SubmitCandidate });
const applyRoute = createRoute({ getParentRoute: () => rootRoute, path: '/apply', component: Apply });
const recruiterDashboardRoute = createRoute({ getParentRoute: () => rootRoute, path: '/recruiter/dashboard', component: RecruiterDashboard });
const adminDashboardRoute = createRoute({ getParentRoute: () => rootRoute, path: '/admin/dashboard', component: AdminDashboard });
const adminPanelRoute = createRoute({ getParentRoute: () => rootRoute, path: '/admin/panel', component: AdminPanel });

const routeTree = rootRoute.addChildren([
  homeRoute,
  rolesRoute,
  submitRoute,
  applyRoute,
  recruiterDashboardRoute,
  adminDashboardRoute,
  adminPanelRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

function AppInner() {
  const { activeRole } = useRole();

  if (!activeRole) {
    return <RoleSelector />;
  }

  return <RouterProvider router={router} />;
}

export default function App() {
  return (
    <ThemeProvider>
      <RoleProvider>
        <RolesProvider>
          <CandidatesProvider>
            <RecruitersProvider>
              <ReferralTrackingProvider>
                <AppInner />
              </ReferralTrackingProvider>
            </RecruitersProvider>
          </CandidatesProvider>
        </RolesProvider>
      </RoleProvider>
    </ThemeProvider>
  );
}
