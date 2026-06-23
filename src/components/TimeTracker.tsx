import React, { useState, useEffect, useRef } from "react";
import { useApp } from "../context/AppContext";
import { CurrencyCode } from "../types";
import {
  Play,
  Pause,
  RotateCcw,
  Plus,
  Clock,
  Briefcase,
  ToggleLeft,
  X,
  Trash2,
  Calendar,
  AlertCircle,
  HelpCircle
} from "lucide-react";
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from "recharts";

export default function TimeTracker() {
  const {
    timeLogs,
    projects,
    clients,
    addTimeLog,
    deleteTimeLog,
    baseCurrency,
    formatCurrency
  } = useApp();

  // Stopwatch timer states
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Modal Logger states
  const [showLogModal, setShowLogModal] = useState(false);
  const [logDesc, setLogDesc] = useState("");
  const [logProject, setLogProject] = useState("");
  const [isBillableLog, setIsBillableLog] = useState(true);
  const [hourlyRate, setHourlyRate] = useState(100);

  // Manual Logger form state
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualProjId, setManualProjId] = useState("");
  const [manualDesc, setManualDesc] = useState("");
  const [manualHours, setManualHours] = useState(1);
  const [manualMins, setManualMins] = useState(0);
  const [manualIsBillable, setManualIsBillable] = useState(true);

  // Automatic running timer ticker
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setElapsedSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  const handleStartTimer = () => setIsRunning(true);
  const handlePauseTimer = () => setIsRunning(false);
  const handleResetTimer = () => {
    setIsRunning(false);
    setElapsedSeconds(0);
  };

  const handleOpenLogModal = () => {
    setIsRunning(false);
    setShowLogModal(true);
  };

  const handleSaveTimerLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logDesc.trim()) return;

    let prjName = "";
    let cliId = "";
    let cliName = "";

    if (logProject) {
      const selectedProj = projects.find((p) => p.id === logProject);
      if (selectedProj) {
        prjName = selectedProj.name;
        cliId = selectedProj.clientId;
        cliName = selectedProj.clientName;
      }
    }

    const hrs = Math.floor(elapsedSeconds / 3600);
    const mins = Math.floor((elapsedSeconds % 3600) / 60);

    addTimeLog({
      description: logDesc.trim(),
      hours: hrs,
      minutes: Math.max(1, mins), // Ensure at least 1 min is logged for mock tracking
      isBillable: isBillableLog,
      projectId: logProject || undefined,
      projectName: prjName || undefined,
      clientId: cliId || undefined,
      clientName: cliName || undefined,
      hourlyRate: isBillableLog ? hourlyRate : 0
    });

    // Reset stopwatch & form state
    setShowLogModal(false);
    setElapsedSeconds(0);
    setLogDesc("");
    setLogProject("");
    setIsBillableLog(true);
  };

  const handleSaveManualLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualDesc.trim()) return;

    let prjName = "";
    let cliId = "";
    let cliName = "";

    if (manualProjId) {
      const selectedProj = projects.find((p) => p.id === manualProjId);
      if (selectedProj) {
        prjName = selectedProj.name;
        cliId = selectedProj.clientId;
        cliName = selectedProj.clientName;
      }
    }

    addTimeLog({
      description: manualDesc.trim(),
      hours: Number(manualHours),
      minutes: Number(manualMins),
      isBillable: manualIsBillable,
      projectId: manualProjId || undefined,
      projectName: prjName || undefined,
      clientId: cliId || undefined,
      clientName: cliName || undefined,
      hourlyRate: manualIsBillable ? 100 : 0
    });

    setShowManualForm(false);
    setManualProjId("");
    setManualDesc("");
    setManualHours(1);
    setManualMins(0);
    setManualIsBillable(true);
  };

  // Convert seconds elapsed back to visual string (HH:MM:SS)
  const formatTimerString = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Aggregate stats: billable vs non-billable splits for Recharts
  const loggedBillableMins = timeLogs
    .filter(log => log.isBillable)
    .reduce((sum, log) => sum + log.hours * 60 + log.minutes, 0);

  const loggedInternalMins = timeLogs
    .filter(log => !log.isBillable)
    .reduce((sum, log) => sum + log.hours * 60 + log.minutes, 0);

  const totalHoursWorked = (loggedBillableMins + loggedInternalMins) / 60;

  const pieData = [
    { name: "Billable client hours", value: Math.round((loggedBillableMins / 60) * 10) / 10 },
    { name: "Non-billable system logs", value: Math.round((loggedInternalMins / 60) * 10) / 10 },
  ];

  const PIE_COLORS = ["#2563EB", "#94A3B8"];

  return (
    <div className="fade-in space-y-6">
      
      {/* Prime action row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Operational Time Tracking</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Start stopwatch sessions, create manual retrospect worklogs, audit billable allocations and fill client timesheets.</p>
        </div>
        <button
          onClick={() => setShowManualForm(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 text-zinc-700 dark:border-zinc-800 dark:text-zinc-350 dark:hover:bg-zinc-900 text-xs font-semibold cursor-pointer transition-all"
        >
          <Plus className="h-4 w-4" />
          Retrospect Log Entry
        </button>
      </div>

      {/* Main Double Grid: stopwatch + visual breakdown analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Stopwatch card layout */}
        <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-premium dark:border-zinc-900 dark:bg-zinc-950 flex flex-col justify-between block relative">
          
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-zinc-450 uppercase tracking-widest flex items-center gap-1.5 leading-none">
              <Clock className="h-4 w-4 text-emerald-500 shrink-0" /> Focus-session stopwatch
            </span>
            {isRunning && (
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
            )}
          </div>

          {/* Large running counter */}
          <div className="py-12 text-center">
            <p className="font-mono text-4xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
              {formatTimerString(elapsedSeconds)}
            </p>
            <p className="text-[10px] text-zinc-400 font-medium mt-2">Active billable work log pipeline</p>
          </div>

          {/* Stopwatch Controls */}
          <div className="flex justify-center items-center gap-3">
            <button
              onClick={handleResetTimer}
              disabled={elapsedSeconds === 0}
              className="p-3 rounded-full border border-zinc-200 text-zinc-500 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 disabled:opacity-50 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            {isRunning ? (
              <button
                onClick={handlePauseTimer}
                className="p-4.5 rounded-full bg-amber-500 hover:bg-amber-600 text-white shadow-md cursor-pointer transition-transform duration-200"
              >
                <Pause className="h-5 w-5" />
              </button>
            ) : (
              <button
                onClick={handleStartTimer}
                className="p-4.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-glow cursor-pointer transition-transform duration-200"
              >
                <Play className="h-5 w-5" />
              </button>
            )}

            <button
              onClick={handleOpenLogModal}
              disabled={elapsedSeconds < 2} // Minimum seconds boundary
              className="p-3 rounded-full border border-blue-600/30 text-blue-600 hover:bg-blue-50 dark:text-blue-400 dark:border-zinc-800 dark:hover:bg-zinc-900 disabled:opacity-50 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Aggregate work logs stats card */}
        <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-premium dark:border-zinc-900 dark:bg-zinc-950 sm:col-span-2 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex-1 space-y-4">
            <div>
              <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Operational productivity report</h3>
              <p className="text-xs text-zinc-400 mt-1">Split comparing client billing projects against non-billable administratives.</p>
            </div>

            <div className="space-y-2.5">
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">Total logged hours (Sum)</span>
                <span className="font-mono font-bold text-zinc-800 dark:text-zinc-200">{totalHoursWorked.toFixed(1)}h</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">Aggregated Billable hours</span>
                <span className="font-mono font-bold text-blue-600 dark:text-blue-400">{(loggedBillableMins / 60).toFixed(1)}h</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-zinc-400">Yield Billing Ratio</span>
                <span className="font-bold text-emerald-500">
                  {Math.round((loggedBillableMins / (loggedBillableMins + loggedInternalMins || 1)) * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* Pie Chart display visualizer */}
          <div className="h-44 w-44 shrink-0 relative flex items-center justify-center">
            {loggedBillableMins + loggedInternalMins === 0 ? (
              <span className="text-[10px] text-zinc-400">No logs mapped</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      background: "rgba(18, 18, 18, 0.95)",
                      borderRadius: "8px",
                      color: "#fff",
                      fontSize: "11px"
                    }}
                  />
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            )}
            {/* Center numerical details info */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="font-mono text-sm font-bold text-zinc-900 dark:text-zinc-50">
                {totalHoursWorked.toFixed(0)}h
              </span>
              <span className="text-[8px] text-zinc-400">Total Work</span>
            </div>
          </div>
        </div>

      </div>

      {/* Historically mapped task lists ledger */}
      <div className="rounded-2xl border border-zinc-100 bg-white p-6 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
        <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50 mb-1">Operational Worklog Timesheet</h3>
        <p className="text-xs text-zinc-400 mb-6">Interactive logs ledger mapping specific work session outputs to client contracts.</p>

        <div className="space-y-3.5">
          {timeLogs.length === 0 ? (
            <p className="text-xs text-zinc-400 py-6 text-center">No hours or tasklogs documented. Fill logs retrospectively or start stopwatch.</p>
          ) : (
            timeLogs.map((log) => {
              const isDirectMockBillable = log.isBillable && log.projectName;
              return (
                <div key={log.id} className="group flex flex-wrap items-center justify-between p-4 rounded-xl border border-zinc-100 bg-zinc-50/20 hover:bg-zinc-50 dark:border-zinc-900/60 dark:bg-zinc-950/20 dark:hover:bg-zinc-900/40 transition-colors gap-3">
                  <div className="flex-1 min-w-[240px] space-y-1">
                    <div className="flex items-center gap-2.5">
                      <span className={`inline-block text-[9px] font-bold px-2 py-0.5 rounded ${
                        log.isBillable 
                          ? 'bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400' 
                          : 'bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400'
                      }`}>
                        {log.isBillable ? "Billable Client" : "Internal"}
                      </span>
                      {log.projectName && (
                        <span className="text-[10px] text-zinc-400 font-medium">
                          Portfolio: {log.projectName}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-xs font-bold text-zinc-800 dark:text-zinc-200 pr-4">{log.description}</p>
                    <p className="text-[10px] text-zinc-400">Timesheet logged: {log.date}</p>
                  </div>

                  <div className="flex items-center gap-5">
                    <span className="font-mono text-xs font-semibold text-zinc-800 dark:text-zinc-100 shrink-0">
                      {log.hours}h {log.minutes}m logged
                    </span>

                    <button
                      onClick={() => {
                        if (confirm("Delete this timesheet log?")) deleteTimeLog(log.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 shrink-0 text-zinc-300 hover:text-rose-500 transition-opacity p-1.5"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Log modal for stopwatch completion */}
      {showLogModal && (
        <>
          <div className="fixed inset-0 z-35 bg-black/40 backdrop-blur-sm" onClick={() => setShowLogModal(false)} />
          <div className="fixed inset-0 z-45 flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-5">
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Log Session Work</h3>
                <button
                  onClick={() => setShowLogModal(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <div className="mb-4 bg-zinc-50 p-3 rounded-xl text-center dark:bg-zinc-900/40">
                <span className="text-[10px] uppercase text-zinc-400 block tracking-wider">Session hours mapped</span>
                <span className="font-mono text-xl font-bold text-zinc-900 dark:text-zinc-100 block mt-1">
                  {formatTimerString(elapsedSeconds)}
                </span>
              </div>

              <form onSubmit={handleSaveTimerLog} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">What did you achieve?</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="e.g. Configured and customized responsive charts..."
                    value={logDesc}
                    onChange={(e) => setLogDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Associate Project</label>
                  <select
                    value={logProject}
                    onChange={(e) => setLogProject(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                  >
                    <option value="">Internal Non-Billable...</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>{p.clientName} - {p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center justify-between p-3 border border-zinc-100 rounded-xl">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-blue-600" />
                    <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-350">Billable to Company</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={isBillableLog}
                    onChange={() => setIsBillableLog(!isBillableLog)}
                    className="h-4.5 w-4.5 rounded border-zinc-200 text-blue-600 dark:border-zinc-800"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowLogModal(false)}
                    className="px-4 py-2 rounded-xl border border-zinc-200 text-zinc-650 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 cursor-pointer"
                  >
                    Discard
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-glow cursor-pointer"
                  >
                    Commit Timesheet
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

      {/* Manual log form retrospect and log modal Dialog */}
      {showManualForm && (
        <>
          <div className="fixed inset-0 z-35 bg-black/40 backdrop-blur-sm" onClick={() => setShowManualForm(false)} />
          <div className="fixed inset-0 z-45 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-5">
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Retrospect Worklog entry</h3>
                <button
                  onClick={() => setShowManualForm(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <form onSubmit={handleSaveManualLog} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Achieved scope description</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Completed final responsive tables and tested Stripe webhooks..."
                    value={manualDesc}
                    onChange={(e) => setManualDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Associate Project</label>
                  <select
                    value={manualProjId}
                    onChange={(e) => setManualProjId(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                  >
                    <option value="">Internal Administrative...</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>{p.clientName} - {p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Hours Logged</label>
                    <input
                      type="number"
                      min="0"
                      required
                      value={manualHours || ""}
                      onChange={(e) => setManualHours(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Minutes Logged</label>
                    <input
                      type="number"
                      min="0"
                      max="59"
                      required
                      value={manualMins || ""}
                      onChange={(e) => setManualMins(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 border border-zinc-100 rounded-xl">
                  <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-350">Billable timesheet log</span>
                  <input
                    type="checkbox"
                    checked={manualIsBillable}
                    onChange={() => setManualIsBillable(!manualIsBillable)}
                    className="h-4.5 w-4.5 rounded border-zinc-200 text-blue-600 dark:border-zinc-800"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowManualForm(false)}
                    className="px-4 py-2 rounded-xl border border-zinc-200 text-zinc-650 hover:bg-zinc-50 dark:border-zinc-805 dark:text-zinc-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-glow cursor-pointer"
                  >
                    Commit Timesheet
                  </button>
                </div>
              </form>
            </div>
          </div>
        </>
      )}

    </div>
  );
}
