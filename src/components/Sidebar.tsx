import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  ReceiptText,
  Timer,
  FolderArchive,
  Settings,
  Sun,
  Moon,
  Bell,
  RefreshCw,
  X,
  Sparkles,
  Building2,
  CalendarDays
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Sidebar({ currentTab, setCurrentTab, darkMode, setDarkMode }: SidebarProps) {
  const { notifications, markNotificationRead, clearNotification, resetDatabase, baseCurrency, setBaseCurrency } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "clients", label: "Clients CRM", icon: Users },
    { id: "projects", label: "Projects Board", icon: FolderKanban },
    { id: "invoices", label: "Invoices Ledger", icon: ReceiptText },
    { id: "timer", label: "Time Tracking", icon: Timer },
    { id: "vault", label: "Document Vault", icon: FolderArchive },
    { id: "settings", label: "System Config", icon: Settings },
  ];

  const handleNotificationClick = (n: any) => {
    markNotificationRead(n.id);
    if (n.actionUrl) {
      const tab = n.actionUrl.replace("/", "");
      if (menuItems.some(i => i.id === tab)) {
        setCurrentTab(tab);
      }
    }
    setShowNotifications(false);
  };

  return (
    <>
      {/* Sidebar Layout */}
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-[#E2E8F0]/60 bg-white/70 backdrop-blur-xl transition-colors duration-300 dark:border-white/5 dark:bg-black/20 max-md:hidden">
        {/* Brand Header */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-[#F1F5F9]/60 dark:border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-display font-bold shadow-glow-emerald italic">
              <span>F</span>
              <div className="absolute inset-0 rounded-xl bg-white/20 animate-pulse duration-300 pointer-events-none" />
            </div>
            <span className="font-display text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
              Freelance<span className="text-blue-500">OS</span>
            </span>
          </div>
          <span className="rounded-md bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-mono font-medium text-blue-600 dark:text-blue-400">
            v1.2
          </span>
        </div>

        {/* Menu Navigation */}
        <nav className="flex-1 space-y-1.5 px-4 py-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`group flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 border ${
                  isActive
                    ? "bg-[#F3F4F6]/50 border-zinc-200/50 text-blue-600 dark:bg-white/[0.04] dark:border-white/10 dark:text-blue-400 shadow-sm"
                    : "border-transparent text-zinc-500 hover:bg-[#F8FAFC]/50 hover:text-zinc-900 dark:text-slate-400 dark:hover:bg-white/[0.02] dark:hover:text-slate-100"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-105 ${
                      isActive ? "text-blue-600 dark:text-blue-400" : "text-zinc-400 dark:text-slate-500"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.id === "timer" && (
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Global Control Footer */}
        <div className="p-4 border-t border-[#F1F5F9]/60 dark:border-white/5 space-y-4">
          {/* Quick Stats Grid */}
          <div className="flex items-center justify-between rounded-xl bg-zinc-50/50 p-3 dark:bg-white/[0.02] border border-transparent dark:border-white/5">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-xs font-medium text-zinc-600 dark:text-slate-400">Workspace Live</span>
            </div>
            <button
              onClick={() => setShowNotifications(true)}
              className="relative p-1 text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200"
            >
              <Bell className="h-4.5 w-4.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white leading-none">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>

          {/* User Section & Mode Toggle */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 rounded-full overflow-hidden border border-zinc-200 dark:border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80"
                  alt="Shobhit"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">Shobhit Poddar</p>
                <button 
                  onClick={resetDatabase}
                  className="text-[10px] flex items-center gap-1 text-zinc-400 hover:text-[#EF4444] transition-colors leading-none mt-0.5"
                >
                  <RefreshCw className="h-2.5 w-2.5" /> Reinit Demo
                </button>
              </div>
            </div>

            <button
              id="theme-toggler"
              onClick={() => setDarkMode(!darkMode)}
              className="rounded-xl border border-zinc-200 p-2 text-zinc-500 hover:bg-[#F3F4F6]/50 dark:border-white/10 dark:bg-white/[0.02] dark:text-zinc-400 dark:hover:bg-white/[0.06]"
            >
              {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </aside>

      {/* Notifications Drawer Component */}
      <AnimatePresence>
        {showNotifications && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.3 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowNotifications(false)}
              className="fixed inset-0 z-30 bg-black"
            />

            {/* Slider Sheet */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed inset-y-0 right-0 z-40 w-96 border-l border-zinc-200 bg-white/90 backdrop-blur-xl shadow-2xl dark:border-white/5 dark:bg-black/40 flex flex-col"
            >
              <div className="flex h-16 items-center justify-between px-6 border-b border-zinc-100 dark:border-white/5">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Operational Alerts</h3>
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Alerts Content */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {notifications.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-48 text-center px-4">
                    <Bell className="h-8 w-8 text-zinc-300 dark:text-zinc-700 mb-2" />
                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">All caught up!</p>
                    <p className="text-xs text-zinc-400">We'll alert you of outstanding billing & deliverables.</p>
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`relative rounded-xl p-4 border transition-all ${
                        n.isRead
                          ? "bg-white border-zinc-100 dark:bg-zinc-900/30 dark:border-zinc-900"
                          : "bg-blue-50/40 border-blue-100/60 dark:bg-blue-950/10 dark:border-blue-950/30"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 cursor-pointer" onClick={() => handleNotificationClick(n)}>
                          <h4 className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">{n.title}</h4>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 leading-relaxed">{n.description}</p>
                          <span className="inline-block rounded-md bg-zinc-100 px-1.5 py-0.5 text-[9px] font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 mt-2.5">
                            {n.timeLeft}
                          </span>
                        </div>
                        <button
                          onClick={() => clearNotification(n.id)}
                          className="text-zinc-300 hover:text-[#EF4444] dark:text-zinc-700"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </div>
                      {!n.isRead && (
                        <span className="absolute top-4 right-4 h-1.5 w-1.5 rounded-full bg-blue-600" />
                      )}
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
