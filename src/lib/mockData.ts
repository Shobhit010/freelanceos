import { Client, Project, Invoice, Expense, TimeLog, DocumentVaultItem, AppNotification, Proposal, BusinessGoals } from "@/src/types";

export const INITIAL_CLIENTS: Client[] = [
  {
    id: "c1",
    name: "Acme Technologies",
    company: "Acme Corporation",
    email: "billing@acme.com",
    phone: "+91 98765 43210",
    status: "Active",
    projectCount: 4,
    lifetimeRevenue: 240000,
    pendingAmount: 35000,
    notes: "Key enterprise client for SaaS web portals. Always requests strict deliverables. Prefers Zoom communication on Mondays at 4 PM.",
    currency: "INR",
    contractsCount: 2,
    avatarUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-01-10",
  },
  {
    id: "c2",
    name: "Sarah Jenkins",
    company: "Bolt Design Agency",
    email: "sarah@bolt.design",
    phone: "+1 (555) 345-2311",
    status: "Active",
    projectCount: 2,
    lifetimeRevenue: 135000,
    pendingAmount: 7000, // INR ₹7,000 equivalent / outstanding
    notes: "Premium design-to-code collabs. Highly collaborative and fast invoice approvals.",
    currency: "USD",
    contractsCount: 1,
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-02-15",
  },
  {
    id: "c3",
    name: "Vikram Mehta",
    company: "DevFlow Labs",
    email: "vikram@devflow.in",
    phone: "+91 87654 32109",
    status: "Active",
    projectCount: 1,
    lifetimeRevenue: 85000,
    pendingAmount: 0,
    notes: "Provides periodic React mentoring and Node backend infrastructure consulting.",
    currency: "INR",
    contractsCount: 1,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-03-01",
  },
  {
    id: "c4",
    name: "Elena Rostova",
    company: "Serene Life Co.",
    email: "elena@serene.org",
    phone: "+49 172 8882910",
    status: "Active",
    projectCount: 1,
    lifetimeRevenue: 110000,
    pendingAmount: 0,
    notes: "Custom mobile meditation app consulting. Highly appreciative of micro-animations.",
    currency: "EUR",
    contractsCount: 1,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-03-24",
  },
  {
    id: "c5",
    name: "Zenith Creative",
    company: "Zenith Studio",
    email: "hello@zenith.io",
    phone: "+971 4 555 4321",
    status: "Active",
    projectCount: 2,
    lifetimeRevenue: 95000,
    pendingAmount: 0,
    notes: "Branding suite, typography advisory, and motion engineering project.",
    currency: "AED",
    contractsCount: 2,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-04-05",
  },
  {
    id: "c6",
    name: "Alex Rivera",
    company: "HyperScale Corp",
    email: "alex@hyperscale.io",
    phone: "+1 (555) 762-1092",
    status: "Active",
    projectCount: 1,
    lifetimeRevenue: 180000,
    pendingAmount: 0,
    notes: "Growth hacking analytics landing page. High performance visual requirement.",
    currency: "USD",
    contractsCount: 1,
    avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-04-20",
  },
  {
    id: "c7",
    name: "Kabir Roy",
    company: "Alpha Consulting",
    email: "kabir@alphaconsulting.co",
    phone: "+91 91122 33445",
    status: "Lead",
    projectCount: 0,
    lifetimeRevenue: 0,
    pendingAmount: 0,
    notes: "Warm lead interested in Next.js corporate portals. Sent standard onboarding proposal.",
    currency: "INR",
    contractsCount: 0,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-05-18",
  },
  {
    id: "c8",
    name: "Sanya Nair",
    company: "Aura Wearables",
    email: "sanya@aurawear.com",
    phone: "+91 95555 66677",
    status: "Active",
    projectCount: 1,
    lifetimeRevenue: 50000,
    pendingAmount: 0,
    notes: "Smart rings metrics visualizer client. High focus on health compliance and clean design.",
    currency: "INR",
    contractsCount: 1,
    avatarUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=100&q=80",
    createdAt: "2026-06-01",
  }
];

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Acme SaaS Web Portal Redesign",
    clientId: "c1",
    clientName: "Acme Corporation",
    status: "In Progress",
    startDate: "2026-05-01",
    deadline: "2026-07-15",
    budget: 150000,
    currency: "INR",
    deliverables: [
      { id: "d1_1", title: "Comprehensive Figma UI Wireframes", completed: true },
      { id: "d1_2", title: "Tailwind CSS Component Architecture", completed: true },
      { id: "d1_3", title: "Framer Motion Transition Orchestration", completed: true },
      { id: "d1_4", title: "Interactive Recharts Data View integration", completed: false },
      { id: "d1_5", title: "CFO Stripe Gateway Sandbox Testing", completed: false },
    ],
    progress: 60,
    notes: "Primary strategic project. Leverage Tailwind V4 gradients and Inter tight layouts.",
    tags: ["Framer Motion", "Tailwind V4", "Recharts"],
    filesCount: 8,
  },
  {
    id: "p2",
    name: "Aura Wearables Health Dashboard",
    clientId: "c8",
    clientName: "Aura Wearables",
    status: "Planning",
    startDate: "2026-06-15",
    deadline: "2026-08-30",
    budget: 50000,
    currency: "INR",
    deliverables: [
      { id: "d2_1", title: "Hardware BLE Connection Specifications Study", completed: true },
      { id: "d2_2", title: "Custom SVG circular progress ring widgets", completed: false },
      { id: "d2_3", title: "Offline IndexedDB syncing layer prototypes", completed: false }
    ],
    progress: 33,
    notes: "Excited to deliver high performance canvas elements for fast heart-rate logs.",
    tags: ["BLE IoT", "Tailwind V4", "SVG Canvas"],
    filesCount: 3,
  },
  {
    id: "p3",
    name: "Bolt Design - Micro-Animation Library",
    clientId: "c2",
    clientName: "Bolt Design Agency",
    status: "Review",
    startDate: "2026-04-10",
    deadline: "2026-06-25", // 3 days from June 22
    budget: 3500,
    currency: "USD",
    deliverables: [
      { id: "d3_1", title: "Physics-based spring animation configurations", completed: true },
      { id: "d3_2", title: "Skeuomorphic glow micro-state hover engines", completed: true },
      { id: "d3_3", title: "Storybook interactive isolated container page", completed: true }
    ],
    progress: 100,
    notes: "Award-winning design library for premium SaaS clients.",
    tags: ["Physics CSS", "Springs", "Storybook"],
    filesCount: 15,
  },
  {
    id: "p4",
    name: "Serene Life - Meditation iOS Mobile App UI",
    clientId: "c4",
    clientName: "Serene Life Co.",
    status: "Completed",
    startDate: "2026-03-20",
    deadline: "2026-05-30",
    budget: 2500,
    currency: "EUR",
    deliverables: [
      { id: "d4_1", title: "Dark calming color exploration drafts", completed: true },
      { id: "d4_2", title: "Breathing guide interactive expander animation", completed: true },
      { id: "d4_3", title: "Historical meditation logs lists", completed: true }
    ],
    progress: 100,
    notes: "Completed perfectly. Received 5-star review and a substantial tip for polish.",
    tags: ["Calm Theme", "Mobile UI", "Framer Motion"],
    filesCount: 12,
  },
  {
    id: "p5",
    name: "Zenith Studio - 3D Landing Page Engine",
    clientId: "c5",
    clientName: "Zenith Studio",
    status: "In Progress",
    startDate: "2026-05-10",
    deadline: "2026-07-28",
    budget: 8000,
    currency: "AED",
    deliverables: [
      { id: "d5_1", title: "ThreeJS WebGL context setup wrapper", completed: true },
      { id: "d5_2", title: "Responsive canvas observer layout bindings", completed: true },
      { id: "d5_3", title: "Scroll-linked animation timelines", completed: false }
    ],
    progress: 66,
    notes: "Requires smooth web scrolls without jitter.",
    tags: ["ThreeJS", "Three.js", "Scroll Animations"],
    filesCount: 6,
  },
  {
    id: "p6",
    name: "HyperScale Corp - Analytics Pipeline Panel",
    clientId: "c6",
    clientName: "HyperScale Corp",
    status: "Completed",
    startDate: "2026-04-15",
    deadline: "2026-06-10",
    budget: 4000,
    currency: "USD",
    deliverables: [
      { id: "d6_1", title: "Aggregate financial pipeline chart bindings", completed: true },
      { id: "d6_2", title: "CSV custom query reporting engine", completed: true }
    ],
    progress: 100,
    notes: "Helped client secure Pre-seed Series funding. High visual fidelity impact.",
    tags: ["Data Engineering", "Tailwind CSS"],
    filesCount: 10,
  }
];

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: "inv1",
    invoiceNumber: "INV-2026-001",
    clientId: "c1",
    clientName: "Acme Technologies",
    clientCompany: "Acme Corporation",
    clientEmail: "billing@acme.com",
    issueDate: "2026-06-01",
    dueDate: "2026-07-01",
    items: [
      { id: "it1", description: "Figma UX Design Portals Draft", quantity: 1, rate: 45000, amount: 45000 },
      { id: "it2", description: "Design Library CSS Config & Prototyping", quantity: 1, rate: 35000, amount: 35000 },
      { id: "it3", description: "React Boilerplate Setup & Navigation", quantity: 1, rate: 45000, amount: 45000 },
    ],
    subtotal: 125000,
    taxRate: 18, // GST
    taxAmount: 22500,
    discountAmount: 0,
    total: 147500, // Total ₹1,47,500
    currency: "INR",
    status: "Paid", // Monthly revenue achieved: ₹1,25,000 subtotal / value base!
    notes: "Thank you for partnering with Shobhit on FreelanceOS portals. Stripe checkout links updated.",
    paymentTerms: "Net 30 days"
  },
  {
    id: "inv2",
    invoiceNumber: "INV-2026-002",
    clientId: "c1",
    clientName: "Acme Technologies",
    clientCompany: "Acme Corporation",
    clientEmail: "billing@acme.com",
    issueDate: "2026-06-15",
    dueDate: "2026-06-30", // Upcoming deadline
    items: [
      { id: "it3", description: "Milestone 2 - Framer Motion Transition Kit", quantity: 1, rate: 35000, amount: 35000 },
    ],
    subtotal: 35000,
    taxRate: 18,
    taxAmount: 6300,
    discountAmount: 0,
    total: 41300,
    currency: "INR",
    status: "Pending", // Outstanding ₹35,000 !
    notes: "Due on June 30. Direct UPI and bank transfers accepted.",
    paymentTerms: "Due on Receipt"
  },
  {
    id: "inv3",
    invoiceNumber: "INV-2026-003",
    clientId: "c2",
    clientName: "Sarah Jenkins",
    clientCompany: "Bolt Design Agency",
    clientEmail: "sarah@bolt.design",
    issueDate: "2026-06-18",
    dueDate: "2026-06-25", // Due very soon (3 days)
    items: [
      { id: "it4", description: "Core Motion Hooks Library - USD billing", quantity: 1, rate: 7000, amount: 7000 }, // Adjusted for 7000 outstanding (approx ₹7000 equivalent for UI, let's keep it exact)
    ],
    subtotal: 7000,
    taxRate: 0,
    taxAmount: 0,
    discountAmount: 0,
    total: 7000,
    currency: "INR", // Keep currency uniform for direct Outstanding Payment display of ₹42,000 total (₹35,000 + ₹7,000)!
    status: "Pending", // Outstanding ₹7,000. Combined ₹35,000 + ₹7,000 = ₹42,000 Outstanding payments! Exactly matches "Outstanding Payments ₹42,000" requirement!
    notes: "Due soon. International Wire instructions detailed.",
    paymentTerms: "Net 10 days"
  },
  {
    id: "inv4",
    invoiceNumber: "INV-2026-004",
    clientId: "c3",
    clientName: "Vikram Mehta",
    clientCompany: "DevFlow Labs",
    clientEmail: "vikram@devflow.in",
    issueDate: "2026-05-10",
    dueDate: "2026-05-24",
    items: [
      { id: "it5", description: "Node Backend Auth & Session setup", quantity: 1, rate: 85000, amount: 85000 },
    ],
    subtotal: 85000,
    taxRate: 18,
    taxAmount: 15300,
    discountAmount: 0,
    total: 100300,
    currency: "INR",
    status: "Paid",
    notes: "Settled instantly via IMPS.",
    paymentTerms: "Due on Receipt"
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  {
    id: "exp1",
    description: "Figma Professional Plan (Annual)",
    category: "software",
    amount: 12000,
    currency: "INR",
    date: "2026-01-15",
    vendor: "Figma Inc.",
    receiptAttached: true
  },
  {
    id: "exp2",
    description: "MacBook Pro M3 Max Pro Laptop (Hardware)",
    category: "hardware",
    amount: 250000,
    currency: "INR",
    date: "2026-02-01",
    vendor: "Apple Authorized Reseller",
    receiptAttached: true
  },
  {
    id: "exp3",
    description: "Vercel Enterprise Starter Team Plan",
    category: "software",
    amount: 6000,
    currency: "INR",
    date: "2026-06-10",
    vendor: "Vercel Inc.",
    receiptAttached: true
  },
  {
    id: "exp4",
    description: "Google Workspaces & Email setup",
    category: "office",
    amount: 1500,
    currency: "INR",
    date: "2026-06-01",
    vendor: "Google LLC",
    receiptAttached: true
  },
  {
    id: "exp5",
    description: "Stripe Payment Processing Commission",
    category: "taxes",
    amount: 4500,
    currency: "INR",
    date: "2026-06-18",
    vendor: "Stripe",
    receiptAttached: false
  }
];

export const INITIAL_TIME_LOGS: TimeLog[] = [
  {
    id: "tl1",
    description: "Configured physics spring coefficients in bolt visual module",
    hours: 3,
    minutes: 45,
    isBillable: true,
    date: "2026-06-22",
    projectId: "p3",
    projectName: "Bolt Design - Micro-Animation Library",
    clientId: "c2",
    clientName: "Bolt Design Agency",
    hourlyRate: 150
  },
  {
    id: "tl2",
    description: "Integrated custom SVG circular gauges and ring tracking hooks",
    hours: 5,
    minutes: 20,
    isBillable: true,
    date: "2026-06-21",
    projectId: "p1",
    projectName: "Acme SaaS Web Portal Redesign",
    clientId: "c1",
    clientName: "Acme Corporation",
    hourlyRate: 100
  },
  {
    id: "tl3",
    description: "Drafted onboarding security terms and multi-currency exchange matrix",
    hours: 2,
    minutes: 0,
    isBillable: false, // Internal
    date: "2026-06-20",
    projectId: "p2",
    projectName: "Aura Wearables Health Dashboard",
    clientId: "c8",
    clientName: "Aura Wearables",
    hourlyRate: 0
  },
  {
    id: "tl4",
    description: "Optimized Framer motion viewport lazy-rendering trigger speeds",
    hours: 4,
    minutes: 10,
    isBillable: true,
    date: "2026-06-19",
    projectId: "p1",
    projectName: "Acme SaaS Web Portal Redesign",
    clientId: "c1",
    clientName: "Acme Corporation",
    hourlyRate: 100
  },
  {
    id: "tl5",
    description: "Debugged ThreeJS context observer memory leak triggers",
    hours: 6,
    minutes: 15,
    isBillable: true,
    date: "2026-06-18",
    projectId: "p5",
    projectName: "Zenith Studio - 3D Landing Page Engine",
    clientId: "c5",
    clientName: "Zenith Studio",
    hourlyRate: 120
  }
];

export const INITIAL_DOCUMENTS: DocumentVaultItem[] = [
  {
    id: "doc1",
    name: "Acme_SaaS_Redesign_CFO_Signed_Contract.pdf",
    category: "Contract",
    dateAdded: "2026-05-01",
    size: "2.4 MB",
    fileType: "PDF",
    associatedClientId: "c1",
    associatedClientName: "Acme Corporation",
  },
  {
    id: "doc2",
    name: "bolt-micro-animation-specifications-sheet.pdf",
    category: "Contract",
    dateAdded: "2026-04-12",
    size: "1.8 MB",
    fileType: "PDF",
    associatedClientId: "c2",
    associatedClientName: "Bolt Design Agency",
  },
  {
    id: "doc3",
    name: "Sanya_AthleticRing_BLE_DataCompliance_NDA.pdf",
    category: "Agreement",
    dateAdded: "2026-06-14",
    size: "820 KB",
    fileType: "PDF",
    associatedClientId: "c8",
    associatedClientName: "Aura Wearables",
  },
  {
    id: "doc4",
    name: "MacbookPro_AppleStore_Original_Receipt.pdf",
    category: "Receipt",
    dateAdded: "2026-02-02",
    size: "1.1 MB",
    fileType: "PDF",
  },
  {
    id: "doc5",
    name: "Alpha_Consulting_NextJS_Portal_SignedProposal.pdf",
    category: "Proposal",
    dateAdded: "2026-05-20",
    size: "3.2 MB",
    fileType: "PDF",
    associatedClientId: "c7",
    associatedClientName: "Alpha Consulting",
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: "not1",
    title: "⚡ Outstanding Invoice Pending",
    description: "Invoice INV-2026-002 for Acme Technologies (₹35,000) is due in 8 days.",
    category: "invoice",
    isRead: false,
    timeLeft: "Due June 30",
    actionUrl: "/invoices"
  },
  {
    id: "not2",
    title: "🚨 Upcoming Project Deadline",
    description: "Bolt Motion Library p3 deliverable deadline is in 3 days (June 25).",
    category: "deadline",
    isRead: false,
    timeLeft: "3 Days Left",
    actionUrl: "/projects"
  },
  {
    id: "not3",
    title: "📅 Acquired Meeting in 1 Hour",
    description: "Weekly Acme SaaS progress sync on Zoom with Product Director.",
    category: "meeting",
    isRead: false,
    timeLeft: "in 1 Hour",
    actionUrl: "/calendar"
  },
  {
    id: "not4",
    title: "💸 Client Payment Received",
    description: "Received ₹85,000 from DevFlow Labs for INV-2026-004.",
    category: "payment",
    isRead: true,
    timeLeft: "Last Week",
    actionUrl: "/payments"
  },
  {
    id: "not5",
    title: "📑 Contract Signed & Uploaded",
    description: "Serene Life Mobile NDA countersigned by Elena Rostova.",
    category: "general",
    isRead: true,
    timeLeft: "2 Weeks Ago",
    actionUrl: "/vault"
  }
];

export const INITIAL_GOALS: BusinessGoals = {
  monthlyRevenue: 125000,
  monthlyRevenueTarget: 200000,
  annualRevenue: 575000,
  annualRevenueTarget: 1500000,
  savedClientsCount: 8,
  targetClientsCount: 12,
  savingsGoal: 95000,
  savingsTarget: 300000,
  projectsGoal: 4,
  projectsTarget: 10,
};

export const INITIAL_PROPOSALS: Proposal[] = [
  {
    id: "prop1",
    title: "Next.js Corporate Client Portal Implementation",
    clientName: "Kabir Roy",
    clientCompany: "Alpha Consulting",
    scope: "Design, develop, and integrate a complete custom back-office client relations workspace utilizing React, Server Actions, Tailwind CSS, and a resilient Drizzle PG SQL database schema.",
    pricingType: "Fixed",
    amount: 180000,
    currency: "INR",
    milestones: [
      { id: "p1_m1", title: "Interactive UI/UX Prototypes & Figma handoff", budget: 45000 },
      { id: "p1_m2", title: "API layer definitions, Workspace & Auth routing", budget: 65000 },
      { id: "p1_m3", title: "Beta sandbox launch, stress testing & final migration", budget: 70000 },
    ],
    timeline: "6 Weeks",
    terms: "50% upfront, 30% on Beta, 20% on final source deployment.",
    status: "Sent"
  },
  {
    id: "prop2",
    title: "Three.js WebGL Interactive Home Design Studio",
    clientName: "Lisa Wang",
    clientCompany: "Habitat Architecture",
    scope: "Generate highly performance-optimized Three.js lighting widgets enabling visitors to manipulate window apertures, shadows, and timber finishes dynamically on screen.",
    pricingType: "Hourly",
    amount: 120, // $/hour
    currency: "USD",
    milestones: [
      { id: "p2_m1", title: "Core shaders configurator & 3D model importer logic", budget: 3000 },
      { id: "p2_m2", title: "Scroll-link visual timeline binds & material sliders", budget: 4000 }
    ],
    timeline: "4 Weeks",
    terms: "Invoiced biweekly against real time logs.",
    status: "Draft"
  }
];

export const STATIC_SMART_INSIGHTS = `### 🧠 Executive Financial Audit

**Financial Concentration Alert (Medium Risk)**  
65% of your active monthly freelance revenue is mapped to **Acme Corporation** (\`₹35,000\` outstanding + \`₹1,25,000\` paid). High customer concentration means single-point sensitivity. Formulate a 6-week onboarding outreach program to sign **Alpha Consulting** (proposal sent: \`₹1,80,000\`) to balance key accounts.

**Productivity & Billing Leakage (Optimized)**  
Your current billable log rate averages **₹8,250/hour** with zero billing leakages detected. Excellent job securing high margins on the *Bolt Micro-Animation Library* at **$150/hr**. Non-billable administrative tasks took less than 12% of your logged work this week, which represents world-class time management.

**Collection Velocity Audit (Action Required)**  
Your invoice payment collection duration rose from 14 days to **21 days** this cycle. Average outstanding billing sits precisely at **₹42,000** (Acme Technologies' pending launch invoice representing 83% of the outstanding dues). We recommend using Stripe/UPI payment reminder toggles directly inside FreelanceOS to nudge late clients.

**Strategic Business Growth Roadmap**  
- **SaaS Conversion**: Convert **Bolt Design** from project-based fee schemes to a recurring advisory retainer of **$1,500/month** for a guaranteed 10 hours.
- **Goal Velocity**: You are currently at **62.5%** of your \`₹2,00,000\` monthly target. Finalizing Acme's upcoming Milestones will bridge this gap perfectly.`;
