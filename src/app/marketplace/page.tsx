import { DealCard } from "@/components/deal-card";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Pagination } from "@/components/ui/pagination";
import { SearchFilters } from "@/components/search-filters";
import { deals } from "@/lib/data";

export default function MarketplacePage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-text">Open Deals</h1>
            <p className="mt-1 text-sm text-slate-500">Verified group buys currently accepting buyer commitments.</p>
          </div>
          <p className="text-sm text-slate-500">{deals.length} active opportunities</p>
        </div>
        <SearchFilters />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {deals.map((deal) => (
            <DealCard key={deal.id} deal={deal} />
          ))}
        </div>
        <div className="mt-6">
          <Pagination />
        </div>
      </main>
      <Footer />
    </>
  );
}
