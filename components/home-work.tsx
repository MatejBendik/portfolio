import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { workExperiences } from "@/content/experience";
import { projects } from "@/content/projects";
import { getAllPosts, formatDate } from "@/lib/blog";
import { getCachedContributions } from "@/lib/get-cached-contributions";
import { siteConfig } from "@/lib/site";
import { GitHubContributions, GitHubContributionsFallback } from "./github-contributions";
import { TravelGlobe } from "./travel-globe";
import { WorkExperience } from "./work-experience";
import styles from "./home-work.module.css";

function GlobePrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <g transform="translate(270 155) rotate(24)" fill="none" stroke="var(--signal)" strokeWidth="2">
        <circle r="111" />
        {[29, 56, 79, 96, 107].map((radius) => (
          <ellipse key={radius} rx={radius} ry="111" />
        ))}
        {[0, 29, 56, 79, 96, 107].map((y) => {
          const width = Math.sqrt(111 ** 2 - y ** 2);
          return <path key={y} d={`M-${width} ${y}H${width} M-${width} -${y}H${width}`} />;
        })}
        <path d="M0 -111V111" />
      </g>
      <g transform="translate(270 155) rotate(-23)">
        <path d="M113 -38C245 -25 206 30 0 42S-246 -23 -113 -38" fill="none" stroke="#101010" strokeWidth="10" />
        <path d="M113 -38C245 -25 206 30 0 42S-246 -23 -113 -38" fill="none" stroke="#fff" strokeWidth="3" />
        <path transform="translate(144 13) rotate(-24)" d="M-25 -14L25 0L-25 14L-14 0Z" fill="#fff" stroke="#101010" strokeWidth="2" />
      </g>
    </svg>
  );
}

function ShieldPrint() {
  return (
    <svg viewBox="0 0 540 310" aria-hidden="true">
      <defs>
        <linearGradient id="shield-metal" x2="1" y2="0.75">
          <stop stopColor="#767676" />
          <stop offset=".35" stopColor="#fff" />
          <stop offset=".64" stopColor="#989898" />
          <stop offset="1" stopColor="#ebebeb" />
        </linearGradient>
      </defs>
      <g transform="translate(258 154) skewY(-12) scale(.91 1)">
        {Array.from({ length: 10 }, (_, index) => (
          <path
            key={index}
            transform={`translate(${(9 - index) * 4} ${(9 - index) * 2})`}
            d="M0 -111Q42 -89 102 -83V-21Q102 61 0 112Q-102 61 -102 -21V-83Q-42 -89 0 -111Z"
            stroke="url(#shield-metal)"
            strokeWidth="2"
            fill={index === 9 ? "url(#shield-metal)" : "#181818"}
          />
        ))}
        <path d="M0 -90Q34 -72 82 -66V-21Q82 45 0 90Q-82 45 -82 -21V-66Q-34 -72 0 -90Z" fill="#191919" />
        <path d="M-41 -11L-11 19L44 -36" fill="none" stroke="var(--signal)" strokeWidth="19" />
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

export function HomeWork() {
  const contributions = getCachedContributions("MatejBendik");
  const globe = projects.find((project) => project.name === "GlobeAlbum")!;
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className={styles.container}>
      <section id="work" aria-label="Selected work">
        <SectionTitle number="01" title="Selected work" action="Explore products" href="/products" />
        <div className={styles.features}>
          <Link href="/products/shipsafe-ai">
            <div className={styles.shield}><ShieldPrint /></div>
            <h3>ShipSafe AI <ArrowUpRight aria-hidden="true" /></h3>
            <p>A pre-launch security review for apps built with AI coding agents.</p>
          </Link>
          <a href={globe.links[0].href}>
            <div className={styles.globe}><GlobePrint /></div>
            <h3>{globe.name} <ArrowUpRight aria-hidden="true" /></h3>
            <p>Turn your travel photos into a globe you can spin and share.</p>
          </a>
        </div>
        {projects.filter((project) => project !== globe).map((project) => (
          <article className={styles.row} key={project.name}>
            <h3>{project.name}</h3>
            <p>{project.category}</p>
            <div>
              {project.links.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </article>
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
