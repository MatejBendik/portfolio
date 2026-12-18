import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="site-container flex min-h-[65svh] flex-col justify-center py-16">
      <p className="kicker">404 / Page not found</p>
      <h1 className="detail-title mt-6 max-w-[18ch]">This page has not been shipped<span aria-hidden="true">.</span></h1>
      <Link href="/" className="action-link mt-9"><ArrowLeft size={18} aria-hidden="true" /> Back home</Link>
    </section>
  );
}
