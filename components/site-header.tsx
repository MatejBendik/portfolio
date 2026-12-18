"use client";

import Link from "next/link";
import { CommandMenu } from "@/components/command-menu";
import { MobileNav } from "@/components/mobile-nav";
import { ThemeToggle } from "@/components/theme-toggle";

import { useNavigation } from "./use-navigation";

export function SiteHeader() {
  const navigation = useNavigation();
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/88 backdrop-blur-xl">
      <div className="mx-auto w-[88%] max-w-[1200px] flex h-18 items-center justify-between gap-4">
        <Link href="/" className="text-[32px] leading-none font-extrabold tracking-[-0.09em]" aria-label="mb. Matej Bendík, home">
          mb<span className="text-(--signal)">.</span>
        </Link>

        <nav className="hidden items-center gap-7 sm:flex sm:absolute sm:left-1/2 sm:-translate-x-1/2" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.current}
              className="py-2 text-sm font-medium aria-[current]:underline hover:underline decoration-(--signal) decoration-2 underline-offset-6"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <CommandMenu />
          <ThemeToggle />
          <MobileNav links={navigation} />
        </div>
      </div>
    </header>
  );
}
