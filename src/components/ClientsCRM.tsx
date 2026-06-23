import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Client, CurrencyCode } from "../types";
import {
  Plus,
  Mail,
  Phone,
  Building2,
  FolderOpen,
  DollarSign,
  Search,
  Filter,
  X,
  User,
  Trash2,
  CheckCircle,
  FileText
} from "lucide-react";

export default function ClientsCRM() {
  const { clients, addClient, deleteClient, formatCurrency, baseCurrency } = useApp();
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  
  // Drawer details state
  const [activeClient, setActiveClient] = useState<Client | null>(null);
  
  // Create client form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [newClient, setNewClient] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    status: "Lead" as Client["status"],
    notes: "",
    currency: "INR" as CurrencyCode
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClient.name || !newClient.company) return;
    addClient(newClient);
    setShowAddModal(false);
    // Reset state
    setNewClient({
      name: "",
      company: "",
      email: "",
      phone: "",
      status: "Lead",
      notes: "",
      currency: "INR"
    });
  };

  const filteredClients = clients.filter((c) => {
    const matchesSearch =
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === "All" || c.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  // Calculate high-level pipeline summaries
  const totalLifetimePortfolio = clients.reduce((sum, c) => sum + c.lifetimeRevenue, 0);
  const totalOutstandingPortfolio = clients.reduce((sum, c) => sum + c.pendingAmount, 0);

  return (
    <div className="fade-in space-y-6">
      
      {/* Top action row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Clients CRM Directory</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Manage active prospects, trace contracts, and observe lifetime customer revenue metrics.</p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer shadow-glow transition-all"
        >
          <Plus className="h-4 w-4" />
          Onboard New Client
        </button>
      </div>

      {/* Numerical Pipeline Header Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-900 dark:bg-zinc-950/20">
          <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">Total Portfolio Value</span>
          <p className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-1">
            {formatCurrency(totalLifetimePortfolio, baseCurrency)}
          </p>
        </div>
        <div className="rounded-xl border border-zinc-100 bg-zinc-50/50 p-4 dark:border-zinc-900 dark:bg-zinc-950/20">
          <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">Aggregated Active Client Count</span>
          <p className="text-lg font-bold text-blue-600 dark:text-blue-400 mt-1">
            {clients.filter(c => c.status === "Active").length} Active Clients
          </p>
        </div>
        <div className="rounded-xl border border-zinc-100 bg-rose-50/20 p-4 dark:border-rose-950/10 dark:bg-zinc-950/20">
          <span className="text-[10px] font-mono tracking-wider uppercase text-zinc-400">Outstanding Receivable Dues</span>
          <p className="text-lg font-bold text-rose-500 mt-1">
            {formatCurrency(totalOutstandingPortfolio, baseCurrency)}
          </p>
        </div>
      </div>

      {/* Controls & Searches */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 min-w-[260px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search by client name, email, or company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9.5 pr-4 py-2.5 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          />
        </div>

        {/* Filter Status Pills */}
        <div className="flex bg-zinc-100 rounded-xl p-1 dark:bg-zinc-900 text-xs shrink-0 font-medium">
          {["All", "Active", "Lead", "Inactive"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                filterStatus === status
                  ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Directory Cards Grid */}
      {filteredClients.length === 0 ? (
        <div className="text-center rounded-2xl border border-dashed border-zinc-200 p-12 dark:border-zinc-800">
          <Building2 className="mx-auto h-8 w-8 text-zinc-300 dark:text-zinc-700" />
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-3">No matching clients found</p>
          <p className="text-xs text-zinc-400 mt-1">Verify filters or onboard a new client to get synchronized.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredClients.map((client) => {
            const statusColor =
              client.status === "Active"
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400"
                : client.status === "Lead"
                ? "bg-blue-50 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400"
                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400";

            return (
              <div
                key={client.id}
                onClick={() => setActiveClient(client)}
                className="group relative cursor-pointer rounded-2xl border border-zinc-100 bg-white p-5 shadow-premium hover:border-blue-200/60 dark:border-zinc-900 dark:bg-zinc-950 hover:dark:border-blue-950/40 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Card head */}
                  <div className="flex items-center justify-between gap-2.5">
                    <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full ${statusColor}`}>
                      {client.status}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Remove ${client.company}?`)) deleteClient(client.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 hover:text-rose-500 text-zinc-300 transition-opacity p-1.5"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Profile Info */}
                  <div className="flex items-center gap-3 mt-4">
                    {client.avatarUrl ? (
                      <img
                        src={client.avatarUrl}
                        alt={client.name}
                        className="h-11 w-11 rounded-full object-cover border border-zinc-100 dark:border-zinc-800 shrink-0"
                      />
                    ) : (
                      <div className="h-11 w-11 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500 text-xs font-bold dark:bg-zinc-800 dark:text-zinc-400 shrink-0 uppercase">
                        {client.name.substring(0, 2)}
                      </div>
                    )}
                    <div className="overflow-hidden">
                      <h3 className="font-display text-sm font-bold text-zinc-800 dark:text-zinc-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {client.company}
                      </h3>
                      <p className="text-xs text-zinc-400 truncate mt-0.5">{client.name}</p>
                    </div>
                  </div>

                  {/* Card Info stats */}
                  <div className="mt-5 space-y-2 border-t border-zinc-50 pt-4 dark:border-zinc-900/60 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Projects logged</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200 flex items-center gap-1.5">
                        <FolderOpen className="h-3.5 w-3.5 text-zinc-400" /> {client.projectCount} projects
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-zinc-400">Total Paid Billings</span>
                      <span className="font-bold text-emerald-600 dark:text-emerald-400">
                        {formatCurrency(client.lifetimeRevenue, client.currency)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Outstanding amount foot */}
                {client.pendingAmount > 0 ? (
                  <div className="mt-4 rounded-xl bg-rose-50/30 p-2.5 dark:bg-rose-950/10 text-center">
                    <p className="text-[10px] text-zinc-400 leading-none uppercase">Outstanding Dues</p>
                    <p className="text-xs font-bold text-rose-500 mt-1">{formatCurrency(client.pendingAmount, client.currency)}</p>
                  </div>
                ) : (
                  <div className="mt-4 rounded-xl bg-zinc-50 p-2.5 dark:bg-zinc-900/40 text-center text-[10px] text-zinc-400 font-medium">
                    Settled, all clean
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Drawer detailed overlay */}
      {activeClient && (
        <>
          <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setActiveClient(null)} />
          <div className="fixed inset-y-0 right-0 z-40 w-full max-w-xl border-l border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 flex flex-col justify-between overflow-y-auto">
            <div>
              {/* Header */}
              <div className="flex items-center justify-between pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                    {activeClient.company.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">{activeClient.company}</h3>
                    <p className="text-xs text-zinc-400">Customer CRM Profile Logs</p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveClient(null)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Profile Details Grid */}
              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">Basic Contact</h4>
                  <div className="mt-2.5 space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                    <p className="flex items-center gap-2"><User className="h-4 w-4 text-zinc-400" /> {activeClient.name}</p>
                    <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-zinc-400" /> {activeClient.email}</p>
                    <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-zinc-400" /> {activeClient.phone}</p>
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">General Client Memo</h4>
                  <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 bg-zinc-50 dark:bg-zinc-900/60 p-3 rounded-xl leading-relaxed">
                    {activeClient.notes || "No extra private notes documented on this client profile."}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">Financial Metrics</h4>
                  <div className="grid grid-cols-2 gap-4 mt-3">
                    <div className="rounded-xl border border-zinc-100 p-3 dark:border-zinc-900">
                      <span className="text-[10px] text-zinc-400">Total Invoiced Paid</span>
                      <p className="text-sm font-bold text-emerald-600 mt-1">
                        {formatCurrency(activeClient.lifetimeRevenue, activeClient.currency)}
                      </p>
                    </div>
                    <div className="rounded-xl border border-zinc-100 p-3 dark:border-zinc-900">
                      <span className="text-[10px] text-zinc-400">Unsettled Invoices</span>
                      <p className="text-sm font-bold text-rose-500 mt-1">
                        {formatCurrency(activeClient.pendingAmount, activeClient.currency)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Pre-seeded activity timeline */}
                <div>
                  <h4 className="text-[10px] uppercase tracking-wider text-zinc-400 font-medium">Core Communication Timeline</h4>
                  <div className="mt-4 space-y-4 border-l-2 border-zinc-100 pl-4 dark:border-zinc-900">
                    <div className="relative">
                      <div className="absolute -left-[21px] top-0.5 h-2 w-2 rounded-full bg-blue-500" />
                      <p className="text-[10px] text-zinc-400">June 18 • Email Thread</p>
                      <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mt-1">Pricing proposal accepted</p>
                      <p className="text-xs text-zinc-400 leading-normal">Approved final Figma design layout specifications and signed master NDA terms.</p>
                    </div>
                    <div className="relative">
                      <div className="absolute -left-[21px] top-0.5 h-2 w-2 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      <p className="text-[10px] text-zinc-400">May 10 • Discord Chat</p>
                      <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mt-1">Initial introductory briefing</p>
                      <p className="text-xs text-zinc-400 leading-normal">Onboarded basic design components, wireframe expectations and discussed budget limits.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-zinc-100 dark:border-zinc-900">
              <button
                onClick={() => setActiveClient(null)}
                className="w-full py-2.5 rounded-xl border border-zinc-200 hover:bg-zinc-50 dark:border-zinc-800 dark:hover:bg-zinc-900 text-xs font-semibold text-zinc-700 dark:text-zinc-300 cursor-pointer"
              >
                Close detailed dossier
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add Client Dashboard Modal */}
      {showAddModal && (
        <>
          <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setShowAddModal(false)} />
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-5">
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Onboard New Customer</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Company / Studio Entity Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Corporation"
                    value={newClient.company}
                    onChange={(e) => setNewClient({ ...newClient, company: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Lead Representative Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Richard Hendricks"
                    value={newClient.name}
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Billing Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. accounts@acme.com"
                      value={newClient.email}
                      onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Phone Number</label>
                    <input
                      type="text"
                      placeholder="e.g. +91 99999 88888"
                      value={newClient.phone}
                      onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Status Class</label>
                    <select
                      value={newClient.status}
                      onChange={(e) => setNewClient({ ...newClient, status: e.target.value as Client["status"] })}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                    >
                      <option value="Lead">Lead Prosp</option>
                      <option value="Active">Active Cli</option>
                      <option value="Inactive">Inactive</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Native Multi-Currency</label>
                    <select
                      value={newClient.currency}
                      onChange={(e) => setNewClient({ ...newClient, currency: e.target.value as CurrencyCode })}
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

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Onboarding Private Memo</label>
                  <textarea
                    rows={3}
                    placeholder="Enter notes, preferred schedules, project triggers..."
                    value={newClient.notes}
                    onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-210"
                  />
                </div>

                <div className="flex gap-3 justify-end pt-3 text-xs">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl border border-zinc-200 text-zinc-600 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold cursor-pointer shadow-glow"
                  >
                    Establish Account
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
