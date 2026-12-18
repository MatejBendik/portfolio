import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function PageIntro({ title, description }: { title: string; description: string }) {
  return (
    <header className="site-container grid items-end gap-6 py-12 md:grid-cols-[1.3fr_1fr] md:gap-12 md:py-20">
      <h1 className="display-title">{title}<span aria-hidden="true">.</span></h1>
      <p className="lead max-w-md md:justify-self-end">{description}</p>
    </header>
  );
}

export function BackLink({ href, children }: { href: string; children: string }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 py-2 text-sm font-medium">
      <ArrowLeft size={17} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
      {children}
    </Link>
  );
}
