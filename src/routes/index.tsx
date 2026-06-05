import { createFileRoute } from "@tanstack/react-router";
import { useStore, fmtIDR, outstanding } from "@/lib/store";
import { PageHeader } from "@/components/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Users, FileText, TrendingUp, AlertCircle, Plus, CreditCard } from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  LineChart,
  Line,
} from "recharts";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard — EduFinance ERP" }] }),
  component: Dashboard,
});

function Dashboard() {
  const students = useStore((s) => s.students);
  const bills = useStore((s) => s.bills);
  const payments = useStore((s) => s.payments);

  const activeBills = bills.filter((b) => b.paid < b.amount).length;
  const totalOutstanding = bills.reduce((a, b) => a + outstanding(b), 0);
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthlyCollected =
    payments.filter((p) => p.date.slice(0, 7) === currentMonth).reduce((a, p) => a + p.total, 0) +
    bills.filter((b) => b.period === currentMonth).reduce((a, b) => a + b.paid, 0);

  // Trend: last 6 months mock vs current
  const months = Array.from({ length: 6 }).map((_, i) => {
    const d = new Date();
    d.setMonth(d.getMonth() - (5 - i));
    return d.toISOString().slice(0, 7);
  });
  const trend = months.map((m, i) => ({
    month: m.slice(5),
    Collected: 8_000_000 + i * 1_200_000 + (m === currentMonth ? monthlyCollected : 0),
    Outstanding: 12_000_000 - i * 800_000,
  }));

  const kpis = [
    { label: "Active Students", value: students.length, icon: Users, tone: "bg-chart-1/10 text-chart-1" },
    { label: "Active Invoices", value: activeBills, icon: FileText, tone: "bg-chart-3/10 text-chart-3" },
    { label: "Monthly Collected", value: fmtIDR(monthlyCollected), icon: TrendingUp, tone: "bg-success/15 text-success" },
    { label: "Outstanding Receivables", value: fmtIDR(totalOutstanding), icon: AlertCircle, tone: "bg-destructive/10 text-destructive" },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Real-time overview of student finance and accounting"
        actions={
          <>
            <Button asChild variant="outline">
              <Link to="/billing">
                <Plus className="size-4 mr-1" />
                Generate Bills
              </Link>
            </Button>
            <Button asChild>
              <Link to="/cashier">
                <CreditCard className="size-4 mr-1" />
                Process Payment
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {kpis.map((k) => (
          <Card key={k.label}>
            <CardContent className="p-5 flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">{k.label}</div>
                <div className="text-2xl font-semibold mt-1">{k.value}</div>
              </div>
              <div className={`size-11 rounded-lg grid place-items-center ${k.tone}`}>
                <k.icon className="size-5" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Collections vs Outstanding</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer>
              <BarChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 260)" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} tickFormatter={(v) => `${v / 1_000_000}M`} />
                <Tooltip formatter={(v: number) => fmtIDR(v)} />
                <Legend />
                <Bar dataKey="Collected" fill="oklch(0.42 0.18 270)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Outstanding" fill="oklch(0.78 0.15 75)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Trend</CardTitle>
            <CardDescription>Monthly inflow</CardDescription>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer>
              <LineChart data={trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.91 0.01 260)" />
                <XAxis dataKey="month" fontSize={12} />
                <YAxis fontSize={12} tickFormatter={(v) => `${v / 1_000_000}M`} />
                <Tooltip formatter={(v: number) => fmtIDR(v)} />
                <Line type="monotone" dataKey="Collected" stroke="oklch(0.62 0.16 155)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Recent Payments</CardTitle>
          <CardDescription>Latest cashier transactions</CardDescription>
        </CardHeader>
        <CardContent>
          {payments.length === 0 ? (
            <p className="text-sm text-muted-foreground">No payments recorded yet. Head to Cashier to process one.</p>
          ) : (
            <div className="divide-y">
              {payments.slice(0, 5).map((p) => {
                const st = students.find((s) => s.id === p.studentId);
                return (
                  <div key={p.id} className="py-3 flex items-center justify-between text-sm">
                    <div>
                      <div className="font-medium">{st?.name}</div>
                      <div className="text-muted-foreground text-xs">
                        {p.receiptNo} · {p.method} · {new Date(p.date).toLocaleString()}
                      </div>
                    </div>
                    <div className="font-semibold text-success">{fmtIDR(p.total)}</div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
