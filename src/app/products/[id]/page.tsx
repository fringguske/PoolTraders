import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { ProgressMeter } from "@/components/progress-meter";
import { StatusBadge } from "@/components/status-badge";
import { Timeline } from "@/components/timeline";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { deals } from "@/lib/data";
import { formatCurrency, formatNumber } from "@/lib/utils";

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
  const deal = deals.find((item) => item.id === params.id);

  if (!deal) {
    notFound();
  }

  const timeline = [
    { title: "Supplier verified", description: "Business license, production history, and export documents approved.", complete: true },
    { title: "Buyer commitments open", description: `${formatNumber(deal.joined)} units reserved toward ${formatNumber(deal.moq)} MOQ.`, complete: true },
    { title: "MOQ confirmation", description: "Final supplier proforma issued when reservation threshold is reached.", complete: deal.progress >= 95 },
    { title: "Inspection and freight", description: "Factory inspection, export clearance, sea freight, and local customs release." }
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <Link href="/marketplace" className="text-sm font-medium text-accent hover:text-secondary">
            Back to marketplace
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
          <div className="space-y-6">
            <Card className="p-4">
              <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
                <ProductImagePlaceholder tone={deal.imageTone} label={deal.category} />
                <div className="grid grid-cols-2 gap-3">
                  <ProductImagePlaceholder tone="slate" label="Packaging" />
                  <ProductImagePlaceholder tone="blue" label="Factory" />
                  <ProductImagePlaceholder tone="green" label="Inspection" />
                  <ProductImagePlaceholder tone="amber" label="Freight" />
                </div>
              </div>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Specifications</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    <TableRow><TableCell>Category</TableCell><TableCell className="font-medium text-text">{deal.category}</TableCell></TableRow>
                    <TableRow><TableCell>Supplier Country</TableCell><TableCell className="font-medium text-text">{deal.country}</TableCell></TableRow>
                    <TableRow><TableCell>Factory MOQ</TableCell><TableCell className="font-medium text-text">{formatNumber(deal.moq)} units</TableCell></TableRow>
                    <TableRow><TableCell>Current Joined</TableCell><TableCell className="font-medium text-text">{formatNumber(deal.joined)} units</TableCell></TableRow>
                    <TableRow><TableCell>Expected Shipping</TableCell><TableCell className="font-medium text-text">{deal.expectedShipping}</TableCell></TableRow>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <CardHeader><CardTitle>Timeline</CardTitle></CardHeader>
                <CardContent><Timeline items={timeline} /></CardContent>
              </Card>
              <Card>
                <CardHeader><CardTitle>Quality assurance</CardTitle></CardHeader>
                <CardContent className="space-y-3 text-sm text-slate-600">
                  <p>Supplier documents are reviewed before the deal opens.</p>
                  <p>Pre-shipment inspection is required before escrow release.</p>
                  <p>Buyers receive inspection photos, packing list, and customs documents.</p>
                </CardContent>
              </Card>
            </div>
            <Card>
              <CardHeader><CardTitle>Discussion</CardTitle></CardHeader>
              <CardContent className="space-y-4">
                {["Can we split cartons across branches?", "Will inspection cover packaging labels?", "Please confirm VAT treatment for resale."].map((message) => (
                  <div key={message} className="rounded-md border border-border bg-slate-50 p-3 text-sm text-slate-700">
                    {message}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <aside className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-xl font-semibold text-text">{deal.product}</h1>
                    <p className="mt-1 text-sm text-slate-500">{deal.country} supplier · {deal.closingDate}</p>
                  </div>
                  <StatusBadge status={deal.status} />
                </div>
              </CardHeader>
              <CardContent className="space-y-5">
                <ProgressMeter value={deal.progress} showValue />
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div><p className="text-slate-500">Factory MOQ</p><p className="font-semibold text-text">{formatNumber(deal.moq)}</p></div>
                  <div><p className="text-slate-500">Joined</p><p className="font-semibold text-text">{formatNumber(deal.joined)}</p></div>
                  <div><p className="text-slate-500">Estimate</p><p className="font-semibold text-text">{deal.priceEstimate}</p></div>
                  <div><p className="text-slate-500">Shipping</p><p className="font-semibold text-text">{deal.expectedShipping}</p></div>
                </div>
                <Link href={`/checkout?deal=${deal.id}`} className={buttonVariants({ variant: "accent", className: "w-full" })}>
                  Join Order
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Price breakdown</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                <Row label="Product reservation" value={formatCurrency(96000)} />
                <Row label="Shared freight estimate" value={formatCurrency(18400)} />
                <Row label="Import fees and taxes" value={formatCurrency(22100)} />
                <Row label="Inspection allocation" value={formatCurrency(4800)} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader><CardTitle>Supplier summary</CardTitle></CardHeader>
              <CardContent className="space-y-2 text-sm text-slate-600">
                <p>Export history: 7 years</p>
                <p>Verification: License, bank account, factory audit</p>
                <p>Payment terms: Escrow on reservation, release after inspection</p>
              </CardContent>
            </Card>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-text">{value}</span>
    </div>
  );
}
