import React, { useState, useRef } from "react";
import { useApp } from "../context/AppContext";
import { DocumentVaultItem, DocumentCategory } from "../types";
import {
  Search,
  Plus,
  FileText,
  FileCode,
  Download,
  Trash2,
  X,
  UploadCloud,
  FileSignature,
  DollarSign,
  Briefcase,
  AlertCircle
} from "lucide-react";

export default function DocumentVault() {
  const { documents, addDocument, deleteDocument } = useApp();
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState<string>("All");
  const [showUploadModal, setShowUploadModal] = useState(false);

  // Drag and Drop State
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // New Document modal state
  const [docName, setDocName] = useState("");
  const [docCategory, setDocCategory] = useState<DocumentCategory>("Contract");
  const [docClientId, setDocClientId] = useState("");
  const [selectedFileName, setSelectedFileName] = useState("");

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSelectedFileName(file.name);
      if (!docName) {
        // Strip extension for clean display
        setDocName(file.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSelectedFileName(file.name);
      if (!docName) {
        setDocName(file.name.replace(/\.[^/.]+$/, ""));
      }
    }
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!docName.trim()) return;

    // Simulate link generators
    const simulationLinks = [
      "https://example.com/vault/secured-contract.pdf",
      "https://example.com/vault/strategic-proposal-final.pdf",
      "https://example.com/vault/invoice-summary-q2.pdf"
    ];
    const pickedUrl = simulationLinks[Math.floor(Math.random() * simulationLinks.length)];

    addDocument({
      name: docName.trim(),
      category: docCategory,
      fileType: "pdf",
      associatedClientName: docClientId || "Acme Corp"
    }, "1.4 MB");

    // Reset state
    setShowUploadModal(false);
    setDocName("");
    setDocCategory("Contract");
    setDocClientId("");
    setSelectedFileName("");
  };

  const filteredDocs = documents.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterCategory === "All" || doc.category === filterCategory;
    return matchesSearch && matchesFilter;
  });

  const getCategoryIcon = (category: DocumentCategory) => {
    switch (category) {
      case "Contract":
        return <FileSignature className="h-4.5 w-4.5 text-blue-500" />;
      case "Proposal":
        return <Briefcase className="h-4.5 w-4.5 text-purple-500" />;
      case "Receipt":
        return <DollarSign className="h-4.5 w-4.5 text-emerald-500" />;
      default:
        return <FileText className="h-4.5 w-4.5 text-zinc-500" />;
    }
  };

  return (
    <div className="fade-in space-y-6">
      
      {/* Action panel head */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 dark:border-zinc-900 pb-5">
        <div>
          <h1 className="font-display text-2xl font-semibold text-zinc-900 dark:text-zinc-50">Document Vault</h1>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">Archive legal client agreements, NDAs, proposal drafts, expense receipts, and government tax declarations.</p>
        </div>
        <button
          onClick={() => setShowUploadModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer shadow-glow transition-all"
        >
          <Plus className="h-4 w-4" />
          Upload Secure Document
        </button>
      </div>

      {/* Vault Category and search filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Filter Categories pills */}
        <div className="flex bg-zinc-100 rounded-xl p-1 dark:bg-zinc-900 text-xs shrink-0 font-medium">
          {["All", "Contract", "Proposal", "Receipt", "Tax"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                filterCategory === cat
                  ? "bg-white text-zinc-950 shadow-sm dark:bg-zinc-800 dark:text-zinc-50"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
              }`}
            >
              {cat}s
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search document names..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9.5 pr-4 py-2 rounded-xl border border-zinc-200 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
          />
        </div>
      </div>

      {/* Documents layout or directory rows */}
      {filteredDocs.length === 0 ? (
        <div className="text-center rounded-2xl border border-dashed border-zinc-200 p-12 dark:border-zinc-800">
          <UploadCloud className="mx-auto h-8 w-8 text-zinc-300 dark:text-zinc-700" />
          <p className="text-sm font-semibold text-zinc-700 dark:text-zinc-300 mt-3">No documents archived</p>
          <p className="text-xs text-zinc-400 mt-1">Adjust search parameters or drag-and-drop secure assets above.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredDocs.map((doc) => (
            <div
              key={doc.id}
              className="group relative rounded-2xl border border-zinc-100 bg-white p-5 shadow-premium hover:border-zinc-200 dark:border-zinc-900 dark:bg-zinc-950 hover:dark:border-zinc-850 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Meta details */}
                <div className="flex items-center justify-between">
                  <div className="rounded-xl bg-zinc-50 p-2 dark:bg-zinc-900">
                    {getCategoryIcon(doc.category)}
                  </div>
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{doc.size}</span>
                </div>

                {/* Content heading info */}
                <div className="mt-4">
                  <h4 className="text-xs font-bold text-zinc-800 dark:text-zinc-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-1 leading-snug">
                    {doc.name}
                  </h4>
                  <p className="text-[10px] text-zinc-400 mt-1">Category: <span className="font-semibold text-zinc-500">{doc.category}</span></p>
                  <p className="text-[10px] text-zinc-400">Owner client company: {doc.associatedClientName || "General"}</p>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-5 border-t border-zinc-50 pt-3.5 dark:border-zinc-900/40 flex items-center justify-between">
                <span className="text-[9px] text-zinc-400">Uploaded {doc.dateAdded}</span>
                
                <div className="flex items-center gap-1">
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-50 hover:text-zinc-800 dark:hover:bg-zinc-900 dark:hover:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                  
                  <button
                    onClick={() => {
                      if (confirm(`Archive doc summary ${doc.name}?`)) deleteDocument(doc.id);
                    }}
                    className="rounded-lg p-2 text-zinc-300 hover:bg-zinc-50 hover:text-rose-600 dark:hover:bg-zinc-900 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Drag, drop and click manual file uploader dialog modal */}
      {showUploadModal && (
        <>
          <div className="fixed inset-0 z-35 bg-black/40 backdrop-blur-sm" onClick={() => setShowUploadModal(false)} />
          <div className="fixed inset-0 z-45 flex items-center justify-center p-4">
            <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex justify-between items-center pb-4 border-b border-zinc-100 dark:border-zinc-900 mb-5">
                <h3 className="font-display font-semibold text-zinc-900 dark:text-zinc-50">Upload Secure Document</h3>
                <button
                  onClick={() => setShowUploadModal(false)}
                  className="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-4">
                
                {/* Drag and drop interactive canvas selection */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-2xl p-7 text-center cursor-pointer transition-all ${
                    isDragging 
                      ? "border-blue-500 bg-blue-50/10" 
                      : "border-zinc-200 bg-zinc-50/50 hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-900/30"
                  }`}
                >
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleFileSelect}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.png,.jpg"
                  />
                  
                  <UploadCloud className="mx-auto h-10 w-10 text-zinc-400 mb-2.5" />
                  
                  {selectedFileName ? (
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-emerald-500">Selected file:</p>
                      <p className="text-[11px] text-zinc-700 bg-white dark:bg-zinc-950 dark:text-zinc-300 p-1.5 rounded-lg border border-zinc-200/50">
                        {selectedFileName}
                      </p>
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-300">
                        Drag and drop file here, or click to browse
                      </p>
                      <p className="text-[10px] text-zinc-400 mt-1">
                        Supports PDF, PNG, JPG, DOCX, XLSX (Up to 15MB)
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Document Display Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Marketing NDA Master Terms Draft"
                    value={docName}
                    onChange={(e) => setDocName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Doc Category</label>
                    <select
                      value={docCategory}
                      onChange={(e) => setDocCategory(e.target.value as DocumentCategory)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-250"
                    >
                      <option value="Contract">NDA / Contract Agreement</option>
                      <option value="Proposal">Campaign Proposal File</option>
                      <option value="Receipt">Expense Receipt Ledger</option>
                      <option value="Tax">Government Tax Forms</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Client Authorization</label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Corporation"
                      value={docClientId}
                      onChange={(e) => setDocClientId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-zinc-250 bg-white text-xs text-zinc-800 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200"
                    />
                  </div>
                </div>

                {/* Secure storage warning note */}
                <div className="rounded-xl bg-zinc-50 p-3 dark:bg-zinc-900/40 flex items-start gap-2.5">
                  <AlertCircle className="h-4 w-4 text-zinc-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-zinc-400 leading-normal">
                    Secure documents are encrypted in sandbox directories complying with ISO 27001 constraints.
                  </p>
                </div>

                <div className="flex gap-3 justify-end pt-3 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setShowUploadModal(false)}
                    className="px-4 py-2 rounded-xl border border-zinc-200 text-zinc-650 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-400 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!docName}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white disabled:opacity-50 cursor-pointer shadow-glow"
                  >
                    Confirm Upload Cache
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
