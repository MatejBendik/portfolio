import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SocialLinks } from "@/components/social-links";
import { getAge } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "About",
  description: "Meet Matej Bendík, a full-stack developer and AI enthusiast from Slovakia.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="site-container">
      <header className="grid items-center gap-10 py-12 md:grid-cols-[1.25fr_1fr] md:gap-16 md:py-20">
        <div>
          <p className="kicker">About me</p>
          <h1 className="display-title mt-6">I’m Matej<span aria-hidden="true">.</span></h1>
          <p className="lead mt-7 max-w-[42ch]">
            I’m a {getAge()}-year-old full-stack developer from Slovakia. I build tools for developers and explore how AI can help people learn and write safer software.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link href="/#work" className="action-link">View work <ArrowUpRight size={17} aria-hidden="true" /></Link>
            <SocialLinks profiles={["github", "x"]} newTab />
          </div>
        </div>
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[480px]">
          <Image
            src="/images/matej-bendik-portrait.jpg"
            alt="Matej Bendík"
            fill
            preload
            sizes="(max-width: 768px) 88vw, 40vw"
            className="rounded-xl object-cover object-[center_10%] grayscale"
          />
          <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute -bottom-[8%] -left-[6%] w-[23%] fill-(--signal)">
            <path d="M50 0Q52 48 100 50Q52 52 50 100Q48 52 0 50Q48 48 50 0" />
          </svg>
        </div>
      </header>

      <section className="grid gap-6 border-t py-12 md:grid-cols-[1fr_2fr] md:py-20">
        <h2 className="section-heading">Learning by building</h2>
        <div className="prose-founder max-w-[62ch]">
          <p>
            I started by figuring out how websites worked. That curiosity took me to the Technical University of Košice, where I earned my bachelor’s degree in computer science. For my bachelor’s project, I worked on LrnWithAI, a study workspace that turns PDFs into learning materials.
          </p>
          <p>
            I placed third in Slovakia’s ZENIT web development competition. Later, <Link href="/blog/the-hackathon-we-won">building with a team at a hackathon</Link> taught me how much of a project you can cut and still deliver the part people need.
          </p>
          <p>
            With <Link href="/products/shipsafe-ai">ShipSafe AI</Link>, I’m tackling a question I keep coming back to. How do you know an app built with AI is safe to launch?
          </p>
        </div>
      </section>

      <section className="grid gap-6 border-t py-12 md:grid-cols-[1fr_2fr] md:py-20">
        <h2 className="section-heading">Away from code</h2>
        <div className="prose-founder max-w-[62ch]">
          <p>
            I train, read, and take notes. The gym gives me a way to see what regular practice adds up to. Writing in public helps me do the same with software.
          </p>
          <p><Link href="/blog/building-my-home-on-the-internet">Read why I started this site</Link></p>
        </div>
      </section>
    </div>
  );
}
