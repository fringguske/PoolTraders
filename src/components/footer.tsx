import Link from "next/link";

import { SiteLogo } from "@/components/site-logo";

const columns = [
  {
    title: "Platform",
    links: [
      { label: "Open Deals", href: "/marketplace" },
      { label: "Supplier Checks", href: "/#about" },
      { label: "Escrow Payments", href: "/checkout" },
      { label: "Import Tracking", href: "/dashboard" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/#about" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Contact", href: "/#contact" },
      { label: "Careers", href: "/#contact" }
    ]
  },
  {
    title: "Resources",
    links: [
      { label: "Buyer Guide", href: "/marketplace" },
      { label: "Import Duties", href: "/checkout" },
      { label: "Quality Process", href: "/#about" },
      { label: "Help Center", href: "/#contact" }
    ]
  },
  {
    title: "Legal",
    links: [
      { label: "Terms", href: "/#contact" },
      { label: "Privacy", href: "/#contact" },
      { label: "Compliance", href: "/#about" },
      { label: "Disputes", href: "/#contact" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-5 lg:px-8">
        <div className="md:col-span-1">
          <SiteLogo />
          <p className="mt-3 text-sm text-slate-500">Bulk imports coordinated for serious buyers.</p>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h3 className="text-sm font-semibold text-text">{column.title}</h3>
            <ul className="mt-3 space-y-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-slate-500 hover:text-text">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border py-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <span>© 2026 PoolTrade Imports Ltd.</span>
          <span>Nairobi, Kenya</span>
        </div>
      </div>
    </footer>
  );
}
