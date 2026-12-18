import Image from "next/image";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/site";
import styles from "./hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.intro}>
        <p className={styles.location}>
          <MapPin size={15} aria-hidden /> Based in {siteConfig.location}
        </p>
        <h1 id="name">Matej<br />Bendík<span>.</span></h1>
        <p className={styles.bio}>
          Full-stack developer &amp; AI enthusiast. I build in public,
          from AI study tools to security checklists for developers.
        </p>
        <div className={styles.actions}>
          <a href="#work" className={styles.primary}>
            View work <ArrowDown size={17} aria-hidden />
          </a>
          <a href={siteConfig.socials.github}>GitHub <ArrowUpRight aria-hidden /></a>
          <a href={siteConfig.socials.x}>X <ArrowUpRight aria-hidden /></a>
        </div>
      </div>
      <div className={styles.art} aria-hidden>
        <div className={styles.sun} />
        <svg viewBox="0 0 600 600" fill="none" stroke="currentColor">
          <path d="M25 92h18m-9-9v18M550 505h18m-9-9v18" />
          <ellipse cx="300" cy="320" rx="315" ry="127" transform="rotate(-27 300 320)" />
        </svg>
        <Image
          src="/images/matej-bendik-hero.png"
          alt=""
          width={1096}
          height={1435}
          sizes="(max-width: 720px) 80vw, (max-width: 1364px) 40vw, 545px"
          preload
        />
        <svg viewBox="0 0 600 600" fill="currentColor">
          <path d="M491 47q3 52 49 55-46 4-49 55-4-51-49-55 45-3 49-55Z" />
          <circle cx="19.3" cy="463" r="8" />
        </svg>
      </div>
    </section>
  );
}
