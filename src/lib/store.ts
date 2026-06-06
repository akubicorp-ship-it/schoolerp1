import { create } from "zustand";

export type Role = "Administrator" | "Cashier" | "Accounting";

export type DemoUser = {
  username: string;
  password: string;
  name: string;
  role: Role;
  email: string;
  initials: string;
};

export const DEMO_USERS: DemoUser[] = [
  { username: "admin", password: "admin123", name: "Rina Wijaya", role: "Administrator", email: "[email protected]", initials: "RW" },
  { username: "cashier", password: "cashier123", name: "Budi Santoso", role: "Cashier", email: "[email protected]", initials: "BS" },
  { username: "accountant", password: "acc123", name: "Sari Lestari", role: "Accounting", email: "[email protected]", initials: "SL" },
];

export type ActivityLog = {
  id: string;
  at: string;
  user: string;
  role: Role;
  action: string;
  detail?: string;
};

export type AcademicYear = { id: string; name: string; active: boolean };
export type ClassRoom = { id: string; name: string };
export type Student = {
  id: string;
  nis: string;
  name: string;
  classId: string;
  parentName: string;
  contact: string;
};
export type FeeType = {
  id: string;
  name: string;
  category: "Routine" | "Non-Routine";
  defaultAmount: number;
};
export type BankAccount = { id: string; bankName: string; accountNo: string; holder: string };

export type Bill = {
  id: string;
  studentId: string;
  feeTypeId: string;
  period: string; // e.g. "2025-09"
  amount: number;
  paid: number;
  createdAt: string;
};

export type PaymentAllocation = { billId: string; amount: number };
export type Payment = {
  id: string;
  studentId: string;
  date: string;
  method: "Cash" | "Bank Transfer";
  bankAccountId?: string;
  allocations: PaymentAllocation[];
  total: number;
  cashier: string;
  receiptNo: string;
};

export type Account = {
  code: string;
  name: string;
  type: "Asset" | "Liability" | "Equity" | "Income" | "Expense";
  parent?: string;
  openingBalance?: number;
};

export type JournalLine = { accountCode: string; debit: number; credit: number };
export type JournalEntry = {
  id: string;
  date: string;
  ref: string;
  description: string;
  source: "Auto" | "Manual";
  lines: JournalLine[];
};

type State = {
  role: Role;
  setRole: (r: Role) => void;

  currentUser: DemoUser | null;
  login: (username: string, password: string) => DemoUser | null;
  logout: () => void;

  activity: ActivityLog[];
  logActivity: (action: string, detail?: string) => void;

  years: AcademicYear[];
  classes: ClassRoom[];
  students: Student[];
  feeTypes: FeeType[];
  bankAccounts: BankAccount[];
  bills: Bill[];
  payments: Payment[];
  accounts: Account[];
  journal: JournalEntry[];

  addYear: (y: Omit<AcademicYear, "id">) => void;
  updateYear: (id: string, patch: Partial<AcademicYear>) => void;
  removeYear: (id: string) => void;

  addClass: (c: Omit<ClassRoom, "id">) => void;
  updateClass: (id: string, patch: Partial<ClassRoom>) => void;
  removeClass: (id: string) => void;

  addStudent: (s: Omit<Student, "id">) => void;
  updateStudent: (id: string, patch: Partial<Student>) => void;
  removeStudent: (id: string) => void;

  addFeeType: (f: Omit<FeeType, "id">) => void;
  updateFeeType: (id: string, patch: Partial<FeeType>) => void;
  removeFeeType: (id: string) => void;

  addBank: (b: Omit<BankAccount, "id">) => void;
  updateBank: (id: string, patch: Partial<BankAccount>) => void;
  removeBank: (id: string) => void;

  generateBills: (input: {
    feeTypeId: string;
    classId?: string;
    studentIds?: string[];
    period: string;
    amount: number;
  }) => number;

  recordPayment: (input: {
    studentId: string;
    method: "Cash" | "Bank Transfer";
    bankAccountId?: string;
    allocations: PaymentAllocation[];
    cashier: string;
  }) => Payment;

  addManualJournal: (j: Omit<JournalEntry, "id" | "source">) => void;
};

const uid = () => Math.random().toString(36).slice(2, 10);

// Seed data
const seedClasses: ClassRoom[] = [
  { id: "c1", name: "Grade 7A" },
  { id: "c2", name: "Grade 7B" },
  { id: "c3", name: "Grade 8A" },
  { id: "c4", name: "Grade 9A" },
];

const seedStudents: Student[] = [
  { id: "s1", nis: "2025001", name: "Andi Saputra", classId: "c1", parentName: "Bambang Saputra", contact: "0812-1111-0001" },
  { id: "s2", nis: "2025002", name: "Bunga Lestari", classId: "c1", parentName: "Citra Lestari", contact: "0812-1111-0002" },
  { id: "s3", nis: "2025003", name: "Citra Dewi", classId: "c2", parentName: "Dewi Anggraini", contact: "0812-1111-0003" },
  { id: "s4", nis: "2025004", name: "Dimas Pratama", classId: "c2", parentName: "Eko Pratama", contact: "0812-1111-0004" },
  { id: "s5", nis: "2025005", name: "Eka Putri", classId: "c3", parentName: "Fajar Putri", contact: "0812-1111-0005" },
  { id: "s6", nis: "2025006", name: "Fajar Hidayat", classId: "c3", parentName: "Gunawan Hidayat", contact: "0812-1111-0006" },
  { id: "s7", nis: "2025007", name: "Gita Ramadhani", classId: "c4", parentName: "Hadi Ramadhani", contact: "0812-1111-0007" },
  { id: "s8", nis: "2025008", name: "Hadi Wijaya", classId: "c4", parentName: "Indra Wijaya", contact: "0812-1111-0008" },
];

const seedFeeTypes: FeeType[] = [
  { id: "f1", name: "SPP Bulanan", category: "Routine", defaultAmount: 500000 },
  { id: "f2", name: "Kegiatan Semester", category: "Routine", defaultAmount: 350000 },
  { id: "f3", name: "Iuran Tahunan", category: "Routine", defaultAmount: 1200000 },
  { id: "f4", name: "Study Tour", category: "Non-Routine", defaultAmount: 850000 },
  { id: "f5", name: "Event Sekolah", category: "Non-Routine", defaultAmount: 150000 },
];

const seedAccounts: Account[] = [
  { code: "1100", name: "Cash on Hand", type: "Asset", openingBalance: 25000000 },
  { code: "1200", name: "Bank", type: "Asset", openingBalance: 150000000 },
  { code: "1300", name: "Student Receivables", type: "Asset", openingBalance: 0 },
  { code: "2100", name: "Accounts Payable", type: "Liability", openingBalance: 0 },
  { code: "3100", name: "Capital / Opening Balance", type: "Equity", openingBalance: 175000000 },
  { code: "4100", name: "School Income - Tuition", type: "Income" },
  { code: "4200", name: "School Income - Activities", type: "Income" },
  { code: "5100", name: "Operational Expense - Utilities", type: "Expense" },
  { code: "5200", name: "Operational Expense - Salaries", type: "Expense" },
];

// Generate seed bills for current period
const currentPeriod = new Date().toISOString().slice(0, 7);
const seedBills: Bill[] = seedStudents.flatMap((s, idx): Bill[] => [
  { id: uid(), studentId: s.id, feeTypeId: "f1", period: currentPeriod, amount: 500000, paid: idx % 3 === 0 ? 500000 : idx % 3 === 1 ? 200000 : 0, createdAt: new Date().toISOString() },
  { id: uid(), studentId: s.id, feeTypeId: "f2", period: currentPeriod, amount: 350000, paid: 0, createdAt: new Date().toISOString() },
]);

export const useStore = create<State>((set, get) => ({
  role: "Administrator",
  setRole: (role) => set({ role }),

  currentUser: null,
  login: (username, password) => {
    const u = DEMO_USERS.find((x) => x.username === username && x.password === password);
    if (!u) return null;
    set({ currentUser: u, role: u.role });
    const log: ActivityLog = {
      id: uid(),
      at: new Date().toISOString(),
      user: u.name,
      role: u.role,
      action: "Signed in",
    };
    set((s) => ({ activity: [log, ...s.activity] }));
    return u;
  },
  logout: () => {
    const u = get().currentUser;
    if (u) {
      const log: ActivityLog = { id: uid(), at: new Date().toISOString(), user: u.name, role: u.role, action: "Signed out" };
      set((s) => ({ activity: [log, ...s.activity] }));
    }
    set({ currentUser: null });
  },

  activity: [
    { id: uid(), at: new Date(Date.now() - 1000 * 60 * 45).toISOString(), user: "System", role: "Administrator", action: "Period opened", detail: "Sep 2025" },
    { id: uid(), at: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(), user: "Sari Lestari", role: "Accounting", action: "Posted manual journal", detail: "JV-202509-001" },
    { id: uid(), at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(), user: "Budi Santoso", role: "Cashier", action: "Issued receipt", detail: "RC-00012845" },
  ],
  logActivity: (action, detail) => {
    const u = get().currentUser;
    if (!u) return;
    const log: ActivityLog = { id: uid(), at: new Date().toISOString(), user: u.name, role: u.role, action, detail };
    set((s) => ({ activity: [log, ...s.activity].slice(0, 100) }));
  },

  years: [
    { id: "y1", name: "2024/2025", active: false },
    { id: "y2", name: "2025/2026", active: true },
  ],
  classes: seedClasses,
  students: seedStudents,
  feeTypes: seedFeeTypes,
  bankAccounts: [
    { id: "b1", bankName: "Bank Mandiri", accountNo: "123-456-789", holder: "SMP Harapan Bangsa" },
    { id: "b2", bankName: "BCA", accountNo: "987-654-321", holder: "SMP Harapan Bangsa" },
  ],
  bills: seedBills,
  payments: [],
  accounts: seedAccounts,
  journal: [],

  addYear: (y) => set((s) => ({ years: [...s.years, { ...y, id: uid() }] })),
  updateYear: (id, patch) => set((s) => ({ years: s.years.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
  removeYear: (id) => set((s) => ({ years: s.years.filter((x) => x.id !== id) })),

  addClass: (c) => set((s) => ({ classes: [...s.classes, { ...c, id: uid() }] })),
  updateClass: (id, patch) => set((s) => ({ classes: s.classes.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
  removeClass: (id) => set((s) => ({ classes: s.classes.filter((x) => x.id !== id) })),

  addStudent: (st) => set((s) => ({ students: [...s.students, { ...st, id: uid() }] })),
  updateStudent: (id, patch) => set((s) => ({ students: s.students.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
  removeStudent: (id) => set((s) => ({ students: s.students.filter((x) => x.id !== id) })),

  addFeeType: (f) => set((s) => ({ feeTypes: [...s.feeTypes, { ...f, id: uid() }] })),
  updateFeeType: (id, patch) => set((s) => ({ feeTypes: s.feeTypes.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
  removeFeeType: (id) => set((s) => ({ feeTypes: s.feeTypes.filter((x) => x.id !== id) })),

  addBank: (b) => set((s) => ({ bankAccounts: [...s.bankAccounts, { ...b, id: uid() }] })),
  updateBank: (id, patch) => set((s) => ({ bankAccounts: s.bankAccounts.map((x) => (x.id === id ? { ...x, ...patch } : x)) })),
  removeBank: (id) => set((s) => ({ bankAccounts: s.bankAccounts.filter((x) => x.id !== id) })),

  generateBills: ({ feeTypeId, classId, studentIds, period, amount }) => {
    const s = get();
    let targets: Student[] = s.students;
    if (studentIds && studentIds.length) targets = targets.filter((st) => studentIds.includes(st.id));
    else if (classId) targets = targets.filter((st) => st.classId === classId);
    const newBills: Bill[] = targets
      .filter((st) => !s.bills.some((b) => b.studentId === st.id && b.feeTypeId === feeTypeId && b.period === period))
      .map((st) => ({
        id: uid(),
        studentId: st.id,
        feeTypeId,
        period,
        amount,
        paid: 0,
        createdAt: new Date().toISOString(),
      }));
    set({ bills: [...s.bills, ...newBills] });
    return newBills.length;
  },

  recordPayment: ({ studentId, method, bankAccountId, allocations, cashier }) => {
    const s = get();
    const total = allocations.reduce((a, b) => a + b.amount, 0);
    const receiptNo = "RC-" + Date.now().toString().slice(-8);
    const payment: Payment = {
      id: uid(),
      studentId,
      date: new Date().toISOString(),
      method,
      bankAccountId,
      allocations,
      total,
      cashier,
      receiptNo,
    };
    const updatedBills = s.bills.map((b) => {
      const alloc = allocations.find((a) => a.billId === b.id);
      return alloc ? { ...b, paid: b.paid + alloc.amount } : b;
    });
    // Auto journal entry: Debit Cash/Bank, Credit Student Receivables (or Income if no prior receivable)
    const debitAccount = method === "Cash" ? "1100" : "1200";
    const journalEntry: JournalEntry = {
      id: uid(),
      date: payment.date,
      ref: receiptNo,
      description: `Payment from student ${s.students.find((x) => x.id === studentId)?.name ?? ""}`,
      source: "Auto",
      lines: [
        { accountCode: debitAccount, debit: total, credit: 0 },
        { accountCode: "4100", debit: 0, credit: total },
      ],
    };
    set({
      bills: updatedBills,
      payments: [payment, ...s.payments],
      journal: [journalEntry, ...s.journal],
    });
    return payment;
  },

  addManualJournal: (j) => set((s) => ({ journal: [{ ...j, id: uid(), source: "Manual" }, ...s.journal] })),
}));

export const fmtIDR = (n: number) =>
  new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

export const outstanding = (b: Bill) => b.amount - b.paid;
export const billStatus = (b: Bill): "Paid" | "Partially Paid" | "Unpaid" =>
  b.paid >= b.amount ? "Paid" : b.paid > 0 ? "Partially Paid" : "Unpaid";

export function exportCSV(filename: string, rows: Record<string, string | number>[]) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((r) => headers.map((h) => `"${String(r[h] ?? "").replace(/"/g, '""')}"`).join(",")),
  ].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
