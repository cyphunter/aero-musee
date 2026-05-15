import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./SocialIcons";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/siteConfig";
import { footerNav } from "@/lib/navigation";

export function Footer() {
  return (
    <footer className="relative grain overflow-hidden bg-sky-deep text-ivory">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-copper to-transparent" />

      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/70">
              Un siècle d'aviation et d'aventure spatiale, préservé au cœur de
              la Bretagne par les bénévoles passionnés du MAM.
            </p>

            <ul className="mt-8 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="group inline-flex items-center gap-3 text-ivory/80 transition hover:text-copper-bright"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 transition group-hover:border-copper">
                    <Mail className="h-4 w-4" />
                  </span>
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.contact.president.phone}`}
                  className="group inline-flex items-center gap-3 text-ivory/80 transition hover:text-copper-bright"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/15 transition group-hover:border-copper">
                    <Phone className="h-4 w-4" />
                  </span>
                  {siteConfig.contact.president.phoneDisplay}
                </a>
              </li>
              <li>
                <address className="not-italic">
                  <span className="inline-flex items-start gap-3 text-ivory/80">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory/15">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <span className="leading-relaxed">
                      Aérodrome de Vannes-Monterblanc
                      <br />
                      Siège : {siteConfig.address.street}
                      <br />
                      {siteConfig.address.postalCode} {siteConfig.address.city}
                    </span>
                  </span>
                </address>
              </li>
            </ul>

            <div className="mt-8 flex items-center gap-2">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition hover:border-copper hover:bg-copper hover:text-sky-deep"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition hover:border-copper hover:bg-copper hover:text-sky-deep"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/15 transition hover:border-copper hover:bg-copper hover:text-sky-deep"
              >
                <YoutubeIcon className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-4">
            <FooterColumn title="Visiter" items={footerNav.visiter} />
            <FooterColumn title="Le Musée" items={footerNav.musee} />
            <FooterColumn title="Association" items={footerNav.association} />
            <FooterColumn title="Information" items={footerNav.info} />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.legal.associationName}
            {" — "}Association loi 1901 reconnue d'intérêt général
          </p>
          <p>
            RNA {siteConfig.legal.rna} · SIRET {siteConfig.legal.siret}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({
  title,
  items,
}: {
  title: string;
  items: { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-sm font-medium uppercase tracking-[0.2em] text-copper">
        {title}
      </h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="text-sm text-ivory/70 transition hover:text-copper-bright"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
