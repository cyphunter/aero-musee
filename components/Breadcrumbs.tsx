import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";

type Crumb = { name: string; path: string };

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const full = [{ name: "Accueil", path: "/" }, ...items];
  const jsonLd = buildBreadcrumbJsonLd(full);

  return (
    <>
      <nav
        aria-label="Fil d'Ariane"
        className="text-xs uppercase tracking-[0.2em] text-ivory/60"
      >
        <ol className="flex flex-wrap items-center gap-2">
          {full.map((item, i) => {
            const isLast = i === full.length - 1;
            return (
              <li key={`${item.path}-${i}`} className="flex items-center gap-2">
                {i === 0 ? (
                  <Link
                    href="/"
                    className="flex items-center gap-1 transition hover:text-copper-bright"
                    aria-label={`${siteConfig.name} — Accueil`}
                  >
                    <Home className="h-3 w-3" />
                  </Link>
                ) : isLast ? (
                  <span className="text-copper-bright" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.path}
                    className="transition hover:text-copper-bright"
                  >
                    {item.name}
                  </Link>
                )}
                {!isLast && (
                  <ChevronRight
                    className="h-3 w-3 opacity-40"
                    aria-hidden="true"
                  />
                )}
              </li>
            );
          })}
        </ol>
      </nav>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
