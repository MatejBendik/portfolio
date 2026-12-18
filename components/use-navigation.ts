import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export function useNavigation() {
  const pathname = usePathname();
  const [workVisible, setWorkVisible] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const work = document.getElementById("work");
    if (!work) return;
    const observer = new IntersectionObserver(
      ([entry]) => setWorkVisible(entry.isIntersecting),
      { rootMargin: "-80px 0px -50px" },
    );
    observer.observe(work);
    return () => observer.disconnect();
  }, [pathname]);

  return navigation.map(({ label, href }) => {
    const inSection = href === "/#work"
      ? pathname === "/" && workVisible
      : pathname.startsWith(href + "/");
    const current: "page" | "location" | undefined =
      pathname === href ? "page" : inSection ? "location" : undefined;
    return { label, href, current };
  });
}
