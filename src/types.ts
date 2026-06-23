export type CurrencyCode = "INR" | "USD" | "EUR" | "GBP" | "AED";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateToINR: number; // For portfolio-wide unified reporting
}

export const CURRENCY_MAP: Record<CurrencyCode, CurrencyConfig> = {
  INR: { code: "INR", symbol: "₹", rateToINR: 1 },
  USD: { code: "USD", symbol: "$", rateToINR: 83.5 },
  EUR: { code: "EUR", symbol: "€", rateToINR: 89.2 },
  GBP: { code: "GBP", symbol: "£", rateToINR: 105.8 },
  AED: { code: "AED", symbol: "د.إ", rateToINR: 22.7 },
};

export type ClientStatus = "Active" | "Inactive" | "Lead" | "OnHold";

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: ClientStatus;
  projectCount: number;
  lifetimeRevenue: number;
  pendingAmount: number;
  notes: string;
  currency: CurrencyCode;
  contractsCount: number;
  avatarUrl?: string;
  createdAt: string;
}

export type ProjectStatus = "Leads" | "Planning" | "In Progress" | "Review" | "Completed";

export interface Project {
  id: string;
  name: string;
  clientId: string;
  clientName: string; // Cached for quick display
  status: ProjectStatus;
  startDate: string;
  deadline: string;
  budget: number;
  currency: CurrencyCode;
  deliverables: { id: string; title: string; completed: boolean }[];
  progress: number; // Derived or explicit
  notes?: string;
  tags?: string[];
  filesCount: number;
}

export type InvoiceStatus = "Paid" | "Pending" | "Overdue";

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  rate: number;
  amount: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  clientId: string;
  clientName: string;
  clientCompany: string;
  clientEmail: string;
  issueDate: string;
  dueDate: string;
  items: InvoiceItem[];
  subtotal: number;
  taxRate: number; // e.g. 18 for GST
  taxAmount: number;
  discountAmount: number;
  total: number;
  currency: CurrencyCode;
  status: InvoiceStatus;
  notes?: string;
  paymentTerms?: string;
}

export type ExpenseCategory = "software" | "hardware" | "marketing" | "office" | "taxes" | "other";

export interface Expense {
  id: string;
  description: string;
  category: ExpenseCategory;
  amount: number;
  currency: CurrencyCode;
  date: string;
  vendor?: string;
  receiptAttached: boolean;
}

export interface TimeLog {
  id: string;
  description: string;
  hours: number;
  minutes: number;
  isBillable: boolean;
  date: string;
  projectId?: string;
  projectName?: string;
  clientId?: string;
  clientName?: string;
  hourlyRate?: number;
}

export interface BusinessGoals {
  monthlyRevenue: number;
  monthlyRevenueTarget: number;
  annualRevenue: number;
  annualRevenueTarget: number;
  savedClientsCount: number;
  targetClientsCount: number;
  savingsGoal: number;
  savingsTarget: number;
  projectsGoal: number;
  projectsTarget: number;
}

export type DocumentCategory = "Contract" | "Proposal" | "Receipt" | "Tax" | "Agreement";

export interface DocumentVaultItem {
  id: string;
  name: string;
  category: DocumentCategory;
  dateAdded: string;
  size: string;
  fileType: string;
  associatedClientId?: string;
  associatedClientName?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  category: "invoice" | "deadline" | "meeting" | "payment" | "general";
  isRead: boolean;
  timeLeft: string; // e.g. "Tomorrow", "1 hour ago", "Just now"
  actionUrl?: string;
}

export interface FreelancerHealthScore {
  score: number; // 0-100
  grade: "A+" | "A" | "B" | "C" | "D" | "F";
  factors: {
    title: string;
    description: string;
    status: "good" | "warning" | "optimized";
  }[];
}

export interface Proposal {
  id: string;
  title: string;
  clientName: string;
  clientCompany: string;
  scope: string;
  pricingType: "Fixed" | "Hourly" | "Retainer";
  amount: number;
  currency: CurrencyCode;
  milestones: { id: string; title: string; budget: number }[];
  timeline: string;
  terms: string;
  status: "Draft" | "Sent" | "Accepted" | "Declined";
}
