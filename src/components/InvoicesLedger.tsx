import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Invoice, InvoiceItem, CurrencyCode } from "../types";
import {
  Plus,
  Receipt,
  FileDown,
  Mail,
  Send,
  Sparkles,
  Trash2,
  X,
  CreditCard,
  PlusCircle,
  Filter,
  Layers,
  ArrowUpRight,
  TrendingUp,
  FileCheck2,
  Lock
} from "lucide-react";

export default function InvoicesLedger() {
  const {
    invoices,
    clients,
    addInvoice,
    updateInvoiceStatus,
    deleteInvoice,
    formatCurrency,
    baseCurrency,
    convertValue
  } = useApp();

  const [activeTab, setActiveTab] = useState<string>("All");
  const [showBuilder, setShowBuilder] = useState(false);
  const [showInvoicePdf, setShowInvoicePdf] = useState<Invoice | null>(null);
  
  // Celebration pop state
  const [celebrationId, setCelebrationId] = useState<string | null>(null);

  // New Invoice builder states
  const [clientSelection, setClientSelection] = useState("");
  const [invoiceNo, setInvoiceNo] = useState(() => `INV-2026-00${invoices.length + 1}`);
  const [dueDate, setDueDate] = useState("");
  const [itemsList, setItemsList] = useState<Omit<InvoiceItem, "id" | "amount">[]>([]);
  const [itemDesc, setItemDesc] = useState("");
  const [itemQty, setItemQty] = useState(1);
  const [itemRate, setItemRate] = useState(0);
  const [taxRate, setTaxRate] = useState(18); // Default 18% GST/Tax
  const [discountAmount, setDiscountAmount] = useState(0);
  const [currencySelection, setCurrencySelection] = useState<CurrencyCode>("INR");
  const [builderNotes, setBuilderNotes] = useState("");

  const handleAddItem = () => {
    if (!itemDesc || itemRate <= 0) return;
    setItemsList([...itemsList, { description: itemDesc, quantity: itemQty, rate: itemRate }]);
    setItemDesc("");
    setItemQty(1);
    setItemRate(0);
  };

  const handleRemoveItem = (index: number) => {
    setItemsList(itemsList.filter((_, i) => i !== index));
  };

  const calculateSubtotal = () => {
    return itemsList.reduce((sum, item) => sum + item.quantity * item.rate, 0);
  };

  const handleSaveInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientSelection || itemsList.length === 0) return;

    const selectedClient = clients.find((c) => c.id === clientSelection);
    if (!selectedClient) return;

    const formattedItems: InvoiceItem[] = itemsList.map((item, i) => ({
      ...item,
      id: `it_${Date.now()}_${i}`,
      amount: item.quantity * item.rate
    }));

    addInvoice({
      invoiceNumber: invoiceNo,
      clientId: selectedClient.id,
      clientName: selectedClient.name,
      clientCompany: selectedClient.company,
      clientEmail: selectedClient.email,
      issueDate: new Date().toISOString().split("T")[0],
      dueDate: dueDate || new Date(Date.now() + 15*24*60*60*1000).toISOString().split("T")[0], // default 15 days out
      items: formattedItems,
      taxRate: Number(taxRate),
      discountAmount: Number(discountAmount),
      currency: currencySelection,
      status: "Pending",
      notes: builderNotes || `Thank you for partnering with Shobhit Poddar.`,
      paymentTerms: "Net 15"
    });

    // Reset Builder Form
    setShowBuilder(false);
    setClientSelection("");
    setInvoiceNo(`INV-2026-00${invoices.length + 2}`);
    setDueDate("");
    setItemsList([]);
    setTaxRate(18);
    setDiscountAmount(0);
    setCurrencySelection("INR");
    setBuilderNotes("");
  };

  const handleTriggerPaid = (id: string) => {
    updateInvoiceStatus(id, "Paid");
    // Trigger pop celebration effect mapping to this specific invoice card
    setCelebrationId(id);
    setTimeout(() => {
      setCelebrationId(null);
    }, 1100);
  };

  const filteredInvoices = invoices.filter((inv) => {
    if (activeTab === "All") return true;
    return inv.status === activeTab;
  });

  // Calculate sum parameters
  const sumInvoicedRevenue = invoices
    .filter(inv => inv.status === "Paid")
    .reduce((sum, inv) => sum + convertValue(inv.subtotal, inv.currency, baseCurrency), 0);

  const sumOutstandingRevenue = invoices
    .filter(inv => inv.status === "Pending" || inv.status === "Overdue")
    .reduce((sum, inv) => sum + convertValue(inv.total, inv.currency, baseCurrency), 0);

  return (
    <div className="fade-in space-y-6">
      
      {/* Action row */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Invoices Ledger</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Audit receivables, build client billing files, calculate automatic global tax liabilities, and monitor cash flows.</p>
        </div>
        <button
          onClick={() => setShowBuilder(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer shadow-glow transition-all"
        >
          <Plus className="h-4 w-4" />
          Create Invoice File
        </button>
      </div>

      {/* Aggregate header financial metrics cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
          <span className="text-[10px] text-zinc-400 font-medium">Accumulated Invoiced Revenue</span>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="font-display text-xl font-bold text-zinc-900 dark:text-zinc-50">
              {formatCurrency(sumInvoicedRevenue, baseCurrency)}
            </h3>
            <span className="text-emerald-500 text-xs font-semibold flex items-center gap-0.5"><TrendingUp className="h-3 w-3" /> Fully Collected</span>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
          <span className="text-[10px] text-zinc-400 font-medium">Impending Outstanding Receivables</span>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="font-display text-xl font-bold text-rose-500">
              {formatCurrency(sumOutstandingRevenue, baseCurrency)}
            </h3>
            <span className="text-zinc-400 text-xs font-medium">Pending Release approval</span>
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-100 bg-white p-5 shadow-premium dark:border-zinc-900 dark:bg-zinc-950">
          <span className="text-[10px] text-zinc-400 font-medium">Financial Realignment Ratio</span>
          <div className="flex items-baseline gap-2 mt-2">
            <h3 className="font-display text-xl font-bold text-blue-600 dark:text-blue-400">
              {Math.round((sumInvoicedRevenue / (sumInvoicedRevenue + sumOutstandingRevenue || 1)) * 100)}%
            </h3>
            <span className="text-zinc-400 text-xs font-medium">Payment collection speed index</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs for Invoice Status lists */}
      <div className="flex bg-zinc-100 rounded-xl p-1 dark:bg-zinc-900 text-xs shrink-0 font-medium w-fit">
        {["All", "Paid", "Pending", "Overdue"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === tab
                ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50"
                : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
            }`}
          >
            {tab} Invoices
          </button>
        ))}
      </div>

      {/* Directory log or lists */}
      {filteredInvoices.length === 0 ? (
        <div className="text-center rounded-2xl border border-dashed border-zinc-200 p-12 dark:border-zinc-800">
          <Receipt className="mx-auto h-8 w-8 text-zinc-300 dark:text-zinc-700" />
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-3">No matching invoices logged</p>
          <p className="text-xs text-zinc-400 mt-1">Verify filter tab or create a new detailed invoice ledger.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredInvoices.map((inv) => {
            const statusColor =
              inv.status === "Paid"
                ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400"
                : inv.status === "Pending"
                ? "bg-amber-50 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400"
                : "bg-rose-50 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400";

            return (
              <div
                key={inv.id}
                className="group relative rounded-2xl border border-zinc-100 bg-white p-5 shadow-premium hover:border-zinc-200 dark:border-zinc-900 dark:bg-zinc-950 hover:dark:border-zinc-800 transition-all duration-300 flex flex-col justify-between overflow-hidden"
              >
                {/* Celebratory popping confetti canvas overlay */}
                {celebrationId === inv.id && (
                  <div className="absolute inset-0 z-10 bg-emerald-500/10 backdrop-blur-[1px] flex flex-col items-center justify-center animate-pulse">
                    <Sparkles className="h-10 w-10 text-emerald-500 animate-bounce" />
                    <span className="text-[10px] font-bold text-emerald-600 mt-1 uppercase tracking-widest">Marked Paid!</span>
                  </div>
                )}

                <div>
                  {/* Status header */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold font-mono text-zinc-400 uppercase tracking-widest">{inv.invoiceNumber}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${statusColor}`}>
                      {inv.status}
                    </span>
                  </div>

                  {/* Client name leading body */}
                  <div className="mt-4">
                    <h4 className="text-xs font-bold text-zinc-850 dark:text-zinc-200 tracking-wide uppercase">{inv.clientCompany}</h4>
                    <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-50 mt-1.5">
                      {formatCurrency(inv.total, inv.currency)}
                    </h3>
                    <p className="text-[10px] text-zinc-400 mt-0.5">Due date: {inv.dueDate}</p>
                  </div>

                  {/* Items quick list */}
                  <div className="mt-4 border-t border-dashed border-zinc-100 pt-3.5 dark:border-zinc-900/40">
                    <p className="text-[9px] uppercase font-bold text-zinc-400 tracking-wider">Services Drafted</p>
                    <div className="mt-1.5 space-y-1 max-h-[60px] overflow-y-auto pr-1">
                      {inv.items.map((item, id) => (
                        <p key={id} className="text-[11px] text-zinc-550 dark:text-zinc-350 truncate">
                          {item.quantity}x {item.description}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Foot Action Buttons */}
                <div className="mt-6 border-t border-zinc-50 pt-4.5 dark:border-zinc-900/30 flex items-center justify-between gap-1.5">
                  <div className="flex gap-1">
                    <button
                      onClick={() => setShowInvoicePdf(inv)}
                      className="text-[10px] font-bold flex items-center gap-1 bg-zinc-50 hover:bg-zinc-100 text-zinc-650 dark:bg-zinc-900 dark:text-zinc-400 px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer"
                    >
                      <FileDown className="h-3 w-3" /> View Invc
                    </button>
                    
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm("Delete this invoice ledger file?")) deleteInvoice(inv.id);
                      }}
                      className="text-zinc-300 hover:text-rose-500 p-1.5 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {inv.status !== "Paid" && (
                    <button
                      onClick={() => handleTriggerPaid(inv.id)}
                      className="text-[10px] font-bold flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg shadow-glow-emerald transition-all cursor-pointer"
                    >
                      <FileCheck2 className="h-3.5 w-3.5" /> Collect Paid
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Invoice Detail Modal / Sandbox View */}
      {showInvoicePdf && (
        <>
          <div className="fixed inset-0 z-30 bg-black/40 backdrop-blur-sm" onClick={() => setShowInvoicePdf(null)} />
          <div className="fixed inset-0 z-40 flex items-center justify-center p-4">
            <div className="w-full max-w-2xl rounded-2xl border border-zinc-200 bg-white p-7 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 overflow-y-auto max-h-[90vh]">
              {/* PDF Header controls */}
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-6 font-semibold text-xs text-zinc-600 dark:text-zinc-400">
                <div className="flex items-center gap-1.5 text-blue-600">
                  <Lock className="h-3.5 w-3.5" /> Secured PDF sandbox ledger
                </div>
                <button
                  onClick={() => setShowInvoicePdf(null)}
                  className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* PDF Preview container */}
              <div className="border border-zinc-150 rounded-xl p-6.5 bg-amber-50/5 dark:bg-zinc-900/20 font-sans text-xs text-zinc-700 dark:text-zinc-350">
                {/* Visual design Header bar */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <h2 className="font-display font-medium text-lg leading-none text-zinc-900 dark:text-zinc-50">Shobhit Poddar</h2>
                    <p className="text-[10px] text-zinc-400 mt-1">Independent CFO & SaaS Architect • FreelanceOS</p>
                  </div>
                  <div className="text-right">
                    <h3 className="font-display text-zinc-400 text-sm font-semibold uppercase tracking-widest">{showInvoicePdf.invoiceNumber}</h3>
                    <span className={`inline-block text-[9px] font-bold px-2 py-0.5 mt-2 rounded-md ${
                      showInvoicePdf.status === "Paid" ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {showInvoicePdf.status}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-6.5 border-t border-zinc-100 dark:border-zinc-900/60 pt-4.5">
                  <div>
                    <p className="uppercase text-[9px] font-bold text-zinc-400 tracking-wider">Invoice Placed To</p>
                    <p className="font-bold text-zinc-900 dark:text-zinc-50 mt-1">{showInvoicePdf.clientCompany}</p>
                    <p className="mt-1 text-zinc-455">{showInvoicePdf.clientName}</p>
                    <p className="mt-0.5 text-zinc-455">{showInvoicePdf.clientEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="uppercase text-[9px] font-bold text-zinc-400 tracking-wider">Date parameters</p>
                    <p className="mt-1 font-medium">Issue: {showInvoicePdf.issueDate}</p>
                    <p className="mt-0.5 font-bold text-rose-500">Launch Due: {showInvoicePdf.dueDate}</p>
                  </div>
                </div>

                {/* Items preview ledger list */}
                <table className="w-full mt-6.5 text-[11px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 pb-2 text-zinc-400 text-[9px] uppercase tracking-wider">
                      <th className="py-2">Operational Scope Description</th>
                      <th className="py-2 text-right">Units</th>
                      <th className="py-2 text-right">Unit Rate</th>
                      <th className="py-2 text-right">Gross Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {showInvoicePdf.items.map((item) => (
                      <tr key={item.id} className="border-b border-zinc-100 dark:border-zinc-900/60">
                        <td className="py-3 font-semibold text-zinc-800 dark:text-zinc-250">{item.description}</td>
                        <td className="py-3 text-right">{item.quantity}</td>
                        <td className="py-3 text-right">{formatCurrency(item.rate, showInvoicePdf.currency)}</td>
                        <td className="py-3 text-right font-bold">{formatCurrency(item.amount, showInvoicePdf.currency)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>

                {/* Math totals breakdown */}
                <div className="mt-6 flex justify-end">
                  <div className="w-full max-w-xs space-y-2.5 text-right font-medium">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Sum Services subtotal</span>
                      <span className="font-semibold text-zinc-850 dark:text-zinc-200">{formatCurrency(showInvoicePdf.subtotal, showInvoicePdf.currency)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Services Tax ({showInvoicePdf.taxRate}%)</span>
                      <span className="text-zinc-650 dark:text-zinc-300">+{formatCurrency(showInvoicePdf.taxAmount, showInvoicePdf.currency)}</span>
                    </div>
                    {showInvoicePdf.discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-500">
                        <span>Campaign Discount</span>
                        <span>-{formatCurrency(showInvoicePdf.discountAmount, showInvoicePdf.currency)}</span>
                      </div>
                    )}
                    <div className="pt-2.5 border-t border-zinc-200 dark:border-zinc-800 flex justify-between font-bold text-sm text-zinc-900 dark:text-zinc-50">
                      <span>Total Amount Settled</span>
                      <span>{formatCurrency(showInvoicePdf.total, showInvoicePdf.currency)}</span>
                    </div>
                  </div>
                </div>

                {/* Private terms and payment coordinates */}
                <div className="mt-8 pt-4.5 border-t border-dashed border-zinc-150 dark:border-zinc-900/50">
                  <p className="uppercase text-[9px] font-bold text-zinc-405 tracking-wider">Payment terms coord</p>
                  <p className="mt-1 font-medium">{showInvoicePdf.paymentTerms}</p>
                  <p className="mt-1 text-zinc-460 leading-relaxed text-[11px]">{showInvoicePdf.notes || "Net 15 days payout setup."}</p>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 flex justify-end gap-3 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    alert("This simulates downloading invoice PDF coordinates. In production, PDF-kits download seamlessly.");
                  }}
                  className="px-4.5 py-2.5 rounded-xl border border-zinc-200 text-zinc-650 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-350 cursor-pointer"
                >
                  Backup Offline PDF
                </button>
                <button
                  type="button"
                  onClick={() => setShowInvoicePdf(null)}
                  className="px-4.5 py-2.5 rounded-xl bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer"
                >
                  Close preview page
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Invoice creator sliding frame */}
      {showBuilder && (
        <>
          <div className="fixed inset-0 z-35 bg-black/40 backdrop-blur-sm" onClick={() => setShowBuilder(false)} />
          <div className="fixed inset-y-0 right-0 z-40 w-full max-w-lg border-l border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-5">
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Generate Client Invoice</h3>
                <button
                  onClick={() => setShowBuilder(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <form onSubmit={handleSaveInvoice} className="space-y-4">
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Invoice Reference No</label>
                    <input
                      type="text"
                      required
                      value={invoiceNo}
                      onChange={(e) => setInvoiceNo(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Due Date</label>
                    <input
                      type="date"
                      required
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Target Client</label>
                    <select
                      required
                      value={clientSelection}
                      onChange={(e) => setClientSelection(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                    >
                      <option value="">Select Company...</option>
                      {clients.map((c) => (
                        <option key={c.id} value={c.id}>{c.company}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Billing Currency</label>
                    <select
                      value={currencySelection}
                      onChange={(e) => setCurrencySelection(e.target.value as CurrencyCode)}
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

                {/* Scope line item builder */}
                <div className="border border-zinc-150 rounded-xl p-3 bg-zinc-50/50 dark:border-zinc-900/60">
                  <p className="text-[10px] uppercase font-bold text-zinc-400 mb-2 tracking-wide">Create Service Line Items</p>
                  
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="e.g. Framer motion viewport optimizations and triggers"
                      value={itemDesc}
                      onChange={(e) => setItemDesc(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                    
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="number"
                        min="1"
                        placeholder="Qty"
                        value={itemQty || ""}
                        onChange={(e) => setItemQty(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                      />
                      <input
                        type="number"
                        placeholder="Unit rate"
                        value={itemRate || ""}
                        onChange={(e) => setItemRate(Number(e.target.value))}
                        className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={handleAddItem}
                      className="w-full py-2 rounded-xl border border-blue-600/30 hover:bg-blue-50 dark:border-zinc-800 dark:hover:bg-zinc-900 text-xs font-semibold text-blue-600 dark:text-blue-400 cursor-pointer transition-colors"
                    >
                      Confirm Line Item
                    </button>
                  </div>

                  {/* Confirmed items list */}
                  {itemsList.length > 0 && (
                    <div className="mt-4 border-t border-zinc-200 pt-3 space-y-1 max-h-[100px] overflow-y-auto">
                      {itemsList.map((item, index) => (
                        <div key={index} className="flex justify-between items-center text-xs text-zinc-650 p-1 bg-white dark:bg-zinc-900 rounded-lg border border-zinc-100/40">
                          <span className="truncate flex-1 max-w-[280px] dark:text-zinc-350">{item.quantity}x {item.description}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(index)}
                            className="text-rose-500 p-1 hover:text-rose-700"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Tax rate (%)</label>
                    <input
                      type="number"
                      value={taxRate}
                      onChange={(e) => setTaxRate(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Discount Amount</label>
                    <input
                      type="number"
                      value={discountAmount || ""}
                      onChange={(e) => setDiscountAmount(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Builder Notes and Payout coordinates</label>
                  <textarea
                    rows={2}
                    placeholder="Provide swift accounts, wire routing details, or UPI tags..."
                    value={builderNotes}
                    onChange={(e) => setBuilderNotes(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950"
                  />
                </div>

                {/* Subtotal review display */}
                <div className="pt-3 border-t border-zinc-100 dark:border-zinc-900 text-right text-xs">
                  <span className="text-zinc-400 uppercase text-[9px] block">Sum Subtotal:</span>
                  <span className="font-bold text-zinc-900 dark:text-zinc-50 block mt-1">
                    {formatCurrency(calculateSubtotal(), currencySelection)}
                  </span>
                </div>

                <div className="flex gap-3 justify-end pt-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowBuilder(false)}
                    className="px-4 py-2 rounded-xl border border-zinc-200 text-zinc-650 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={itemsList.length === 0}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 cursor-pointer shadow-glow"
                  >
                    Generate Invoice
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
