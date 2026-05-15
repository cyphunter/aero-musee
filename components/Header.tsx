"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Ticket } from "lucide-react";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { navigation } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("/").slice(0, 2).join("/"));
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-sky-deep/8 bg-ivory/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:h-24 lg:px-10">
        <Logo variant={scrolled ? "dark" : "light"} />

        <nav
          className="hidden lg:flex lg:items-center lg:gap-1"
          aria-label="Navigation principale"
        >
          {navigation.slice(0, 7).map((item) => (
            <div
              key={item.href}
              className="relative"
              onMouseEnter={() => setHovered(item.label)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link
                href={item.href}
                className={cn(
                  "group flex items-center gap-1 px-4 py-2 text-sm font-medium transition",
                  isActive(item.href)
                    ? scrolled
                      ? "text-copper"
                      : "text-copper-bright"
                    : scrolled
                      ? "text-sky-deep hover:text-copper"
                      : "text-ivory hover:text-copper-bright",
                )}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
                {item.children && (
                  <ChevronDown
                    className="h-3.5 w-3.5 opacity-60 transition group-hover:rotate-180 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={cn(
                    "absolute -bottom-0.5 left-4 right-4 h-px origin-left scale-x-0 transition-transform duration-300",
                    scrolled ? "bg-copper" : "bg-copper-bright",
                    (isActive(item.href) || hovered === item.label) &&
                      "scale-x-100",
                  )}
                />
              </Link>

              <AnimatePresence>
                {item.children && hovered === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    className="absolute left-0 top-full pt-3"
                  >
                    <div className="min-w-[320px] overflow-hidden rounded-lg border border-sky-deep/8 bg-ivory shadow-[var(--shadow-elevated)]">
                      <ul className="p-2">
                        {item.children.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              className="block rounded-md px-4 py-3 transition hover:bg-cream"
                            >
                              <div className="text-sm font-medium text-sky-deep">
                                {child.label}
                              </div>
                              {child.description && (
                                <div className="mt-0.5 text-xs text-metal-dark">
                                  {child.description}
                                </div>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/visiter/horaires-tarifs"
            className={cn(
              "hidden items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition md:inline-flex",
              scrolled
                ? "border-sky-deep bg-ivory text-sky-deep hover:bg-sky-deep hover:text-ivory"
                : "border-copper bg-copper text-ivory hover:bg-copper-soft hover:border-copper-soft",
            )}
          >
            <Ticket className="h-4 w-4" />
            Préparer ma visite
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
