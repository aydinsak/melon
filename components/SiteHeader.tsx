import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link href="/" className="brand-wordmark">
          Athalla Farm
        </Link>
        <SiteNav />
      </div>
    </header>
  );
}
