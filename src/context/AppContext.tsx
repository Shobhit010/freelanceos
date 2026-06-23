import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Client,
  Project,
  Invoice,
  Expense,
  TimeLog,
  DocumentVaultItem,
  AppNotification,
  Proposal,
  BusinessGoals,
  CurrencyCode,
  CURRENCY_MAP
} from "../types";
import {
  INITIAL_CLIENTS,
  INITIAL_PROJECTS,
  INITIAL_INVOICES,
  INITIAL_EXPENSES,
  INITIAL_TIME_LOGS,
  INITIAL_DOCUMENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_GOALS,
  INITIAL_PROPOSALS,
  STATIC_SMART_INSIGHTS
} from "../lib/mockData";

interface AppContextType {
  clients: Client[];
  projects: Project[];
  invoices: Invoice[];
  expenses: Expense[];
  timeLogs: TimeLog[];
  documents: DocumentVaultItem[];
  notifications: AppNotification[];
  proposals: Proposal[];
  goals: BusinessGoals;
  insights: string;
  isGeneratingInsights: boolean;
  baseCurrency: CurrencyCode;
  
  setBaseCurrency: (c: CurrencyCode) => void;
  addClient: (c: Omit<Client, "id" | "projectCount" | "lifetimeRevenue" | "pendingAmount" | "contractsCount" | "createdAt">) => void;
  updateClientStatus: (id: string, status: Client["status"]) => void;
  deleteClient: (id: string) => void;
  
  addProject: (p: Omit<Project, "id" | "progress" | "filesCount">) => void;
  updateProjectStatus: (id: string, status: Project["status"]) => void;
  toggleDeliverable: (projectId: string, deliverableId: string) => void;
  addDeliverable: (projectId: string, title: string) => void;
  deleteProject: (id: string) => void;
  
  addInvoice: (inv: Omit<Invoice, "id" | "total" | "subtotal" | "taxAmount">) => void;
  updateInvoiceStatus: (id: string, status: Invoice["status"]) => void;
  deleteInvoice: (id: string) => void;
  
  addExpense: (e: Omit<Expense, "id" | "receiptAttached">, receiptAttached: boolean) => void;
  deleteExpense: (id: string) => void;
  
  addTimeLog: (log: Omit<TimeLog, "id" | "date">) => void;
  deleteTimeLog: (id: string) => void;
  
  addDocument: (doc: Omit<DocumentVaultItem, "id" | "dateAdded" | "size">, sizeString: string) => void;
  deleteDocument: (id: string) => void;
  
  markNotificationRead: (id: string) => void;
  clearNotification: (id: string) => void;
  
  addProposal: (prop: Omit<Proposal, "id" | "status">) => void;
  updateProposalStatus: (id: string, status: Proposal["status"]) => void;
  
  updateGoals: (g: Partial<BusinessGoals>) => void;
  generateInsights: () => Promise<void>;
  resetDatabase: () => void;
  
  // Multi-currency helper: Convert any value to selected baseCurrency
  convertValue: (amount: number, fromCurrency: CurrencyCode, toCurrency: CurrencyCode) => number;
  formatCurrency: (amount: number, currency: CurrencyCode) => string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  // Load initial values from localStorage or default to Seeds
  const [clients, setClients] = useState<Client[]>(() => {
    const local = localStorage.getItem("fos_clients");
    return local ? JSON.parse(local) : INITIAL_CLIENTS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const local = localStorage.getItem("fos_projects");
    return local ? JSON.parse(local) : INITIAL_PROJECTS;
  });

  const [invoices, setInvoices] = useState<Invoice[]>(() => {
    const local = localStorage.getItem("fos_invoices");
    return local ? JSON.parse(local) : INITIAL_INVOICES;
  });

  const [expenses, setExpenses] = useState<Expense[]>(() => {
    const local = localStorage.getItem("fos_expenses");
    return local ? JSON.parse(local) : INITIAL_EXPENSES;
  });

  const [timeLogs, setTimeLogs] = useState<TimeLog[]>(() => {
    const local = localStorage.getItem("fos_time_logs");
    return local ? JSON.parse(local) : INITIAL_TIME_LOGS;
  });

  const [documents, setDocuments] = useState<DocumentVaultItem[]>(() => {
    const local = localStorage.getItem("fos_documents");
    return local ? JSON.parse(local) : INITIAL_DOCUMENTS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const local = localStorage.getItem("fos_notifications");
    return local ? JSON.parse(local) : INITIAL_NOTIFICATIONS;
  });

  const [proposals, setProposals] = useState<Proposal[]>(() => {
    const local = localStorage.getItem("fos_proposals");
    return local ? JSON.parse(local) : INITIAL_PROPOSALS;
  });

  const [goals, setGoals] = useState<BusinessGoals>(() => {
    const local = localStorage.getItem("fos_goals");
    return local ? JSON.parse(local) : INITIAL_GOALS;
  });

  const [insights, setInsights] = useState<string>(() => {
    const local = localStorage.getItem("fos_insights");
    return local ? local : STATIC_SMART_INSIGHTS;
  });

  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);
  const [baseCurrency, setBaseCurrency] = useState<CurrencyCode>(() => {
    const local = localStorage.getItem("fos_base_currency") as CurrencyCode;
    return local || "INR";
  });

  // Sync state stores to localStorage on change
  useEffect(() => {
    localStorage.setItem("fos_clients", JSON.stringify(clients));
  }, [clients]);

  useEffect(() => {
    localStorage.setItem("fos_projects", JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem("fos_invoices", JSON.stringify(invoices));
  }, [invoices]);

  useEffect(() => {
    localStorage.setItem("fos_expenses", JSON.stringify(expenses));
  }, [expenses]);

  useEffect(() => {
    localStorage.setItem("fos_time_logs", JSON.stringify(timeLogs));
  }, [timeLogs]);

  useEffect(() => {
    localStorage.setItem("fos_documents", JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem("fos_notifications", JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem("fos_proposals", JSON.stringify(proposals));
  }, [proposals]);

  useEffect(() => {
    localStorage.setItem("fos_goals", JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem("fos_insights", insights);
  }, [insights]);

  useEffect(() => {
    localStorage.setItem("fos_base_currency", baseCurrency);
  }, [baseCurrency]);

  // Recalculates dynamically Client project counts, lifetime revenue, and outstanding pending
  useEffect(() => {
    const updatedClients = clients.map((client) => {
      const clientProjects = projects.filter((p) => p.clientId === client.id);
      const clientInvoices = invoices.filter((inv) => inv.clientId === client.id);
      
      const lifetime = clientInvoices
        .filter((inv) => inv.status === "Paid")
        .reduce((sum, inv) => sum + convertValue(inv.subtotal, inv.currency, client.currency), 0);
        
      const pending = clientInvoices
        .filter((inv) => inv.status === "Pending" || inv.status === "Overdue")
        .reduce((sum, inv) => sum + convertValue(inv.total, inv.currency, client.currency), 0);

      const contracts = documents.filter((doc) => doc.associatedClientId === client.id && doc.category === "Contract").length;

      return {
        ...client,
        projectCount: clientProjects.length,
        lifetimeRevenue: Math.round(lifetime),
        pendingAmount: Math.round(pending),
        contractsCount: contracts,
      };
    });

    // Prevent infinite cycles by deep comparing or checking if changed
    const cacheStr = JSON.stringify(clients.map(c => ({ id: c.id, pc: c.projectCount, lr: c.lifetimeRevenue, pa: c.pendingAmount, cc: c.contractsCount })));
    const nextStr = JSON.stringify(updatedClients.map(c => ({ id: c.id, pc: c.projectCount, lr: c.lifetimeRevenue, pa: c.pendingAmount, cc: c.contractsCount })));
    
    if (cacheStr !== nextStr) {
      setClients(updatedClients);
    }
  }, [projects, invoices, documents]);

  // Convert values between any currency code utilizing base conversion matrix
  function convertValue(amount: number, fromCurrency: CurrencyCode, toCurrency: CurrencyCode): number {
    if (fromCurrency === toCurrency) return amount;
    const amountInINR = amount * CURRENCY_MAP[fromCurrency].rateToINR;
    return amountInINR / CURRENCY_MAP[toCurrency].rateToINR;
  }

  // Beautifully format native currency formatting
  function formatCurrency(amount: number, currency: CurrencyCode): string {
    const symbol = CURRENCY_MAP[currency].symbol;
    const formattedNum = new Intl.NumberFormat(
      currency === "INR" ? "en-IN" : "en-US",
      { maximumFractionDigits: 0 }
    ).format(amount);
    return `${symbol}${formattedNum}`;
  }

  // --- Client CRUD ---
  const addClient = (c: Omit<Client, "id" | "projectCount" | "lifetimeRevenue" | "pendingAmount" | "contractsCount" | "createdAt">) => {
    const newClient: Client = {
      ...c,
      id: "cli_" + Date.now(),
      projectCount: 0,
      lifetimeRevenue: 0,
      pendingAmount: 0,
      contractsCount: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setClients((old) => [newClient, ...old]);

    addSystemNotification({
      title: "👥 New Client Created",
      description: `Integrated ${c.company} into your core freelance dashboard.`,
      category: "general"
    });
  };

  const updateClientStatus = (id: string, status: Client["status"]) => {
    setClients((old) => old.map((cli) => (cli.id === id ? { ...cli, status } : cli)));
  };

  const deleteClient = (id: string) => {
    setClients((old) => old.filter((cli) => cli.id !== id));
  };

  // --- Projects Actions ---
  const addProject = (p: Omit<Project, "id" | "progress" | "filesCount">) => {
    const newProj: Project = {
      ...p,
      id: "prj_" + Date.now(),
      progress: p.deliverables.length > 0 
        ? Math.round((p.deliverables.filter(d => d.completed).length / p.deliverables.length) * 100) 
        : 0,
      filesCount: 0
    };
    setProjects((old) => [newProj, ...old]);

    addSystemNotification({
      title: "🚀 New Project Initiated",
      description: `Started ${p.name} with ${p.clientName}.`,
      category: "deadline"
    });
  };

  const updateProjectStatus = (id: string, status: Project["status"]) => {
    setProjects((old) => old.map((p) => {
      if (p.id !== id) return p;
      if (status === "Completed") {
        addSystemNotification({
          title: "🎉 Project Completed!",
          description: `Excellent! You completed: ${p.name}.`,
          category: "deadline"
        });
      }
      return { ...p, status };
    }));
  };

  const toggleDeliverable = (projectId: string, deliverableId: string) => {
    setProjects((old) =>
      old.map((p) => {
        if (p.id !== projectId) return p;
        const deliverables = p.deliverables.map((item) =>
          item.id === deliverableId ? { ...item, completed: !item.completed } : item
        );
        const progress = Math.round(
          (deliverables.filter((d) => d.completed).length / deliverables.length) * 100
        );
        return { ...p, deliverables, progress };
      })
    );
  };

  const addDeliverable = (projectId: string, title: string) => {
    setProjects((old) =>
      old.map((p) => {
        if (p.id !== projectId) return p;
        const deliverables = [
          ...p.deliverables,
          { id: `deliv_${Date.now()}`, title, completed: false }
        ];
        const progress = Math.round(
          (deliverables.filter((d) => d.completed).length / deliverables.length) * 100
        );
        return { ...p, deliverables, progress };
      })
    );
  };

  const deleteProject = (id: string) => {
    setProjects((old) => old.filter((p) => p.id !== id));
  };

  // --- Invoices Actions ---
  const addInvoice = (inv: Omit<Invoice, "id" | "total" | "subtotal" | "taxAmount">) => {
    const subtotal = inv.items.reduce((sum, item) => sum + item.quantity * item.rate, 0);
    const taxAmount = Math.round(subtotal * (inv.taxRate / 100));
    const total = subtotal + taxAmount - inv.discountAmount;

    const newInv: Invoice = {
      ...inv,
      id: "inv_" + Date.now(),
      subtotal,
      taxAmount,
      total,
    };
    
    setInvoices((old) => [newInv, ...old]);

    addSystemNotification({
      title: "🧾 Invoice Generated",
      description: `Created invoice ${inv.invoiceNumber} for ${inv.clientName}.`,
      category: "invoice"
    });
  };

  const updateInvoiceStatus = (id: string, status: Invoice["status"]) => {
    setInvoices((old) =>
      old.map((inv) => {
        if (inv.id !== id) return inv;
        
        if (status === "Paid") {
          addSystemNotification({
            title: "💰 Payment Celebrated!",
            description: `Invoice ${inv.invoiceNumber} (₹${inv.total.toLocaleString()}) has been marked as fully PAID.`,
            category: "payment"
          });
        }
        return { ...inv, status };
      })
    );
  };

  const deleteInvoice = (id: string) => {
    setInvoices((old) => old.filter((inv) => inv.id !== id));
  };

  // --- Expense Tracking ---
  const addExpense = (e: Omit<Expense, "id" | "receiptAttached">, receiptAttached: boolean) => {
    const newExp: Expense = {
      ...e,
      id: "exp_" + Date.now(),
      receiptAttached
    };
    setExpenses((old) => [newExp, ...old]);

    addSystemNotification({
      title: "💸 Expense Logged",
      description: `${e.description} of ${formatCurrency(e.amount, e.currency)} added to expenses.`,
      category: "general"
    });
  };

  const deleteExpense = (id: string) => {
    setExpenses((old) => old.filter((exp) => exp.id !== id));
  };

  // --- Time Tracking ---
  const addTimeLog = (log: Omit<TimeLog, "id" | "date">) => {
    const newLog: TimeLog = {
      ...log,
      id: "log_" + Date.now(),
      date: new Date().toISOString().split("T")[0]
    };
    setTimeLogs((old) => [newLog, ...old]);

    if (log.isBillable && log.projectName) {
      addSystemNotification({
        title: "⏱ Billable Session Logged",
        description: `Logged ${log.hours}h ${log.minutes}m on ${log.projectName}.`,
        category: "meeting"
      });
    }
  };

  const deleteTimeLog = (id: string) => {
    setTimeLogs((old) => old.filter((log) => log.id !== id));
  };

  // --- Document Vault ---
  const addDocument = (doc: Omit<DocumentVaultItem, "id" | "dateAdded" | "size">, sizeString: string) => {
    const newDoc: DocumentVaultItem = {
      ...doc,
      id: "doc_" + Date.now(),
      dateAdded: new Date().toISOString().split("T")[0],
      size: sizeString,
    };
    setDocuments((old) => [newDoc, ...old]);

    addSystemNotification({
      title: "📂 Vault Document Saved",
      description: `Safely archived ${doc.name} under ${doc.category}.`,
      category: "general"
    });
  };

  const deleteDocument = (id: string) => {
    setDocuments((old) => old.filter((doc) => doc.id !== id));
  };

  // --- Proposal Handling ---
  const addProposal = (prop: Omit<Proposal, "id" | "status">) => {
    const newProp: Proposal = {
      ...prop,
      id: "prop_" + Date.now(),
      status: "Draft"
    };
    setProposals((old) => [newProp, ...old]);
  };

  const updateProposalStatus = (id: string, status: Proposal["status"]) => {
    setProposals((old) =>
      old.map((p) => {
        if (p.id !== id) return p;
        if (status === "Accepted") {
          addSystemNotification({
            title: "📈 Proposal Accepted!",
            description: `Kabir signed! Proposal for Alpha Consulting accepted.`,
            category: "payment"
          });
        }
        return { ...p, status };
      })
    );
  };

  // --- Goals Optimization ---
  const updateGoals = (g: Partial<BusinessGoals>) => {
    setGoals((old) => ({ ...old, ...g }));
  };

  // --- Helper to inject core notification alerts ---
  const addSystemNotification = (n: { title: string; description: string; category: AppNotification["category"] }) => {
    const newNot: AppNotification = {
      id: "not_" + Date.now(),
      title: n.title,
      description: n.description,
      category: n.category,
      isRead: false,
      timeLeft: "Just now"
    };
    setNotifications((old) => [newNot, ...old]);
  };

  const markNotificationRead = (id: string) => {
    setNotifications((old) => old.map((n) => (n.id === id ? { ...n, isRead: true } : n)));
  };

  const clearNotification = (id: string) => {
    setNotifications((old) => old.filter((n) => n.id !== id));
  };

  // --- Live Gemini API Calls ---
  const generateInsights = async () => {
    setIsGeneratingInsights(true);
    try {
      const response = await fetch("/api/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clients,
          projects,
          invoices,
          expenses,
          goals,
          timeLogs,
        }),
      });
      const data = await response.json();
      if (data.success && data.insights) {
        setInsights(data.insights);
      } else if (data.error) {
        // Safe recover with fallback
        setInsights(`### 🧠 Executive Financial Audit\n\n**API Server Offline**\n\n${data.insights || 'Please verify config.'}`);
      }
    } catch (e: any) {
      console.error(e);
      setInsights("### 🧠 Connection Error\n\nCould not communicate with the fullstack background server on port 3000. Under offline development, standard backup reports remain available.");
    } finally {
      setIsGeneratingInsights(false);
    }
  };

  // Reset entire database to default seeds
  const resetDatabase = () => {
    setClients(INITIAL_CLIENTS);
    setProjects(INITIAL_PROJECTS);
    setInvoices(INITIAL_INVOICES);
    setExpenses(INITIAL_EXPENSES);
    setTimeLogs(INITIAL_TIME_LOGS);
    setDocuments(INITIAL_DOCUMENTS);
    setNotifications(INITIAL_NOTIFICATIONS);
    setGoals(INITIAL_GOALS);
    setProposals(INITIAL_PROPOSALS);
    setInsights(STATIC_SMART_INSIGHTS);
    setBaseCurrency("INR");

    addSystemNotification({
      title: "🛠 Database Reinitialized",
      description: "All client files, active metrics, ledger books, and demo counters are restored.",
      category: "general"
    });
  };

  return (
    <AppContext.Provider
      value={{
        clients,
        projects,
        invoices,
        expenses,
        timeLogs,
        documents,
        notifications,
        proposals,
        goals,
        insights,
        isGeneratingInsights,
        baseCurrency,
        setBaseCurrency,
        addClient,
        updateClientStatus,
        deleteClient,
        addProject,
        updateProjectStatus,
        toggleDeliverable,
        addDeliverable,
        deleteProject,
        addInvoice,
        updateInvoiceStatus,
        deleteInvoice,
        addExpense,
        deleteExpense,
        addTimeLog,
        deleteTimeLog,
        addDocument,
        deleteDocument,
        markNotificationRead,
        clearNotification,
        addProposal,
        updateProposalStatus,
        updateGoals,
        generateInsights,
        resetDatabase,
        convertValue,
        formatCurrency,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used inside the AppProvider");
  }
  return context;
}
