"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ChevronDown, MapPin, Phone, Mail } from "lucide-react";
import { navigation } from "@/lib/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { cn } from "@/lib/utils";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-sky-deep/15 bg-ivory/80 text-sky-deep backdrop-blur transition hover:bg-sky-deep hover:text-ivory lg:hidden"
        aria-label="Ouvrir le menu"
        aria-expanded={open}
      >
        <Menu className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-sky-deep/40 backdrop-blur-sm lg:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 280 }}
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-md flex-col overflow-y-auto bg-sky-deep text-ivory lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menu principal"
          >
            <div className="flex items-center justify-between border-b border-ivory/10 px-6 py-5">
              <span className="font-display text-lg">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/15 transition hover:bg-ivory/10"
                aria-label="Fermer le menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex-1 px-6 py-6">
              <ul className="flex flex-col gap-1">
                {navigation.map((item) => (
                  <li key={item.href}>
                    {item.children ? (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpanded(
                              expanded === item.label ? null : item.label,
                            )
                          }
                          className="flex w-full items-center justify-between py-3 font-display text-2xl transition hover:text-copper-bright"
                          aria-expanded={expanded === item.label}
                        >
                          {item.label}
                          <ChevronDown
                            className={cn(
                              "h-5 w-5 transition-transform duration-300",
                              expanded === item.label && "rotate-180",
                            )}
                          />
                        </button>
                        <AnimatePresence>
                          {expanded === item.label && (
                            <motion.ul
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden pl-4"
                            >
                              {item.children.map((child) => (
                                <li key={child.href}>
                                  <Link
                                    href={child.href}
                                    className="flex flex-col gap-1 border-l border-ivory/10 py-2 pl-4 text-sm transition hover:border-copper hover:text-copper-bright"
                                  >
                                    <span className="font-medium">
                                      {child.label}
                                    </span>
                                    {child.description && (
                                      <span className="text-xs opacity-60">
                                        {child.description}
                                      </span>
                                    )}
                                  </Link>
                                </li>
                              ))}
                            </motion.ul>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        href={item.href}
                        className="block py-3 font-display text-2xl transition hover:text-copper-bright"
                      >
                        {item.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>

            <div className="border-t border-ivory/10 px-6 py-6">
              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 transition hover:text-copper-bright"
                >
                  <Mail className="h-4 w-4 text-copper" />
                  {siteConfig.contact.email}
                </a>
                <a
                  href={`tel:${siteConfig.contact.president.phone}`}
                  className="flex items-center gap-3 transition hover:text-copper-bright"
                >
                  <Phone className="h-4 w-4 text-copper" />
                  {siteConfig.contact.president.phoneDisplay}
                </a>
                <div className="flex items-start gap-3 opacity-75">
                  <MapPin className="mt-0.5 h-4 w-4 text-copper" />
                  <span>
                    {siteConfig.address.street}
                    <br />
                    {siteConfig.address.postalCode} {siteConfig.address.city}
                  </span>
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
