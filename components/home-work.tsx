import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { workExperiences } from "@/content/experience";
import { diplomaProject, projects, type Project } from "@/content/projects";
import { getAllPosts, formatDate } from "@/lib/blog";
import { getCachedContributions } from "@/lib/get-cached-contributions";
import { siteConfig } from "@/lib/site";
import { GitHubContributions, GitHubContributionsFallback } from "./github-contributions";
import { TravelGlobe } from "./travel-globe";
import { WorkExperience } from "./work-experience";
import { getProduct } from "@/content/products";
import { GlobeGrid, ProductArt } from "./product-art";
import styles from "./home-work.module.css";

function GlobePrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <GlobeGrid />
      <g transform="translate(270 155) rotate(-23)">
        <path d="M113 -38C245 -25 206 30 0 42S-246 -23 -113 -38" fill="none" stroke="#101010" strokeWidth="10" />
        <path d="M113 -38C245 -25 206 30 0 42S-246 -23 -113 -38" fill="none" stroke="#fff" strokeWidth="3" />
        <path transform="translate(144 13) rotate(-24)" d="M-25 -14L25 0L-25 14L-14 0Z" fill="#fff" stroke="#101010" strokeWidth="2" />
      </g>
    </svg>
  );
}

function SectionTitle({ number, title, href, action }: {
  number: string;
  title: string;
  href: string;
  action: string;
}) {
  return (
    <div className={styles.title}>
      <h2><span aria-hidden="true">{number}</span>{title}</h2>
      <Link href={href}>{action} <ArrowRight size={17} aria-hidden="true" /></Link>
    </div>
  );
}

function TechStack({ name, technologies }: Pick<Project, "name" | "technologies">) {
  return (
    <ul className={styles.stack} aria-label={`${name} technologies`}>
      {technologies.map((technology) => <li key={technology}>{technology}</li>)}
    </ul>
  );
}

function ProjectRow({ project, subtitle = project.category }: { project: Project; subtitle?: string }) {
  return (
    <article className={styles.row}>
      <div>
        <h3>{project.name}</h3>
        <p>{subtitle}</p>
        <TechStack name={project.name} technologies={project.technologies} />
      </div>
      <div className={styles.links}>
        {project.links.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        ))}
      </div>
    </article>
  );
}

export function HomeWork() {
  const contributions = getCachedContributions("MatejBendik");
  const shipSafe = getProduct("shipsafe-ai");
  const globe = projects.find((project) => project.name === "GlobeAlbum")!;
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className={styles.container}>
      <section id="work" aria-label="Selected work">
        <SectionTitle number="01" title="Selected work" action="Explore products" href="/products" />
        <ProjectRow project={diplomaProject} subtitle={diplomaProject.description} />
        <div className={styles.features}>
          <Link href="/products/shipsafe-ai">
            {shipSafe && <ProductArt product={shipSafe} />}
            <h3>ShipSafe AI <ArrowUpRight aria-hidden="true" /></h3>
            <p>A pre-launch security review for apps built with AI coding agents.</p>
            <TechStack name="ShipSafe AI" technologies={["Notion", "Node.js", "Codex", "Claude Code", "Cursor"]} />
          </Link>
          <a href={globe.links[0].href}>
            <div className={styles.globe}><GlobePrint /></div>
            <h3>{globe.name} <ArrowUpRight aria-hidden="true" /></h3>
            <p>Turn your travel photos into a globe you can spin and share.</p>
            <TechStack name={globe.name} technologies={globe.technologies} />
          </a>
        </div>
        {projects.filter((project) => project !== globe && project !== diplomaProject).map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </section>
      <section id="experience">
        <SectionTitle number="02" title="Experience" action="About me" href="/about" />
        <div className={styles.experience}>
          <WorkExperience experiences={workExperiences} className="bg-transparent px-0" />
          <div className={styles.activity}>
            <Suspense fallback={<GitHubContributionsFallback />}>
              <GitHubContributions contributions={contributions} githubProfileUrl={siteConfig.socials.github} />
            </Suspense>
            <h3>My travels on <a href={globe.links[0].href}>GlobeAlbum <ArrowUpRight size={18} aria-hidden="true" /></a></h3>
            <TravelGlobe />
          </div>
        </div>
      </section>
      <section id="writing">
        <SectionTitle number="03" title="Writing" action="All posts" href="/blog" />
        {posts.map((post) => (
          <Link key={post.slug} className={styles.post} href={`/blog/${post.slug}`}>
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <h3>{post.title}</h3>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        ))}
      </section>
    </div>
  );
}
