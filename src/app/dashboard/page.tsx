import { Bell, Download, Plus } from "lucide-react";

import { Sidebar } from "@/components/sidebar";
import { StatisticCard } from "@/components/statistic-card";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { dashboardOrders, notifications } from "@/lib/data";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background lg:flex">
      <Sidebar />
      <main className="flex-1">
        <header className="border-b border-border bg-white">
          <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
            <div>
              <h1 className="text-lg font-semibold text-text">Dashboard</h1>
              <p className="text-xs text-slate-500">Buyer workspace · Acme Retail Ltd</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="secondary"><Download className="h-4 w-4" /> Export</Button>
              <Button><Plus className="h-4 w-4" /> New order</Button>
            </div>
          </div>
        </header>
        <div className="grid gap-6 p-4 sm:p-6 lg:grid-cols-[1fr_320px] lg:p-8">
          <div className="space-y-6">
            <div className="grid gap-4 md:grid-cols-4">
              <StatisticCard label="Active Orders" value="8" detail="4 collecting MOQ" />
              <StatisticCard label="Committed Spend" value="KES 1.8M" detail="Across 6 suppliers" />
              <StatisticCard label="In Transit" value="3" detail="Next arrival Jul 31" />
              <StatisticCard label="Wallet Balance" value="KES 420K" detail="Escrow available" />
            </div>
            <Card>
              <CardHeader><CardTitle>Recent orders</CardTitle></CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Order</TableHead>
                      <TableHead>Product</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Value</TableHead>
                      <TableHead>ETA</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dashboardOrders.map((order) => (
                      <TableRow key={order.id}>
                        <TableCell className="font-medium text-text">{order.id}</TableCell>
                        <TableCell>{order.product}</TableCell>
                        <TableCell>{order.quantity}</TableCell>
                        <TableCell><StatusBadge status={order.status} /></TableCell>
                        <TableCell>{order.value}</TableCell>
                        <TableCell>{order.eta}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
          <aside className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Notifications</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification} className="flex gap-3 rounded-md border border-border p-3">
                    <Bell className="mt-0.5 h-4 w-4 text-accent" aria-hidden="true" />
                    <p className="text-sm text-slate-600">{notification}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Document queue</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm text-slate-600">
                <p>3 proforma invoices awaiting approval.</p>
                <p>2 inspection reports ready for review.</p>
                <p>1 customs estimate expiring this week.</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
    </div>
  );
}
