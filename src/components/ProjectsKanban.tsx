import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Project, ProjectStatus, CurrencyCode } from "../types";
import {
  Plus,
  FolderOpen,
  Calendar,
  CheckSquare,
  ChevronRight,
  ChevronLeft,
  X,
  PlusCircle,
  TrendingUp,
  Tag,
  Paperclip,
  Trash2
} from "lucide-react";

export default function ProjectsKanban() {
  const {
    projects,
    clients,
    addProject,
    updateProjectStatus,
    toggleDeliverable,
    addDeliverable,
    deleteProject,
    formatCurrency
  } = useApp();

  const [filterClient, setFilterClient] = useState<string>("All");
  const [showAddProject, setShowAddProject] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // New Project Form state
  const [newProj, setNewProj] = useState({
    name: "",
    clientId: "",
    status: "Planning" as ProjectStatus,
    startDate: "",
    deadline: "",
    budget: 0,
    currency: "INR" as CurrencyCode,
    notes: "",
    tagsInput: ""
  });
  const [newDeliverables, setNewDeliverables] = useState<string[]>([]);
  const [singleDelivInput, setSingleDelivInput] = useState("");

  const handleAddDeliverableItem = () => {
    if (!singleDelivInput.trim()) return;
    setNewDeliverables([...newDeliverables, singleDelivInput.trim()]);
    setSingleDelivInput("");
  };

  const handleRemoveDeliverableItem = (index: number) => {
    setNewDeliverables(newDeliverables.filter((_, i) => i !== index));
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.name || !newProj.clientId) return;

    const selectedClient = clients.find((c) => c.id === newProj.clientId);
    const clientName = selectedClient ? selectedClient.company : "";

    const deliverables = newDeliverables.map((title, i) => ({
      id: `deliv_${Date.now()}_${i}`,
      title,
      completed: false
    }));

    addProject({
      name: newProj.name,
      clientId: newProj.clientId,
      clientName,
      status: newProj.status,
      startDate: newProj.startDate || new Date().toISOString().split("T")[0],
      deadline: newProj.deadline || new Date().toISOString().split("T")[0],
      budget: Number(newProj.budget),
      currency: newProj.currency,
      deliverables,
      notes: newProj.notes,
      tags: newProj.tagsInput ? newProj.tagsInput.split(",").map(t => t.trim()) : []
    });

    // Reset Form
    setShowAddProject(false);
    setNewProj({
      name: "",
      clientId: "",
      status: "Planning",
      startDate: "",
      deadline: "",
      budget: 0,
      currency: "INR",
      notes: "",
      tagsInput: ""
    });
    setNewDeliverables([]);
  };

  // Kanban Stage configuration
  const columns: { id: ProjectStatus; label: string; color: string }[] = [
    { id: "Leads", label: "Pipeline Leads", color: "bg-blue-500" },
    { id: "Planning", label: "Planning", color: "bg-purple-500" },
    { id: "In Progress", label: "In Progress", color: "bg-amber-500" },
    { id: "Review", label: "In Review", color: "bg-pink-500" },
    { id: "Completed", label: "Completed", color: "bg-emerald-500" }
  ];

  const getProjectsByStatus = (status: ProjectStatus) => {
    return projects.filter((p) => {
      const matchClient = filterClient === "All" || p.clientId === filterClient;
      return p.status === status && matchClient;
    });
  };

  const moveProjectStatus = (proj: Project, direction: "next" | "prev") => {
    const statusOrder: ProjectStatus[] = ["Leads", "Planning", "In Progress", "Review", "Completed"];
    const currentIndex = statusOrder.indexOf(proj.status);
    let nextIndex = currentIndex;

    if (direction === "next" && currentIndex < statusOrder.length - 1) {
      nextIndex = currentIndex + 1;
    } else if (direction === "prev" && currentIndex > 0) {
      nextIndex = currentIndex - 1;
    }

    if (nextIndex !== currentIndex) {
      updateProjectStatus(proj.id, statusOrder[nextIndex]);
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      {/* Action bar and search filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Workload Kanban Board</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Linear tracking across active deliveries, complete milestones, and monitor workload budget metrics.</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Client Filter Selector */}
          <select
            value={filterClient}
            onChange={(e) => setFilterClient(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-800 focus:outline-none dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          >
            <option value="All">All Companies</option>
            {clients.map(c => (
              <option key={c.id} value={c.id}>{c.company}</option>
            ))}
          </select>

          <button
            onClick={() => setShowAddProject(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer shadow-glow transition-all"
          >
            <Plus className="h-4 w-4" />
            Create Project File
          </button>
        </div>
      </div>

      {/* Kanban columns flex row */}
      <div className="flex gap-4 overflow-x-auto pb-4 scroll-smooth">
        {columns.map((col) => {
          const colProjects = getProjectsByStatus(col.id);
          return (
            <div
              key={col.id}
              className="flex-1 min-w-[280px] max-w-[340px] rounded-2xl bg-zinc-50/55 border border-zinc-100 p-4.5 dark:bg-zinc-950/25 dark:border-zinc-900/60"
            >
              {/* Column Head */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${col.color}`} />
                  <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200">{col.label}</span>
                </div>
                <span className="rounded-full bg-zinc-150 px-2 py-0.5 text-[10px] font-semibold text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                  {colProjects.length}
                </span>
              </div>

              {/* Column items stack */}
              <div className="space-y-3.5 h-[62vh] overflow-y-auto pr-1">
                {colProjects.length === 0 ? (
                  <div className="h-28 rounded-xl border border-dashed border-zinc-200/60 flex items-center justify-center p-4 text-center dark:border-zinc-900/60">
                    <span className="text-[10px] font-medium text-zinc-400">No active work items</span>
                  </div>
                ) : (
                  colProjects.map((proj) => {
                    const completedDeliv = proj.deliverables.filter(d => d.completed).length;
                    const totalDeliv = proj.deliverables.length;

                    return (
                      <div
                        key={proj.id}
                        onClick={() => setSelectedProject(proj)}
                        className="group relative cursor-pointer rounded-xl border border-zinc-100 bg-white p-4.5 shadow-premium hover:border-zinc-200 dark:border-zinc-900/70 dark:bg-zinc-950 hover:dark:border-zinc-800 transition-all duration-200"
                      >
                        {/* Client details context */}
                        <div className="flex items-center justify-between">
                          <span className="text-[9px] font-bold text-blue-600 dark:text-blue-400 tracking-wide uppercase">
                            {proj.clientName}
                          </span>
                          
                          {/* Board Movement arrows */}
                          <div className="flex opacity-0 group-hover:opacity-100 transition-opacity gap-1">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                moveProjectStatus(proj, "prev");
                              }}
                              className="rounded bg-zinc-50 border border-zinc-100 p-0.5 text-zinc-400 hover:text-zinc-800 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:text-zinc-200"
                            >
                              <ChevronLeft className="h-3 w-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                moveProjectStatus(proj, "next");
                              }}
                              className="rounded bg-zinc-50 border border-zinc-100 p-0.5 text-zinc-400 hover:text-zinc-800 dark:bg-zinc-900 dark:border-zinc-800 dark:hover:text-zinc-200"
                            >
                              <ChevronRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        {/* Project Heading */}
                        <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-100 mt-2 line-clamp-2 leading-snug">
                          {proj.name}
                        </h4>

                        {/* Tags list */}
                        {proj.tags && proj.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-3">
                            {proj.tags.map(tag => (
                              <span key={tag} className="text-[8px] font-semibold bg-zinc-50 border border-zinc-100 px-1.5 py-0.5 rounded-md text-zinc-500 dark:bg-zinc-900/30 dark:border-zinc-900 dark:text-zinc-400">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Deliverables Checklist tracker progress */}
                        {totalDeliv > 0 && (
                          <div className="mt-4">
                            <div className="flex items-center justify-between text-[10px] text-zinc-400">
                              <span className="flex items-center gap-1">
                                <CheckSquare className="h-3.5 w-3.5" />
                                {completedDeliv}/{totalDeliv} deliverables
                              </span>
                              <span className="font-mono font-bold text-zinc-600 dark:text-zinc-300">
                                {proj.progress}%
                              </span>
                            </div>
                            <div className="h-1.5 w-full rounded-full bg-zinc-50 dark:bg-zinc-900 mt-2 overflow-hidden">
                              <div
                                className="h-full rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 transition-all duration-300"
                                style={{ width: `${proj.progress}%` }}
                              />
                            </div>
                          </div>
                        )}

                        {/* Footer details: timeline & budgets */}
                        <div className="flex items-center justify-between border-t border-zinc-50 pt-3 dark:border-zinc-900/40 text-[10px] text-zinc-400 mt-3.5">
                          <span className="flex items-center gap-1 font-medium">
                            <Calendar className="h-3.5 w-3.5" />
                            {proj.deadline}
                          </span>
                          <span className="font-bold text-zinc-700 dark:text-zinc-300">
                            {formatCurrency(proj.budget, proj.currency)}
                          </span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded project details panel */}
      {selectedProject && (
        <>
          <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedProject(null)} />
          <div className="fixed inset-y-0 right-0 z-40 w-full max-w-lg border-l border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Detailed panel head */}
              <div className="flex justify-between items-start pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-6">
                <div>
                  <span className="text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest leading-none">
                    {selectedProject.clientName}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-zinc-900 dark:text-zinc-50 mt-1">
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Form entries list */}
              <div className="space-y-6">
                
                {/* Meta block */}
                <div className="grid grid-cols-3 gap-4 text-xs">
                  <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900/50">
                    <span className="text-zinc-400 text-[9px] block uppercase leading-none">Vetted Budget</span>
                    <span className="font-bold text-zinc-900 dark:text-zinc-50 mt-1 block">
                      {formatCurrency(selectedProject.budget, selectedProject.currency)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900/50">
                    <span className="text-zinc-400 text-[9px] block uppercase leading-none">Start Date</span>
                    <span className="font-semibold text-zinc-800 dark:text-zinc-200 mt-1 block">
                      {selectedProject.startDate}
                    </span>
                  </div>
                  <div className="rounded-xl bg-rose-50/20 p-3 dark:bg-zinc-900/50">
                    <span className="text-rose-400 text-[9px] block uppercase leading-none">Launch Deadline</span>
                    <span className="font-semibold text-rose-500 mt-1 block">
                      {selectedProject.deadline}
                    </span>
                  </div>
                </div>

                {/* Private Notes details */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">Deliverable private logs</h4>
                  <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed bg-zinc-50 p-3 rounded-xl dark:bg-zinc-900/30">
                    {selectedProject.notes || "No extra requirements logged on this deliverable timeline."}
                  </p>
                </div>

                {/* Sub-deliverables Checklist (CRITICAL TASK!) */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">
                      Sub-deliverables checklist
                    </h4>
                    <span className="text-xs font-bold text-blue-600 dark:text-blue-400 font-mono">
                      {selectedProject.progress}% complete
                    </span>
                  </div>

                  <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
                    {selectedProject.deliverables.map((d) => (
                      <label
                        key={d.id}
                        className="flex items-center justify-between p-3 rounded-xl border border-zinc-100 bg-zinc-50/20 hover:bg-zinc-50 dark:border-zinc-900/60 dark:bg-zinc-950/20 dark:hover:bg-zinc-900/50 cursor-pointer text-xs font-semibold select-none transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={d.completed}
                            onChange={() => toggleDeliverable(selectedProject.id, d.id)}
                            className="h-4 w-4 rounded border-zinc-250 text-blue-600 focus:ring-blue-500 dark:border-zinc-800"
                          />
                          <span className={d.completed ? "line-through text-zinc-400 font-normal" : "text-zinc-700 dark:text-zinc-300"}>
                            {d.title}
                          </span>
                        </div>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded ${
                          d.completed ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' : 'bg-rose-50 text-rose-600 dark:bg-rose-950/20'
                        }`}>
                          {d.completed ? "Done" : "Pending"}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Quick deliverable creator */}
                  <div className="flex gap-2 mt-4.5">
                    <input
                      type="text"
                      placeholder="Add another high-performance milestone..."
                      value={singleDelivInput}
                      onChange={(e) => setSingleDelivInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                    <button
                      onClick={() => {
                        if (!singleDelivInput.trim()) return;
                        addDeliverable(selectedProject.id, singleDelivInput.trim());
                        setSingleDelivInput("");
                      }}
                      className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Actions footer */}
            <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-900 flex justify-between gap-4">
              <button
                onClick={() => {
                  if (confirm("Permanently archive this workload tracker?")) {
                    deleteProject(selectedProject.id);
                    setSelectedProject(null);
                  }
                }}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-zinc-900 dark:text-rose-500 cursor-pointer text-xs font-semibold"
              >
                <Trash2 className="h-4 w-4" /> Delete Tracker File
              </button>
              
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:text-zinc-900 cursor-pointer text-xs font-semibold"
              >
                Save deliverables
              </button>
            </div>
          </div>
        </>
      )}

      {/* Create Project Modal Dialog */}
      {showAddProject && (
        <>
          <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddProject(false)} />
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 max-h-[90vh] overflow-y-auto">
              {/* Head */}
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-5">
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Initiate Redesign Scope</h3>
                <button
                  onClick={() => setShowAddProject(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <form onSubmit={handleCreateProject} className="space-y-4">
                
                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Project Active Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. NextJS Merchant Checkout Dashboard"
                    value={newProj.name}
                    onChange={(e) => setNewProj({ ...newProj, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Owner Client company</label>
                    <select
                      required
                      value={newProj.clientId}
                      onChange={(e) => setNewProj({ ...newProj, clientId: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                    >
                      <option value="">Select Company...</option>
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>{c.company}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Board Status Pillar</label>
                    <select
                      value={newProj.status}
                      onChange={(e) => setNewProj({ ...newProj, status: e.target.value as ProjectStatus })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                    >
                      <option value="Leads">Pipeline Lead</option>
                      <option value="Planning">Planning Phase</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Review">In Review</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Budget Allocation</label>
                    <input
                      type="number"
                      placeholder="e.g. 150000"
                      value={newProj.budget || ""}
                      onChange={(e) => setNewProj({ ...newProj, budget: Number(e.target.value) })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Billing Currency</label>
                    <select
                      value={newProj.currency}
                      onChange={(e) => setNewProj({ ...newProj, currency: e.target.value as CurrencyCode })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                    >
                      <option value="INR">INR (₹)</option>
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="AED">AED (د.إ)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Commencement Date</label>
                    <input
                      type="date"
                      value={newProj.startDate}
                      onChange={(e) => setNewProj({ ...newProj, startDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Launch Deadline</label>
                    <input
                      type="date"
                      value={newProj.deadline}
                      onChange={(e) => setNewProj({ ...newProj, deadline: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 bg-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Operational tags (comma-separated)</label>
                  <input
                    type="text"
                    placeholder="e.g. Tailwind V4, NextJS, Stripe API"
                    value={newProj.tagsInput}
                    onChange={(e) => setNewProj({ ...newProj, tagsInput: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  />
                </div>

                {/* Subdeliverables list form creator */}
                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Define project deliverables list</label>
                  <div className="flex gap-2 mt-1.5">
                    <input
                      type="text"
                      placeholder="e.g. Integrate sandbox payment gateway links"
                      value={singleDelivInput}
                      onChange={(e) => setSingleDelivInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                    <button
                      type="button"
                      onClick={handleAddDeliverableItem}
                      className="px-3.5 py-1.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 shrink-0 text-xs text-zinc-600 dark:text-zinc-400 font-semibold cursor-pointer"
                    >
                      Define
                    </button>
                  </div>

                  {newDeliverables.length > 0 && (
                    <div className="mt-3 space-y-1 bg-zinc-50 dark:bg-zinc-900/40 p-2 rounded-xl border border-zinc-100/40 dark:border-zinc-900/60 max-h-[110px] overflow-y-auto">
                      {newDeliverables.map((item, index) => (
                        <div key={index} className="flex items-center justify-between text-xs text-zinc-650 p-1.5">
                          <span className="truncate flex-1 max-w-[280px] text-zinc-700 dark:text-zinc-350">{item}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveDeliverableItem(index)}
                            className="text-rose-500 hover:text-rose-700 p-0.5"
                          >
                            <X className="h-3 w-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Scope description Private memo</label>
                  <textarea
                    rows={2}
                    placeholder="Provide notes, specific instructions, checklist requirements..."
                    value={newProj.notes}
                    onChange={(e) => setNewProj({ ...newProj, notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-210"
                  />
                </div>

                {/* Foot buttons */}
                <div className="flex gap-3 justify-end pt-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowAddProject(false)}
                    className="px-4 py-2 rounded-xl border border-zinc-200 text-zinc-650 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-glow cursor-pointer"
                  >
                    Initiate Scope File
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
