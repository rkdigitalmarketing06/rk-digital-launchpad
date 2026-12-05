import Link from "next/link";
import { NAV, SITE } from "@/lib/site";

export default function Footer() {
  const services = NAV.find((n) => n.label === "Services")?.children ?? [];
  const countries = NAV.find((n) => n.label === "Countries")?.children ?? [];
  return (
    <footer className="bg-dark-bg text-white/80">
      <div className="container grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img src="/logo.jpeg" alt="RK Digital Marketing logo" width={96} height={88} className="mb-4 h-20 w-auto rounded-xl bg-white p-1" />
          <p className="text-sm leading-6">{SITE.remoteNote}</p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Services</h2>
          <ul className="space-y-1.5 text-sm">
            {services.map((s) => (
              <li key={s.href}><Link className="hover:text-white" href={s.href}>{s.label}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Countries we serve</h2>
          <ul className="space-y-1.5 text-sm">
            {countries.map((s) => (
              <li key={s.href}><Link className="hover:text-white" href={s.href}>Digital marketing for {s.label}</Link></li>
            ))}
          </ul>
          <h2 className="mb-3 mt-6 text-sm font-semibold uppercase tracking-wide text-white">Company</h2>
          <ul className="space-y-1.5 text-sm">
            {[["About Us", "/about"], ["Portfolio", "/portfolio"], ["Case Studies", "/case-studies"], ["Pricing", "/pricing"], ["Blog", "/blog"]].map(([l, h]) => (
              <li key={h}><Link className="hover:text-white" href={h}>{l}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white">Contact</h2>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white" href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><a className="hover:text-white" href={SITE.phoneHref}>{SITE.phone}</a> (WhatsApp available)</li>
            <li>{SITE.location}</li>
            <li className="flex gap-3 pt-2">
              <a className="hover:text-white" href={SITE.instagram} rel="noopener" target="_blank">Instagram</a>
              <a className="hover:text-white" href={SITE.facebook} rel="noopener" target="_blank">Facebook</a>
            </li>
          </ul>
          <Link href="/free-consultation" className="btn-primary mt-6">Book a free consultation</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-5 text-xs sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} RK Digital Marketing. All rights reserved.</p>
          <p className="flex gap-4">
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white">Terms and Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
