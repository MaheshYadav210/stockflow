import React, { useState } from 'react';
import { Menu, CheckCircle2, AlertCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import { useProducts } from '../context/ProductContext';
import { useAuth } from '../context/AuthContext';

export default function AppLayout({ children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { notification, dismissNotification } = useProducts();
  const { user } = useAuth();

  return (
    <div className="min-h-screen flex bg-[#f3f4ef] font-sans text-[#1d261f]">
      {/* Sidebar Navigation */}
      <Sidebar
        isOpen={mobileSidebarOpen}
        onClose={() => setMobileSidebarOpen(false)}
      />

      {/* Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Minimal Bar */}
        <header className="h-16 bg-[#f3f4ef]/95 backdrop-blur px-6 md:px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden p-1.5 text-zinc-500 hover:text-zinc-800 rounded hover:bg-zinc-100"
              aria-label="Open navigation menu"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white text-[#27332b] border border-[#dde0d6] shadow-[0_1px_2px_rgba(23,33,29,0.04)]">
                  {user?.organization_name || 'StockFlow Organization'}
                </span>
                <span className="hidden sm:inline text-xs text-zinc-400">
                  {user?.email}
                </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex text-[11px] text-[#7c847d] font-mono">SYSTEM · 0.1</span>
          </div>
        </header>

        {/* Global Notification Toast (if active) */}
        {notification && (
          <div className="mx-6 mt-4 p-3 bg-white border border-zinc-200 rounded-md shadow-sm flex items-center justify-between text-xs animate-in fade-in-0 duration-150">
            <div className="flex items-center gap-2 text-zinc-800">
              {notification.type === 'error' ? (
                <AlertCircle className="w-4 h-4 text-rose-500" />
              ) : (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              )}
              <span>{notification.message}</span>
            </div>
            <button
              onClick={dismissNotification}
              className="text-zinc-400 hover:text-zinc-600 text-xs px-1"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 p-6 md:p-8">
          <div className="max-w-6xl mx-auto space-y-6">{children}</div>
        </main>
      </div>
    </div>
  );
}
