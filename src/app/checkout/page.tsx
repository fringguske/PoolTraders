import { CreditCard } from "lucide-react";

import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Footer } from "@/components/footer";
import { formatCurrency } from "@/lib/utils";

const costs = [
  ["Product subtotal", 192000],
  ["Shared shipping", 36800],
  ["Import fees", 17800],
  ["Taxes estimate", 26400],
  ["Inspection allocation", 6400]
];

export default function CheckoutPage() {
  const total = costs.reduce((sum, [, amount]) => sum + Number(amount), 0);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-semibold text-text">Checkout</h1>
        <p className="mt-1 text-sm text-slate-500">Reserve your quantity in escrow before the group buy closes.</p>
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
          <Card>
            <CardHeader><CardTitle>Shipping address</CardTitle></CardHeader>
            <CardContent>
              <form className="grid gap-4 md:grid-cols-2">
                <Field id="company" label="Company" placeholder="Acme Retail Ltd" />
                <Field id="contact" label="Contact person" placeholder="Grace Mwangi" />
                <Field id="phone" label="Phone" placeholder="+254 700 000 000" />
                <Field id="quantity" label="Quantity" placeholder="24" type="number" />
                <div className="md:col-span-2"><Field id="address" label="Delivery address" placeholder="Warehouse 4, Industrial Area, Nairobi" /></div>
                <Field id="city" label="City" placeholder="Nairobi" />
                <Field id="country" label="Country" placeholder="Kenya" />
              </form>
            </CardContent>
          </Card>
          <aside className="space-y-6">
            <Card>
              <CardHeader><CardTitle>Cost breakdown</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {costs.map(([label, amount]) => (
                  <div key={String(label)} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-slate-500">{label}</span>
                    <span className="font-medium text-text">{formatCurrency(Number(amount))}</span>
                  </div>
                ))}
                <div className="border-t border-border pt-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-sm font-semibold text-text">Estimated total</span>
                    <span className="text-lg font-semibold text-text">{formatCurrency(total)}</span>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">Estimated arrival: Aug 18-26, 2026</p>
                </div>
                <Button className="w-full" variant="accent">
                  <CreditCard className="h-4 w-4" />
                  Pay into escrow
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Payment terms</CardTitle></CardHeader>
              <CardContent className="text-sm leading-6 text-slate-600">
                Funds remain in escrow until supplier confirmation and pre-shipment inspection are complete. Adjustments from final customs invoices are reconciled before local release.
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Field({ id, label, placeholder, type = "text" }: { id: string; label: string; placeholder: string; type?: string }) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} name={id} type={type} required placeholder={placeholder} />
    </div>
  );
}
