import { usePathname } from "next/navigation";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Products", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

export function useNavigation() {
  const pathname = usePathname();
  return navigation.map(({ label, href }) => ({
    label,
    href,
    current: pathname === href
      ? "page" as const
      : pathname.startsWith(href + "/") ? "location" as const : undefined,
  }));
}
