import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Menu, X, Home, ShieldCheck } from 'lucide-react';
import Logo from './Logo';
import Badge from './Badge';
import { useAuth } from '../../context/AuthContext';
import { ROLE_LABELS } from '../../data/mockData';

export default function DashboardLayout({
  tabs,
  activeTab,
  onTabChange,
  roleLabel,
  children,
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const mainScrollRef = useRef(null);
  const { currentUser, logout, quickLoginByRole } = useAuth();
  const navigate = useNavigate();

  // Prevent body from scrolling independently while a dashboard is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Update browser tab title dynamically for the active dashboard & section
  useEffect(() => {
    const activeTabLabel = tabs.find((t) => t.id === activeTab)?.label;
    document.title = activeTabLabel
      ? `${activeTabLabel} | ${roleLabel} Dashboard — TALVEXIS`
      : `${roleLabel} Dashboard — TALVEXIS`;
  }, [activeTab, roleLabel, tabs]);

  // Reset main content scroll position when switching dashboard tabs
  useEffect(() => {
    if (mainScrollRef.current) {
      mainScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleSwitchRole = (role) => {
    quickLoginByRole(role);
    navigate(`/dashboard/${role}`);
  };

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:flex lg:h-screen lg:w-64 lg:shrink-0 lg:flex-col border-r border-navy-900 bg-navy-900 text-white">
        <div className="shrink-0 border-b border-navy-800 px-5 py-5">
          <Link to="/">
            <Logo light />
          </Link>
        </div>

        <div className="shrink-0 border-b border-navy-800 px-4 py-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300">
            TALVEXIS Workspace
          </p>
          <p className="mt-1 text-sm font-bold text-white">{roleLabel} Dashboard</p>
          <p className="mt-0.5 truncate text-xs text-slate-300">{currentUser?.name}</p>
        </div>

        <nav className="flex-1 min-h-0 space-y-1 overflow-y-auto px-3 py-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition ${
                  isActive
                    ? 'bg-white text-navy-900 shadow-sm font-semibold border-l-4 border-teal-500'
                    : 'text-slate-200 hover:bg-navy-800 hover:text-white'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-teal-600' : ''}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="shrink-0 border-t border-navy-800 p-4 space-y-2">
          <Link
            to="/"
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-300 hover:bg-navy-800 hover:text-white"
          >
            <Home className="h-4 w-4 text-teal-400" />
            Back to Home
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-rose-200 hover:bg-navy-800 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-navy-950/60"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 flex h-screen w-64 flex-col bg-navy-900 text-white">
            <div className="shrink-0 flex items-center justify-between border-b border-navy-800 px-5 py-4">
              <Logo light />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-lg p-1 text-slate-300 hover:bg-navy-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 min-h-0 space-y-1 overflow-y-auto px-3 py-4">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      onTabChange(tab.id);
                      setSidebarOpen(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium ${
                      isActive
                        ? 'bg-white text-navy-900 font-semibold border-l-4 border-teal-500'
                        : 'text-slate-200 hover:bg-navy-800'
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${isActive ? 'text-teal-600' : ''}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
            <div className="shrink-0 border-t border-navy-800 p-4 space-y-2">
              <Link
                to="/"
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-slate-300 hover:bg-navy-800"
              >
                <Home className="h-4 w-4 text-teal-400" />
                Back to Home
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs text-rose-200 hover:bg-navy-800"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Independently Scrollable Main Content Area */}
      <div
        ref={mainScrollRef}
        className="flex min-w-0 flex-1 flex-col h-screen overflow-y-auto lg:ml-64"
      >
        <header className="sticky top-0 z-20 shrink-0 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold text-navy-900 sm:text-lg">
                  {tabs.find((t) => t.id === activeTab)?.label || `${roleLabel} Dashboard`}
                </h1>
                <Badge variant="teal">{roleLabel}</Badge>
                {currentUser?.role === 'industry' && (
                  <Badge variant={currentUser?.verified ? 'green' : 'amber'}>
                    <ShieldCheck className="h-3 w-3" />
                    {currentUser?.verified ? 'Verified Partner' : 'Pending Verification'}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-slate-500">
                {currentUser?.organization} • {currentUser?.email}
              </p>
            </div>
          </div>

          {/* Quick Demo Role Switcher */}
          <div className="flex items-center gap-2">
            <label htmlFor="demo-role-switch" className="hidden text-xs font-medium text-slate-500 sm:inline">
              Demo Switch:
            </label>
            <select
              id="demo-role-switch"
              value={currentUser?.role || 'student'}
              onChange={(e) => handleSwitchRole(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-navy-900 focus:border-teal-600 focus:outline-none"
            >
              {Object.entries(ROLE_LABELS).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 animate-fade-in">{children}</main>
      </div>
    </div>
  );
}
