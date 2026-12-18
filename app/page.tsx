import { HomeWork } from "@/components/home-work";
import { Hero } from "@/components/hero";
import { siteConfig } from "@/lib/site";

export default function Home() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: "https://matejbendik.com",
    image: "https://matejbendik.com/images/matej-bendik-hero.png",
    jobTitle: "Full-stack developer",
    homeLocation: { "@type": "Country", name: siteConfig.location },
    sameAs: Object.values(siteConfig.socials),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Hero />
      <HomeWork />
    </>
  );
}
