import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import { DealsTable } from "@/components/deals-table";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { SectionHeader } from "@/components/section-header";
import { StatisticCard } from "@/components/statistic-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { featuredDeals, marketplaceStats } from "@/lib/data";

const steps = [
  "Find a product.",
  "Join an existing group order or start one.",
  "Wait until MOQ is reached.",
  "We negotiate, import and distribute locally."
];

const benefits = [
  "Wholesale pricing",
  "Verified suppliers",
  "Secure payments",
  "Transparent tracking",
  "Shared shipping costs",
  "Quality inspections"
];

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="border-b border-border bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-20">
            <div>
              <p className="text-sm font-semibold text-accent">B2B group imports for East African buyers</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-normal text-text sm:text-5xl">
                Import Together. Pay Wholesale.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                Join other buyers to meet supplier minimum order quantities and unlock factory pricing.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/marketplace" className={buttonVariants({ size: "lg", variant: "accent" })}>
                  Browse Open Deals
                </Link>
                <Link href="/register" className={buttonVariants({ size: "lg", variant: "secondary" })}>
                  Start a Group Buy
                </Link>
              </div>
            </div>
            <Card className="self-start">
              <div className="border-b border-border p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-text">Live deal book</p>
                    <p className="text-xs text-slate-500">Updated 8 minutes ago</p>
                  </div>
                  <span className="rounded-md border border-green-200 bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                    Operational
                  </span>
                </div>
              </div>
              <div className="divide-y divide-border">
                {featuredDeals.map((deal) => (
                  <div key={deal.id} className="flex items-center justify-between gap-4 p-4">
                    <div>
                      <p className="text-sm font-medium text-text">{deal.product}</p>
                      <p className="text-xs text-slate-500">MOQ {deal.moq} · Joined {deal.joined}</p>
                    </div>
                    <p className="text-sm font-semibold text-accent">{deal.progress}%</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
          <div className="mx-auto grid max-w-7xl gap-4 px-4 pb-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {marketplaceStats.map((stat) => (
              <StatisticCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeader title="How It Works" description="A controlled import workflow from demand aggregation to local distribution." />
          <div className="mt-8 grid gap-4 md:grid-cols-4">
            {steps.map((step, index) => (
              <Card key={step} className="p-4">
                <span className="text-xs font-semibold text-accent">Step {index + 1}</span>
                <p className="mt-3 text-sm font-medium text-text">{step}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="border-y border-border bg-white">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <SectionHeader title="Featured Group Buys" description="Open orders with verified supplier terms and visible MOQ progress." />
              <Link href="/marketplace" className={buttonVariants({ variant: "secondary" })}>
                View all deals
              </Link>
            </div>
            <Card className="mt-8 overflow-hidden">
              <DealsTable deals={featuredDeals} />
            </Card>
          </div>
        </section>

        <section id="pricing" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <SectionHeader title="Built for repeat import teams" description="Pricing is transaction-based and visible before payment commitment." />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {benefits.slice(0, 6).map((benefit) => (
              <div key={benefit} className="flex items-center gap-3 rounded-lg border border-border bg-white p-4 shadow-panel">
                <CheckCircle2 className="h-5 w-5 text-success" aria-hidden="true" />
                <span className="text-sm font-medium text-text">{benefit}</span>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="border-t border-border bg-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
            <SectionHeader title="Import operations with buyer-level visibility" description="PoolTrade coordinates supplier verification, escrow collection, freight milestones, inspection reports, customs estimates, and local release documents in one workspace." />
            <Card id="contact" className="p-5">
              <p className="text-sm font-semibold text-text">Contact sales</p>
              <p className="mt-2 text-sm text-slate-500">For distributor programs, institutional buyers, and supplier onboarding.</p>
              <Button className="mt-4" variant="secondary">sales@pooltrade.co.ke</Button>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
