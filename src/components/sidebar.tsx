import Link from "next/link";
import { BarChart3, FileText, MessageSquare, PackageCheck, Settings, Truck, Wallet } from "lucide-react";

import { SiteLogo } from "@/components/site-logo";
import { cn } from "@/lib/utils";

const items = [
  { label: "Dashboard", href: "/dashboard", icon: BarChart3, active: true },
  { label: "Orders", href: "#", icon: PackageCheck },
  { label: "Messages", href: "#", icon: MessageSquare },
  { label: "Wallet", href: "#", icon: Wallet },
  { label: "Documents", href: "#", icon: FileText },
  { label: "Tracking", href: "#", icon: Truck },
  { label: "Settings", href: "#", icon: Settings }
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-64 border-r border-border bg-white lg:block">
      <div className="border-b border-border p-4">
        <SiteLogo />
      </div>
      <nav className="space-y-1 p-3" aria-label="Dashboard navigation">
        {items.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-text",
              item.active && "bg-slate-100 text-text"
            )}
          >
            <item.icon className="h-4 w-4" aria-hidden="true" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
