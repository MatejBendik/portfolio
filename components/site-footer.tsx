import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto w-[88%] max-w-[1200px] py-10 sm:py-14">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Get in touch
            </p>
            <p className="mt-4 max-w-xl text-[clamp(1rem,6.6vw,1.5rem)] font-medium tracking-tight sm:text-3xl">
              <a href={`mailto:${siteConfig.email}`} className="hover:underline decoration-(--signal) underline-offset-6">
                {siteConfig.email}
              </a>
            </p>
          </div>
          <SocialLinks newTab />
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-border pt-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Matej Bendík.</p>
          <div className="flex gap-4">
            <Link href="/rss.xml" className="hover:text-foreground">RSS</Link>
            <a href="#top" className="hover:text-foreground">Back to top ↑</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
