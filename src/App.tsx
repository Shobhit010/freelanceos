import React, { useState, useEffect } from "react";
import { AppProvider } from "./context/AppContext";
import Sidebar from "./components/Sidebar";
import DashboardHome from "./components/DashboardHome";
import ClientsCRM from "./components/ClientsCRM";
import ProjectsKanban from "./components/ProjectsKanban";
import InvoicesLedger from "./components/InvoicesLedger";
import TimeTracker from "./components/TimeTracker";
import DocumentVault from "./components/DocumentVault";
import SettingsPanel from "./components/SettingsPanel";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  ReceiptText,
  Timer,
  FolderArchive,
  Settings,
  Menu,
  Sun,
  Moon,
  Home
} from "lucide-react";

function MainAppContent() {
  const [currentTab, setCurrentTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark" || 
      (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches);
  });

  // Keep HTML class in sync with dark mode state
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  // Route selector matching active tab
  const renderActiveView = () => {
    switch (currentTab) {
      case "dashboard":
        return <DashboardHome />;
      case "clients":
        return <ClientsCRM />;
      case "projects":
        return <ProjectsKanban />;
      case "invoices":
        return <InvoicesLedger />;
      case "timer":
        return <TimeTracker />;
      case "vault":
        return <DocumentVault />;
      case "settings":
        return <SettingsPanel />;
      default:
        return <DashboardHome />;
    }
  };

  // Mobile Bottom Navigation menu configs
  const mobileMenuItems = [
    { id: "dashboard", label: "Overview", icon: LayoutDashboard },
    { id: "clients", label: "Clients", icon: Users },
    { id: "projects", label: "Boards", icon: FolderKanban },
    { id: "invoices", label: "Ledgers", icon: ReceiptText },
    { id: "timer", label: "Stopwatch", icon: Timer }
  ];

  return (
    <div className="min-h-screen bg-[#fafafa] text-zinc-800 transition-colors duration-300 dark:bg-[#050505] dark:text-slate-100 relative overflow-hidden" style={darkMode ? { backgroundImage: "radial-gradient(circle at 0% 0%, #1a1b3a 0%, transparent 40%), radial-gradient(circle at 100% 100%, #132a22 0%, transparent 40%)", backgroundAttachment: "fixed" } : {}}>
      
      {/* Sidebar Component */}
      <Sidebar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Area */}
      <div className="md:pl-64 min-h-screen flex flex-col justify-between">
        
        {/* Mobile Header indicator */}
        <header className="flex h-14 items-center justify-between border-b border-zinc-200/50 bg-white/70 backdrop-blur-md px-5 dark:border-white/5 dark:bg-black/20 md:hidden sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-600 text-white font-display text-xs font-bold shadow-lg shadow-blue-500/20 italic">
              <span>F</span>
            </div>
            <span className="font-display font-bold text-zinc-900 dark:text-zinc-50 text-sm">
              FreelanceOS
            </span>
          </div>

          {/* Quick theme action for mobile */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-lg p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </header>

        {/* Dynamic Route viewport container */}
        <main className="flex-1 px-4 py-6 md:p-8 max-w-7xl w-full mx-auto pb-24 md:pb-8">
          {renderActiveView()}
        </main>

        {/* Mobile bottom bar menu: meets Stripe Dashboard/Linear specification */}
        <nav className="fixed bottom-0 left-0 right-0 z-10 border-t border-zinc-250/50 bg-white/80 backdrop-blur-md dark:border-white/5 dark:bg-black/30 flex justify-around md:hidden px-2 py-2">
          {mobileMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`flex flex-col items-center gap-1 py-1 px-3.5 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-zinc-400 hover:text-zinc-800"
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
                <span className="text-[9px] font-medium tracking-tight">{item.label}</span>
              </button>
            );
          })}
          
          {/* Settings mobile entry */}
          <button
            onClick={() => setCurrentTab("settings")}
            className={`flex flex-col items-center gap-1 py-1 px-3.5 rounded-xl cursor-pointer ${
              currentTab === "settings" ? "text-blue-600 dark:text-blue-400" : "text-zinc-400"
            }`}
          >
            <Settings className="h-4.5 w-4.5" />
            <span className="text-[9px] font-medium tracking-tight">Config</span>
          </button>
        </nav>

      </div>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
