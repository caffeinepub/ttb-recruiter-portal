import React, { useState } from 'react';
import { useRouter, useRouterState } from '@tanstack/react-router';
import { useRole } from '../contexts/RoleContext';
import { Briefcase, Menu, X, LayoutDashboard, Users, FileText, LogOut, Shield } from 'lucide-react';

export default function Navigation() {
  const router = useRouter();
  const { activeRole, currentRecruiterName, logout } = useRole();
  const [mobileOpen, setMobileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const isActive = (path: string) => currentPath === path;

  const navigate = (path: string) => {
    router.navigate({ to: path as '/' });
    setMobileOpen(false);
  };

  const recruiterLinks = [
    { to: '/', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
    { to: '/roles', label: 'Open Roles', icon: <Briefcase className="w-4 h-4" /> },
    { to: '/submit', label: 'Submit Candidate', icon: <Users className="w-4 h-4" /> },
    { to: '/recruiter/dashboard', label: 'My Dashboard', icon: <FileText className="w-4 h-4" /> },
  ];

  const adminLinks = [
    { to: '/', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
    { to: '/roles', label: 'Open Roles', icon: <Briefcase className="w-4 h-4" /> },
    { to: '/admin/dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
    { to: '/admin/panel', label: 'Manage Roles', icon: <FileText className="w-4 h-4" /> },
  ];

  const navLinks = activeRole === 'Admin' ? adminLinks : recruiterLinks;

  return (
    <nav className="sticky top-0 z-50 bg-navy-900 border-b border-white/10 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button onClick={() => navigate('/')} className="flex items-center gap-3 group">
            <div className="w-9 h-9 bg-teal-500 rounded-xl flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
              <Briefcase className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-heading text-white font-bold text-lg leading-none">TalentHubHire</span>
              <span className="block text-teal-400 text-xs font-medium tracking-wider">TTB</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.to}
                onClick={() => navigate(link.to)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  isActive(link.to)
                    ? 'bg-teal-500/20 text-teal-400'
                    : 'text-navy-200 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.icon}
                {link.label}
              </button>
            ))}
          </div>

          {/* User Info & Logout */}
          <div className="hidden md:flex items-center gap-3">
            <div className="flex items-center gap-2 bg-white/5 rounded-lg px-3 py-2">
              {activeRole === 'Admin' ? (
                <Shield className="w-4 h-4 text-gold-400" />
              ) : (
                <div className="w-6 h-6 bg-teal-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                  {currentRecruiterName?.split(' ').map(n => n[0]).join('') || 'R'}
                </div>
              )}
              <span className="text-white text-sm font-medium">{currentRecruiterName}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                activeRole === 'Admin' ? 'bg-gold-400/20 text-gold-400' : 'bg-teal-500/20 text-teal-400'
              }`}>
                {activeRole}
              </span>
            </div>
            <button
              onClick={logout}
              className="flex items-center gap-2 text-navy-300 hover:text-white hover:bg-white/5 px-3 py-2 rounded-lg text-sm transition-all duration-200"
            >
              <LogOut className="w-4 h-4" />
              Switch Role
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-navy-900 border-t border-white/10 px-4 py-4 space-y-2 animate-slide-up">
          {navLinks.map(link => (
            <button
              key={link.to}
              onClick={() => navigate(link.to)}
              className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                isActive(link.to)
                  ? 'bg-teal-500/20 text-teal-400'
                  : 'text-navy-200 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.icon}
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-white/10">
            <div className="flex items-center gap-2 px-4 py-2 text-sm text-navy-300">
              <span>{currentRecruiterName}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                activeRole === 'Admin' ? 'bg-gold-400/20 text-gold-400' : 'bg-teal-500/20 text-teal-400'
              }`}>{activeRole}</span>
            </div>
            <button
              onClick={() => { logout(); setMobileOpen(false); }}
              className="flex items-center gap-2 w-full px-4 py-3 text-sm text-navy-300 hover:text-white hover:bg-white/5 rounded-xl transition-all"
            >
              <LogOut className="w-4 h-4" />
              Switch Role
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
