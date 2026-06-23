import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { CurrencyCode } from "../types";
import {
  Settings,
  Target,
  Coins,
  ShieldAlert,
  User,
  Heart,
  HelpCircle,
  FileText,
  ToggleLeft
} from "lucide-react";

export default function SettingsPanel() {
  const {
    baseCurrency,
    setBaseCurrency,
    goals,
    updateGoals,
    formatCurrency
  } = useApp();

  const [monthlyTarget, setMonthlyTarget] = useState(goals.monthlyRevenueTarget);
  const [annualSavings, setAnnualSavings] = useState(goals.savingsTarget);
  const [profileName, setProfileName] = useState("Shobhit Poddar");
  const [profileEmail, setProfileEmail] = useState("shobhit@pod.design");
  
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleUpdateGoals = (e: React.FormEvent) => {
    e.preventDefault();
    updateGoals({
      monthlyRevenueTarget: Number(monthlyTarget),
      savingsTarget: Number(annualSavings)
    });
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
    }, 2000);
  };

  return (
    <div className="fade-in max-w-2xl space-y-6">
      
      {/* Top action row */}
      <div className="border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">System Configuration</h1>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Configure active display multi-currency maps, update billing revenue targets, and oversee profile metadata links.</p>
      </div>

      {/* Primary goal update form */}
      <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
        <div className="flex items-center gap-2 mb-4">
          <Target className="h-4.5 w-4.5 text-blue-600" />
          <h3 className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-50">Operational Financial Targets</h3>
        </div>
        <p className="text-xs text-zinc-400 mb-6">Updating these targets instantly recalculates the circular progress velocity bars on the executive dashboard.</p>

        <form onSubmit={handleUpdateGoals} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Monthly Billing Target</label>
              <input
                type="number"
                required
                value={monthlyTarget}
                onChange={(e) => setMonthlyTarget(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Yearly Savings Target</label>
              <input
                type="number"
                required
                value={annualSavings}
                onChange={(e) => setAnnualSavings(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 text-xs">
            <span className="text-zinc-400">Values are shown in your active multi-currency base.</span>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer shadow-glow"
            >
              Update Targets
            </button>
          </div>

          {savedSuccess && (
            <p className="text-xs font-semibold text-emerald-500 text-right">Targets updated successfully!</p>
          )}
        </form>
      </div>

      {/* Base Multi-currency conversion maps triggers */}
      <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
        <div className="flex items-center gap-2 mb-4">
          <Coins className="h-4.5 w-4.5 text-emerald-500" />
          <h3 className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-50">Unified Multi-Currency Anchor</h3>
        </div>
        <p className="text-xs text-zinc-400 mb-6">Select your primary viewing currency. This automatically recalculates your dashboard metrics and visual charts across different contract currencies (USD, AED, EUR, etc.) in real time.</p>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3.5">
          {[
            { id: "INR", label: "Indian Rupee", symbol: "₹" },
            { id: "USD", label: "US Dollar", symbol: "$" },
            { id: "EUR", label: "Euro Area", symbol: "€" },
            { id: "AED", label: "Emirati Dirham", symbol: "د.إ" },
            { id: "GBP", label: "British Pound", symbol: "£" }
          ].map((curr) => (
            <button
              key={curr.id}
              onClick={() => setBaseCurrency(curr.id as CurrencyCode)}
              className={`rounded-xl border p-3 text-center cursor-pointer transition-all ${
                baseCurrency === curr.id
                  ? "border-blue-600 bg-blue-50/20 text-blue-600 dark:border-blue-500 dark:bg-blue-950/20 dark:text-blue-400 font-bold"
                  : "border-zinc-100 bg-zinc-50 hover:bg-zinc-100/50 dark:border-zinc-900 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-400"
              }`}
            >
              <span className="block text-sm font-mono">{curr.symbol}</span>
              <span className="block text-[10px] mt-1 font-semibold uppercase">{curr.id}</span>
            </button>
          ))}
        </div>
      </div>

      {/* User profile parameters override */}
      <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
        <div className="flex items-center gap-2 mb-4">
          <User className="h-4.5 w-4.5 text-purple-600" />
          <h3 className="font-display font-semibold text-sm text-zinc-900 dark:text-zinc-50">Merchant Profile Details</h3>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Contract representative name</label>
              <input
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Registered support email</label>
              <input
                type="email"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Sandbox disclaimer */}
      <div className="rounded-xl border border-dashed border-zinc-200 p-4 dark:border-zinc-900 bg-zinc-50/20">
        <p className="text-[10px] text-zinc-400 leading-relaxed font-semibold flex items-center gap-1.5">
          <ShieldAlert className="h-4 w-4 text-zinc-400" /> Security sandbox disclaimer
        </p>
        <p className="text-[10px] text-zinc-400 mt-1 leading-normal">
          All settings parameters are anchored safely into browser `localStorage` matrices. No telemetry or log parameters are leaked.
        </p>
      </div>

    </div>
  );
}
