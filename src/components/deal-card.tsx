import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProductImagePlaceholder } from "@/components/product-image-placeholder";
import { ProgressMeter } from "@/components/progress-meter";
import { StatusBadge } from "@/components/status-badge";
import type { Deal } from "@/lib/data";
import { formatNumber } from "@/lib/utils";

export function DealCard({ deal }: { deal: Deal }) {
  return (
    <Card className="overflow-hidden">
      <div className="p-3">
        <ProductImagePlaceholder tone={deal.imageTone} label={deal.category} />
      </div>
      <div className="space-y-4 border-t border-border p-4">
        <div>
          <div className="flex items-start justify-between gap-3">
            <Link href={`/products/${deal.id}`} className="text-sm font-semibold text-text hover:text-accent">
              {deal.product}
            </Link>
            <StatusBadge status={deal.status} />
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {deal.country}
            </span>
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
              {deal.expectedShipping}
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <p className="text-xs text-slate-500">Factory MOQ</p>
            <p className="font-medium text-text">{formatNumber(deal.moq)}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Current buyers</p>
            <p className="font-medium text-text">{formatNumber(deal.joined)}</p>
          </div>
          <div className="col-span-2">
            <p className="text-xs text-slate-500">Price estimate</p>
            <p className="font-medium text-text">{deal.priceEstimate}</p>
          </div>
        </div>
        <ProgressMeter value={deal.progress} showValue />
        <Link href={`/checkout?deal=${deal.id}`} className={buttonVariants({ variant: "accent", className: "w-full" })}>
          Join Group
        </Link>
      </div>
    </Card>
  );
}
