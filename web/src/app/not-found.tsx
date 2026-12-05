import Link from "next/link";

export default function NotFound() {
  return (
    <section className="py-24">
      <div className="container max-w-2xl text-center">
        <p className="gradient-text font-heading text-7xl font-extrabold">404</p>
        <h1 className="mt-4 text-3xl font-bold">Page not found</h1>
        <p className="mt-3">The page you are looking for has moved or does not exist.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn-primary">Go to homepage</Link>
          <Link href="/contact" className="btn-outline">Contact us</Link>
        </div>
      </div>
    </section>
  );
}
