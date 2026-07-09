import Link from "next/link";

export function SiteLogo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="PoolTrade home">
      <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-sm font-semibold text-white">
        PT
      </span>
      <span className="text-sm font-semibold tracking-normal text-text">PoolTrade</span>
    </Link>
  );
}
