import { PageHero } from "@/components/PageHero";
import { SectionReveal } from "@/components/SectionReveal";
import { MagneticButton } from "@/components/MagneticButton";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { Mail, Phone, MapPin, ArrowUpRight, Clock } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "@/components/SocialIcons";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Contactez le Morbihan Aéro Musée à ${siteConfig.contact.email} ou par téléphone. Adresse : ${siteConfig.address.street}, ${siteConfig.address.postalCode} ${siteConfig.address.city}. Réponse rapide assurée.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons-en."
        description="Une question sur la visite, une demande de groupe, une proposition de partenariat ? Le meilleur moyen de nous joindre est de nous écrire — nous nous engageons à vous répondre."
        breadcrumbs={[
          { name: "Contact", path: "/contact" },
        ]}
        backgroundImage="/images/site/aerodrome-plan.jpg"
        backgroundAlt="Plan des hangars sur l'aérodrome de Vannes-Monterblanc"
      />

      <section className="bg-ivory py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <SectionReveal className="lg:col-span-5">
              <p className="eyebrow">Nos coordonnées</p>
              <h2 className="fluid-h2 mt-4 font-display text-sky-deep text-balance">
                Comment nous joindre.
              </h2>
              <p className="mt-6 text-metal-dark">
                Le meilleur moyen de nous contacter reste le courriel, auquel
                nous répondons rapidement. Vous pouvez aussi joindre
                directement notre président ou notre responsable communication
                par téléphone.
              </p>

              <ul className="mt-10 space-y-6">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="group flex items-start gap-4 transition"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-deep text-copper transition group-hover:bg-copper group-hover:text-sky-deep">
                      <Mail className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.2em] text-copper">
                        Email
                      </span>
                      <span className="mt-1 block font-display text-xl text-sky-deep group-hover:text-copper">
                        {siteConfig.contact.email}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={`tel:${siteConfig.contact.president.phone}`}
                    className="group flex items-start gap-4 transition"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-deep text-copper transition group-hover:bg-copper group-hover:text-sky-deep">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.2em] text-copper">
                        {siteConfig.contact.president.role} —{" "}
                        {siteConfig.contact.president.name}
                      </span>
                      <span className="mt-1 block font-display text-xl text-sky-deep group-hover:text-copper">
                        {siteConfig.contact.president.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={`tel:${siteConfig.contact.communication.phone}`}
                    className="group flex items-start gap-4 transition"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-deep text-copper transition group-hover:bg-copper group-hover:text-sky-deep">
                      <Phone className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-[0.2em] text-copper">
                        {siteConfig.contact.communication.role} —{" "}
                        {siteConfig.contact.communication.name}
                      </span>
                      <span className="mt-1 block font-display text-xl text-sky-deep group-hover:text-copper">
                        {siteConfig.contact.communication.phoneDisplay}
                      </span>
                    </span>
                  </a>
                </li>

                <li>
                  <address className="not-italic">
                    <div className="flex items-start gap-4">
                      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-deep text-copper">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="text-xs uppercase tracking-[0.2em] text-copper">
                          Siège
                        </div>
                        <div className="mt-1 font-display text-xl text-sky-deep">
                          {siteConfig.address.name}
                        </div>
                        <div className="mt-1 text-metal-dark">
                          {siteConfig.address.street}
                          <br />
                          {siteConfig.address.postalCode}{" "}
                          {siteConfig.address.city}
                        </div>
                      </div>
                    </div>
                  </address>
                </li>

                <li>
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky-deep text-copper">
                      <Clock className="h-5 w-5" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-[0.2em] text-copper">
                        Horaires d'ouverture
                      </div>
                      <div className="mt-1 font-display text-xl text-sky-deep">
                        {siteConfig.hours.season},{" "}
                        {siteConfig.hours.opening.replace(":", "h")}–
                        {siteConfig.hours.closing.replace(":", "h")}
                      </div>
                      <div className="mt-1 text-sm text-metal-dark">
                        Groupes & scolaires sur RDV toute l'année
                      </div>
                    </div>
                  </div>
                </li>
              </ul>

              <div className="mt-10">
                <p className="text-xs uppercase tracking-[0.2em] text-copper">
                  Réseaux sociaux
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-deep/15 transition hover:border-copper hover:bg-copper hover:text-ivory"
                  >
                    <FacebookIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-deep/15 transition hover:border-copper hover:bg-copper hover:text-ivory"
                  >
                    <InstagramIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.social.youtube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-sky-deep/15 transition hover:border-copper hover:bg-copper hover:text-ivory"
                  >
                    <YoutubeIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
              <div className="sticky top-32 overflow-hidden rounded-lg border border-sky-deep/8 bg-cream p-10 lg:p-12">
                <p className="eyebrow">Écrivez-nous</p>
                <h2 className="fluid-h3 mt-4 font-display text-sky-deep text-balance">
                  Une question, une demande, une idée ?
                </h2>
                <p className="mt-6 text-metal-dark">
                  Envoyez-nous un courriel en précisant l'objet de votre
                  demande. Notre équipe vous répond dans les meilleurs délais,
                  y compris hors saison.
                </p>

                <div className="mt-8 space-y-3">
                  <MagneticButton
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Demande générale")}`}
                    external
                    className="w-full"
                    icon={<ArrowUpRight className="h-4 w-4" />}
                  >
                    Envoyer un courriel
                  </MagneticButton>
                  <p className="text-center text-sm text-metal-dark">
                    ou directement à{" "}
                    <a
                      href={`mailto:${siteConfig.contact.email}`}
                      className="font-medium text-sky-deep underline-offset-4 hover:text-copper hover:underline"
                    >
                      {siteConfig.contact.email}
                    </a>
                  </p>
                </div>

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Visite groupe")}`}
                    className="rounded-md border border-sky-deep/10 bg-ivory p-4 text-sm transition hover:border-copper hover:bg-copper/5"
                  >
                    <span className="block text-xs uppercase tracking-[0.15em] text-copper">
                      Sujet
                    </span>
                    <span className="mt-1 block font-medium text-sky-deep">
                      Visite groupe
                    </span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Don / mécénat")}`}
                    className="rounded-md border border-sky-deep/10 bg-ivory p-4 text-sm transition hover:border-copper hover:bg-copper/5"
                  >
                    <span className="block text-xs uppercase tracking-[0.15em] text-copper">
                      Sujet
                    </span>
                    <span className="mt-1 block font-medium text-sky-deep">
                      Don / mécénat
                    </span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Adhésion")}`}
                    className="rounded-md border border-sky-deep/10 bg-ivory p-4 text-sm transition hover:border-copper hover:bg-copper/5"
                  >
                    <span className="block text-xs uppercase tracking-[0.15em] text-copper">
                      Sujet
                    </span>
                    <span className="mt-1 block font-medium text-sky-deep">
                      Adhésion
                    </span>
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Demande presse")}`}
                    className="rounded-md border border-sky-deep/10 bg-ivory p-4 text-sm transition hover:border-copper hover:bg-copper/5"
                  >
                    <span className="block text-xs uppercase tracking-[0.15em] text-copper">
                      Sujet
                    </span>
                    <span className="mt-1 block font-medium text-sky-deep">
                      Demande presse
                    </span>
                  </a>
                </div>
              </div>
            </SectionReveal>
          </div>
        </div>
      </section>

      <section className="bg-cream py-0">
        <div className="relative h-[420px] w-full overflow-hidden">
          <iframe
            title={`Plan d'accès — ${siteConfig.name}`}
            src={`https://www.google.com/maps?q=${siteConfig.location.latitude},${siteConfig.location.longitude}&hl=fr&z=13&output=embed`}
            className="h-full w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </section>
    </>
  );
}
