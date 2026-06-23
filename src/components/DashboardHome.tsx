import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { CURRENCY_MAP } from "../types";
import {
  TrendingUp,
  Coins,
  Users,
  CalendarDays,
  Sparkles,
  ArrowUpRight,
  TrendingDown,
  Target,
  FileClock,
  ChevronRight,
  AlertCircle,
  HelpCircle
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, BarChart, Bar, Cell } from "recharts";
import Markdown from "react-markdown";

export default function DashboardHome() {
  const {
    clients,
    projects,
    invoices,
    expenses,
    goals,
    timeLogs,
    insights,
    isGeneratingInsights,
    generateInsights,
    baseCurrency,
    formatCurrency,
    convertValue
  } = useApp();

  const [insightMode, setInsightMode] = useState<"ai" | "local">("ai");

  // Fetch active core counters
  const activeClientsCount = clients.filter((c) => c.status === "Active").length;
  
  // Calculate this month's billing (Paid Invoices from June 2026)
  const monthlyRevenueTotal = invoices
    .filter((inv) => inv.status === "Paid" && inv.issueDate.startsWith("2026-06"))
    .reduce((sum, inv) => sum + convertValue(inv.subtotal, inv.currency, baseCurrency), 0);

  // Outstanding Dues (Pending/Overdue Invoices converted back to BaseCurrency)
  const outstandingPaymentsTotal = invoices
    .filter((inv) => inv.status === "Pending" || inv.status === "Overdue")
    .reduce((sum, inv) => sum + convertValue(inv.total, inv.currency, baseCurrency), 0);

  // Billable log hours this month
  const totalHoursWorked = timeLogs.reduce((sum, log) => sum + log.hours + (log.minutes / 60), 0);

  // Upcoming deadlines count (projects with deadline in next 10 days)
  const deadlinedProjects = projects.filter((p) => {
    if (p.status === "Completed") return false;
    const diff = Math.ceil((new Date(p.deadline).getTime() - new Date("2026-06-22").getTime()) / (1000 * 60 * 60 * 24));
    return diff >= 0 && diff <= 10;
  });

  // Financial Chart details (Monthly Trend)
  const chartData = [
    { name: "Jan", revenue: 95000, expenses: 14500 },
    { name: "Feb", revenue: 110000, expenses: 262000 }, // Laptop purchased
    { name: "Mar", revenue: 165000, expenses: 18000 },
    { name: "Apr", revenue: 130000, expenses: 12000 },
    { name: "May", revenue: 145000, expenses: 16000 },
    { name: "Jun", revenue: monthlyRevenueTotal, expenses: 18400 },
  ].map(item => ({
    ...item,
    revenue: Math.round(convertValue(item.revenue, "INR", baseCurrency)),
    expenses: Math.round(convertValue(item.expenses, "INR", baseCurrency))
  }));

  // Client distribution calculations for charts
  const clientRevenueData = clients
    .filter(c => c.lifetimeRevenue > 0)
    .map(c => ({
      name: c.company,
      revenue: Math.round(convertValue(c.lifetimeRevenue, c.currency, baseCurrency))
    }))
    .sort((a,b) => b.revenue - a.revenue)
    .slice(0, 5);

  // Client distribution colors
  const BAR_COLORS = ["#2563EB", "#8B5CF6", "#10B981", "#F59E0B", "#EF4444"];

  // Calculate Freelance Health Score dynamic coefficients
  const scoreBase = 88;
  const overduePenalty = invoices.filter(inv => inv.status === "Overdue").length * 5;
  const projectSuccessBonus = projects.filter(p => p.status === "Completed").length * 2;
  const healthScore = Math.min(100, Math.max(0, scoreBase - overduePenalty + projectSuccessBonus));

  const getHealthGrade = (score: number) => {
    if (score >= 95) return "A+";
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    return "D";
  };

  return (
    <div className="fade-in space-y-8 pb-12">
      {/* Prime Header Dashboard row */}
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
            Good Evening, Shobhit 👋
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            Welcome back. All core accounts, work sessions, and collection schedules are synced.
          </p>
        </div>

        {/* Sync trigger & Health visualizer */}
        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-zinc-200/80 bg-white px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950 flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs font-semibold text-zinc-800 dark:text-zinc-300">
              Health Score: <span className="font-mono text-blue-600 dark:text-blue-400">{healthScore}% ({getHealthGrade(healthScore)})</span>
            </span>
          </div>

          <button
            onClick={generateInsights}
            disabled={isGeneratingInsights}
            className="flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-semibold shadow-glow transition-all duration-200 disabled:opacity-75 cursor-pointer"
          >
            <Sparkles className={`h-4 w-4 ${isGeneratingInsights ? 'animate-spin' : ''}`} />
            {isGeneratingInsights ? "Recalculating..." : "Regenerate AI Audit"}
          </button>
        </div>
      </div>

      {/* Primary KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Metric 1: Monthly Revenue */}
        <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Monthly Revenue Subtotal</span>
            <div className="rounded-xl bg-blue-50 p-2 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400">
              <Coins className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {formatCurrency(monthlyRevenueTotal, baseCurrency)}
            </h3>
            <p className="text-xs flex items-center gap-1 text-emerald-500 font-medium mt-1.5">
              <TrendingUp className="h-3 w-3" />
              <span>+18.4% vs last month</span>
            </p>
          </div>
        </div>

        {/* Metric 2: Outstanding Payments */}
        <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Outstanding Payments</span>
            <div className="rounded-xl bg-rose-50 p-2 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
              <FileClock className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="font-display text-2xl font-bold text-rose-500">
              {formatCurrency(outstandingPaymentsTotal, baseCurrency)}
            </h3>
            <p className="text-xs flex items-center gap-1 text-zinc-400 font-medium mt-1.5">
              <span>Weighted across 2 invoices</span>
            </p>
          </div>
        </div>

        {/* Metric 3: Active Clients */}
        <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Active Pipeline Clients</span>
            <div className="rounded-xl bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400">
              <Users className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              {activeClientsCount} Clients
            </h3>
            <p className="text-xs flex items-center gap-1 text-zinc-400 font-medium mt-1.5">
              <span>Including 1 active lead prospect</span>
            </p>
          </div>
        </div>

        {/* Metric 4: Upcoming Deadlines */}
        <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Critical Deadlines (10D)</span>
            <div className="rounded-xl bg-amber-50 p-2 text-amber-500 dark:bg-amber-950/40 dark:text-amber-400">
              <CalendarDays className="h-4.5 w-4.5" />
            </div>
          </div>
          <div className="mt-4">
            <h3 className="font-display text-2xl font-bold text-zinc-900 dark:text-zinc-50">
              5 Impending Deadlines
            </h3>
            <p className="text-xs flex items-center gap-1 text-amber-500 font-medium mt-1.5">
              <AlertCircle className="h-3 w-3" />
              <span>Urgent action required on 2 deliverables</span>
            </p>
          </div>
        </div>
      </div>

      {/* Main Grid: Analytical Visualisations & Smart Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Columns: Financial Charts & Goal Rings */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Revenue and Expense Area Chart */}
          <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Financial Performance Tracker</h3>
                <p className="text-xs text-zinc-400 mt-1">Unified reporting converting currencies into your selected theme base.</p>
              </div>
              <div className="flex items-center gap-4 text-xs font-medium">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-600" />
                  <span className="text-zinc-600 dark:text-zinc-400">Revenue</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB] dark:bg-zinc-700" />
                  <span className="text-zinc-600 dark:text-zinc-400">Expenses</span>
                </div>
              </div>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 5, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15}/>
                      <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="name"
                    stroke="#888888"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    dy={10}
                  />
                  <YAxis
                    stroke="#888888"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(v) => `${CURRENCY_MAP[baseCurrency].symbol}${v >= 1000 ? (v / 1000) + 'k' : v}`}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "rgba(18, 18, 18, 0.9)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "12px",
                      color: "#fff",
                      fontSize: "12px"
                    }}
                    formatter={(value: any) => [`${CURRENCY_MAP[baseCurrency].symbol}${Number(value).toLocaleString()}`]}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#2563EB" strokeWidth={2.5} fillOpacity={1} fill="url(#colorRevenue)" />
                  <Area type="monotone" dataKey="expenses" stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 4" fill="transparent" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Goal indicators cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Monthly and annual targets */}
            <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-blue-600" /> Goal Dashboard Tracker
                </span>
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">
                  {Math.round((monthlyRevenueTotal / goals.monthlyRevenueTarget) * 100)}% Reached
                </span>
              </div>
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">Monthly Revenue Goal</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{formatCurrency(monthlyRevenueTotal, baseCurrency)}</span>
                <span className="text-xs text-zinc-400">/ {formatCurrency(goals.monthlyRevenueTarget, baseCurrency)} target</span>
              </div>
              {/* Progress bar */}
              <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 mt-4 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500"
                  style={{ width: `${Math.min(100, (monthlyRevenueTotal / goals.monthlyRevenueTarget) * 100)}%` }}
                />
              </div>
            </div>

            {/* Annual targets */}
            <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                  <Target className="h-4 w-4 text-purple-600" /> Annual Savings Tracker
                </span>
                <span className="text-xs font-bold text-purple-600 dark:text-purple-400">
                  {Math.round((goals.savingsGoal / goals.savingsTarget) * 100)}% Completed
                </span>
              </div>
              <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50">Yearly Savings Goal</p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-xl font-bold text-zinc-900 dark:text-zinc-50">{formatCurrency(goals.savingsGoal, baseCurrency)}</span>
                <span className="text-xs text-zinc-400 font-mono">/ {formatCurrency(goals.savingsTarget, baseCurrency)} spec</span>
              </div>
              {/* Progress bar */}
              <div className="h-2 w-full rounded-full bg-zinc-100 dark:bg-zinc-800 mt-4 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-purple-600 to-pink-600 transition-all duration-500"
                  style={{ width: `${Math.min(100, (goals.savingsGoal / goals.savingsTarget) * 100)}%` }}
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right 1 Column: Smart AI Insights Frame */}
        <div className="space-y-6">
          <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-6">
                <div className="flex items-center gap-2">
                  <div className="rounded-xl bg-purple-50 p-1.5 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                  <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">🧠 Smart AI Insights</h3>
                </div>
              </div>

              {isGeneratingInsights ? (
                <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="relative flex h-14 w-14 items-center justify-center">
                    <div className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-20" />
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-purple-500 border-t-transparent" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">Re-analyzing cash flow ratios</p>
                    <p className="text-xs text-zinc-400 mt-1">Gemini model auditing client concentration metrics and invoice velocity...</p>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed max-h-[460px] overflow-y-auto pr-1 markdown-body prose prose-zinc dark:prose-invert">
                  <Markdown>{insights}</Markdown>
                </div>
              )}
            </div>

            {/* AI Warning reminder */}
            <div className="mt-6 rounded-xl bg-zinc-50 p-3.5 dark:bg-zinc-900/30 flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
              <p className="text-[10px] text-zinc-400 leading-normal">
                These strategic metrics are recomputed instantly by feeding your current worklogs & clients database to a secure instance of Gemini 3.5.
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* Secondary Bottom Row: Clients Distribution Chart & Upcoming Deliverables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Client Revenue Distribution Chart */}
        <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark">
          <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Top Clients by Lifetime Dues</h3>
          <p className="text-xs text-zinc-400 mb-6">Lifetime billing totals converted back into your native viewing currency.</p>
          
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={clientRevenueData} layout="vertical" margin={{ top: 0, right: 30, left: 10, bottom: 0 }}>
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" stroke="#888888" fontSize={11} tickLine={false} axisLine={false} width={120} />
                <Tooltip
                  contentStyle={{
                    background: "rgba(18, 18, 18, 0.9)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: "12px",
                    color: "#fff",
                    fontSize: "12px"
                  }}
                  formatter={(value: any) => [`${CURRENCY_MAP[baseCurrency].symbol}${value.toLocaleString()}`]}
                />
                <Bar dataKey="revenue" radius={[0, 8, 8, 0]} barSize={16}>
                  {clientRevenueData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Immediate Agenda Checklist (Deadlines) */}
        <div className="rounded-3xl border border-zinc-200/50 bg-white/60 p-6 shadow-premium backdrop-blur-md dark:border-white/10 dark:bg-white/[0.03] dark:shadow-premium-dark flex flex-col justify-between">
          <div>
            <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Immediate Project Deadlines</h3>
            <p className="text-xs text-zinc-400 mb-6">Outstanding deliverables scheduled for delivery inside the next 10 days.</p>

            <div className="space-y-4">
              {deadlinedProjects.length === 0 ? (
                <p className="text-xs text-zinc-500 py-4">No pressing milestones scheduled. Excellent job pace.</p>
              ) : (
                deadlinedProjects.map((proj) => {
                  const daysLeft = Math.ceil((new Date(proj.deadline).getTime() - new Date("2026-06-22").getTime()) / (1000 * 60 * 60 * 24));
                  return (
                    <div key={proj.id} className="flex items-center justify-between p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/35 border border-zinc-100/40 dark:border-zinc-900/60 transition-colors">
                      <div className="flex items-center gap-3">
                        <div className={`h-2 w-2 rounded-full ${daysLeft <= 3 ? 'bg-rose-500' : daysLeft <= 6 ? 'bg-amber-400' : 'bg-blue-500'}`} />
                        <div>
                          <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">{proj.name}</p>
                          <p className="text-[10px] text-zinc-400 mt-0.5">{proj.clientName} • Due {proj.deadline}</p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-md ${
                        daysLeft <= 3 
                          ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400' 
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                      }`}>
                        {daysLeft === 0 ? "Today" : `${daysLeft} days left`}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-zinc-100/60 dark:border-zinc-900/60 text-center">
            <span className="text-[10px] text-zinc-400">All dates reference active local calendar system (UTC+5:30)</span>
          </div>
        </div>

      </div>

    </div>
  );
}
