import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Settings,
  LogOut,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ isOpen, onClose }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  const navItems = [
    { name: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { name: 'Products', to: '/products', icon: Package },
    { name: 'Settings', to: '/settings', icon: Settings },
  ];

  // Derive initial from email or organization name
  const userInitial = user?.email
    ? user.email[0].toUpperCase()
    : user?.organization_name
      ? user.organization_name[0].toUpperCase()
      : 'U';

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#17221d] text-white">
      {/* Brand / Logo */}
      <div className="h-16 px-5 flex items-center justify-between">
        <NavLink to="/dashboard" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-[10px] bg-[#bdd35a] flex items-center justify-center text-[#17221d] font-mono text-xs font-black tracking-wider shadow-[0_5px_16px_rgba(189,211,90,0.14)] transition-transform group-hover:rotate-3">
            SF
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm tracking-tight text-white">
              StockFlow
            </span>
          </div>
        </NavLink>

        {/* Mobile close button */}
        {onClose && (
          <button
            onClick={onClose}
            className="md:hidden p-1 text-zinc-400 hover:text-zinc-600 rounded"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-3 space-y-0.5">
        <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#7f9487]">
          Management
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md transition-colors ${isActive
                  ? 'bg-[#2b3a32] text-[#edf5d0] shadow-[inset_3px_0_0_#bdd35a]'
                  : 'text-[#aab7af] hover:text-white hover:bg-[#202e27]'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* User Profile & Logout Area */}
      <div className="p-3 border-t border-white/8">
        <div className="flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-[#202e27] transition-colors">
          <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-8 h-8 rounded-full bg-[#b8cba1] text-[#17221d] flex items-center justify-center text-xs font-bold shrink-0">
                {userInitial}
              </div>
              <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-white truncate" title={user?.email}>
                    {user?.email || 'Authenticated User'}
                  </p>
                    <p className="text-[11px] text-[#82958a] truncate" title={user?.organization_name}>
                      {user?.organization_name || 'Organization'}
                    </p>
                  </div>
              </div>

              <button
                onClick={handleLogout}
                title="Log out"
                className="p-1.5 text-[#82958a] hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                aria-label="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
        );

        return (
        <>
          {/* Desktop Static Sidebar */}
          <aside className="hidden md:block w-56 shrink-0 h-screen sticky top-0">
            {sidebarContent}
          </aside>

          {/* Mobile Drawer */}
          {isOpen && (
            <div className="fixed inset-0 z-50 md:hidden flex">
              <div
                className="fixed inset-0 bg-zinc-900/40 backdrop-blur-[1px]"
                onClick={onClose}
              />
              <div className="relative w-64 max-w-[80vw] h-full z-10 animate-in slide-in-from-left duration-150">
                {sidebarContent}
              </div>
            </div>
          )}
        </>
        );
}
