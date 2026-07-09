import type { Metadata } from "next";

import "@/app/globals.css";

export const metadata: Metadata = {
  title: "PoolTrade | Import Together. Pay Wholesale.",
  description: "Pool B2B import orders to meet supplier MOQs and unlock factory pricing."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
