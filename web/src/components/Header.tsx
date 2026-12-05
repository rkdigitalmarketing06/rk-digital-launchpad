import Link from "next/link";
import { NAV } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-white/90 backdrop-blur">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <div className="container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2" aria-label="RK Digital Marketing home">
          {/* Official logo, unmodified */}
          <img src="/logo.jpeg" alt="RK Digital Marketing logo" width={48} height={44} className="h-11 w-auto" />
          <span className="hidden font-heading text-base font-bold text-heading sm:inline">RK Digital Marketing</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {NAV.map((item) => (
              <li key={item.label} className="group relative">
                <Link href={item.href} className="rounded-full px-3 py-2 text-sm font-medium text-heading hover:text-primary">
                  {item.label}
                </Link>
                {item.children && (
                  <ul className="invisible absolute left-0 top-full z-50 w-64 rounded-2xl border border-border bg-white p-2 opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="block rounded-xl px-3 py-2 text-sm text-body hover:bg-card hover:text-primary">
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/free-consultation" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            Free Consultation
          </Link>
          <details className="relative lg:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-border" aria-label="Open menu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-12 max-h-[80vh] w-72 overflow-y-auto rounded-2xl border border-border bg-white p-3 shadow-xl">
              <ul className="space-y-1">
                {NAV.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="block rounded-xl px-3 py-2 font-semibold text-heading">
                      {item.label}
                    </Link>
                    {item.children && (
                      <ul className="mb-2 ml-3 border-l border-border pl-2">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block rounded-lg px-3 py-1.5 text-sm text-body">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                <li>
                  <Link href="/free-consultation" className="btn-primary mt-2 w-full">
                    Free Consultation
                  </Link>
                </li>
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
