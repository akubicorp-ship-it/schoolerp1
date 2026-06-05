import { Link, useRouterState } from "@tanstack/react-router";
import { ReactNode } from "react";
import {
  LayoutDashboard,
  Database,
  FileText,
  CreditCard,
  BookOpen,
  Receipt,
  ScrollText,
  PieChart,
  Wallet,
  GraduationCap,
} from "lucide-react";
import { useStore, type Role } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";

type NavItem = { to: string; label: string; icon: React.ComponentType<{ className?: string }>; roles: Role[] };

const NAV: NavItem[] = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, roles: ["Administrator", "Cashier", "Accounting"] },
  { to: "/master-data", label: "Master Data", icon: Database, roles: ["Administrator"] },
  { to: "/billing", label: "Billing", icon: FileText, roles: ["Administrator"] },
  { to: "/cashier", label: "Cashier", icon: CreditCard, roles: ["Administrator", "Cashier"] },
  { to: "/cashier/history", label: "Payment History", icon: Receipt, roles: ["Administrator", "Cashier"] },
  { to: "/accounting/coa", label: "Chart of Accounts", icon: Wallet, roles: ["Administrator", "Accounting"] },
  { to: "/accounting/journal", label: "General Journal", icon: ScrollText, roles: ["Administrator", "Accounting"] },
  { to: "/accounting/ledger", label: "General Ledger", icon: BookOpen, roles: ["Administrator", "Accounting"] },
  { to: "/accounting/reports", label: "Financial Reports", icon: PieChart, roles: ["Administrator", "Accounting"] },
];

export function AppLayout({ children }: { children: ReactNode }) {
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  const pathname = useRouterState({ select: (r) => r.location.pathname });
  const items = NAV.filter((n) => n.roles.includes(role));

  return (
    <div className="flex min-h-screen bg-background">
      <aside className="no-print w-64 shrink-0 bg-sidebar text-sidebar-foreground flex flex-col">
        <div className="p-5 border-b border-sidebar-border flex items-center gap-2">
          <div className="size-9 rounded-lg bg-sidebar-primary text-sidebar-primary-foreground grid place-items-center">
            <GraduationCap className="size-5" />
          </div>
          <div>
            <div className="font-semibold text-sm leading-tight">EduFinance ERP</div>
            <div className="text-xs text-sidebar-foreground/60">School Billing & Accounting</div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {items.map((item) => {
            const active = pathname === item.to || (item.to !== "/" && pathname.startsWith(item.to));
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                    : "hover:bg-sidebar-accent text-sidebar-foreground/80",
                )}
              >
                <Icon className="size-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-sidebar-border text-xs text-sidebar-foreground/60">
          v1.0 · Demo data
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="no-print sticky top-0 z-10 bg-card border-b border-border px-6 py-3 flex items-center justify-between">
          <div>
            <div className="text-xs text-muted-foreground">Active Academic Year</div>
            <div className="text-sm font-medium">2025 / 2026</div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="font-medium">
              Role
            </Badge>
            <Select value={role} onValueChange={(v) => setRole(v as Role)}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Administrator">Administrator</SelectItem>
                <SelectItem value="Cashier">Cashier</SelectItem>
                <SelectItem value="Accounting">Accounting</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </header>
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

export function PageHeader({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function RoleGuard({ allow, children }: { allow: Role[]; children: ReactNode }) {
  const role = useStore((s) => s.role);
  if (!allow.includes(role)) {
    return (
      <div className="rounded-lg border bg-card p-10 text-center">
        <h2 className="text-lg font-semibold">Access restricted</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Your current role ({role}) does not have access to this page. Switch roles using the selector in the header.
        </p>
      </div>
    );
  }
  return <>{children}</>;
}
