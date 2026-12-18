import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiGumroad, SiInstagram, SiX } from "react-icons/si";
import { siteConfig } from "@/lib/site";

export const socialProfiles = {
  x: { label: "X", icon: SiX },
  github: { label: "GitHub", icon: SiGithub },
  gumroad: { label: "Gumroad", icon: SiGumroad },
  linkedin: { label: "LinkedIn", icon: FaLinkedin },
  instagram: { label: "Instagram", icon: SiInstagram },
} as const;

type Platform = keyof typeof socialProfiles;
export const platforms = Object.keys(socialProfiles) as Platform[];

export const socialLinkClass =
  "group inline-flex size-11 items-center justify-center rounded-full transition-colors hover:bg-(--signal) hover:text-black focus-visible:bg-(--signal) focus-visible:text-black";

export function SocialLinks({
  profiles = platforms,
  newTab = false,
}: {
  profiles?: Platform[];
  newTab?: boolean;
}) {
  return (
    <div className="flex flex-wrap items-center gap-1">
      {profiles.map((platform) => {
        const { label, icon: Icon } = socialProfiles[platform];
        return (
          <a
            key={platform}
            href={siteConfig.socials[platform]}
            aria-label={label}
            title={label}
            target={newTab ? "_blank" : undefined}
            rel={newTab ? "noreferrer" : undefined}
            className={socialLinkClass}
          >
            <Icon
              aria-hidden="true"
              className="size-[21px] motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-110 motion-safe:group-focus-visible:scale-110"
            />
          </a>
        );
      })}
    </div>
  );
}
