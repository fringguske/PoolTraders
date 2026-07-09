import Link from "next/link";

import { SiteLogo } from "@/components/site-logo";
import { buttonVariants } from "@/components/ui/button";

const links = [
  { href: "/#how-it-works", label: "How it Works" },
  { href: "/marketplace", label: "Open Deals" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <SiteLogo />
        <nav className="hidden items-center gap-6 md:flex" aria-label="Main navigation">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm font-medium text-slate-600 hover:text-text">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/login" className={buttonVariants({ variant: "ghost", className: "hidden sm:inline-flex" })}>
            Login
          </Link>
          <Link href="/register" className={buttonVariants()}>
            Sign Up
          </Link>
        </div>
      </div>
    </header>
  );
}
