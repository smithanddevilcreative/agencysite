import Link from "next/link";
import { CTASection } from "@/components/CTASection";
import { AutoVideoSizing } from "@/components/AutoVideoSizing";
import type { ProjectPageData } from "@/lib/project-pages";

const relatedServices: Record<string, { label: string; href: string }[]> = {
  "humbug": [
    { label: "Branding for Hospitality & Visitor Attractions", href: "/services/brand-strategy-design/" },
    { label: "Campaigns & Content", href: "/services/campaigns-content" },
  ],
  "pop-playrooms": [
    { label: "Branding for Hospitality & Visitor Attractions", href: "/services/brand-strategy-design/" },
    { label: "Venue design for leisure and attractions", href: "/services/venue-experience-design/" },
    { label: "Wayfinding & Creative Signage", href: "/services/wayfinding-signage/" },
    { label: "Mini Golf Design & Build", href: "/services/mini-golf" },
    { label: "Themed Experiences", href: "/services/themed-experiences" },
  ],
  "mighty-adventures": [
    { label: "Branding for Hospitality & Visitor Attractions", href: "/services/brand-strategy-design/" },
    { label: "Wayfinding & Creative Signage", href: "/services/wayfinding-signage/" },
    { label: "Digital & Web", href: "/services/digital-web" },
    { label: "Mini Golf Design & Build", href: "/services/mini-golf" },
    { label: "Themed Experiences", href: "/services/themed-experiences" },
  ],
  "draughts": [
    { label: "CRM & Email Marketing", href: "/services/crm-email-marketing/" },
  ],
  "allstars-sports-bars": [
    { label: "CRM & Email Marketing", href: "/services/crm-email-marketing/" },
    { label: "Digital & Web", href: "/services/digital-web" },
  ],
  "levels": [
    { label: "Venue design for leisure and attractions", href: "/services/venue-experience-design/" },
    { label: "Mini Golf Design & Build", href: "/services/mini-golf" },
    { label: "Themed Experiences", href: "/services/themed-experiences" },
  ],
  "t2-design-solutions": [
    { label: "Brand Strategy & Design", href: "/services/brand-strategy-design" },
    { label: "Digital & Web", href: "/services/digital-web" },
  ],
  "mama-bamboo": [
    { label: "Brand Strategy & Design", href: "/services/brand-strategy-design" },
  ],
  "strike": [
    { label: "Brand Strategy & Design", href: "/services/brand-strategy-design" },
    { label: "Digital & Web", href: "/services/digital-web" },
  ],
  "fortune-favours": [
    { label: "Venue design for leisure and attractions", href: "/services/venue-experience-design/" },
    { label: "Brand Strategy & Design", href: "/services/brand-strategy-design" },
    { label: "Themed Experiences", href: "/services/themed-experiences" },
  ],
  "more-concierge": [
    { label: "Brand Strategy & Design", href: "/services/brand-strategy-design" },
    { label: "Digital & Web", href: "/services/digital-web" },
  ],
  "precision-microdrives": [
    { label: "Brand Strategy & Design", href: "/services/brand-strategy-design" },
    { label: "Digital & Web", href: "/services/digital-web" },
  ],
};

const c = {
  main: "study-module__vTcG6G__main",
  layout: "study-module__vTcG6G__layout",
  sticky: "study-module__vTcG6G__sticky",
  stickyInner: "Reveal-module__U2Tp6W__base study-module__vTcG6G__stickyInner",
  title: "study-module__vTcG6G__title",
  block: "study-module__vTcG6G__block",
  label: "study-module__vTcG6G__label",
  description: "study-module__vTcG6G__description",
  services: "study-module__vTcG6G__services",
  back: "study-module__vTcG6G__back",
  backArrow: "study-module__vTcG6G__backArrow",
  content: "study-module__vTcG6G__content",
  hero: "Reveal-module__U2Tp6W__base study-module__vTcG6G__hero",
  lead: "RevealMedia-module__8VxjUa__frame study-module__vTcG6G__lead",
  results: "Reveal-module__U2Tp6W__base study-module__vTcG6G__results",
  result: "study-module__vTcG6G__result",
  resultValue: "study-module__vTcG6G__resultValue",
  resultLabel: "study-module__vTcG6G__resultLabel",
  about: "Reveal-module__U2Tp6W__base study-module__vTcG6G__about",
  aboutLabel: "study-module__vTcG6G__aboutLabel",
  paragraph: "study-module__vTcG6G__paragraph",
  quote: "study-module__vTcG6G__quote",
  quoteText: "study-module__vTcG6G__quoteText",
  quoteBy: "study-module__vTcG6G__quoteBy",
  gallery: "study-module__vTcG6G__gallery",
};

export function ProjectDetailPage({ project }: { project: ProjectPageData }) {
  return (
    <main className={c.main}>
      <AutoVideoSizing />
      <div className={c.layout}>
        <aside className={c.sticky}>
          <div className={c.stickyInner}>
            <h1 className={c.title}>{project.title}</h1>

            <div className={c.block}>
              <p className={c.label}>Project description</p>
              <p className={c.description}>{project.description}</p>
            </div>

            <div className={c.block}>
              <p className={c.label}>Services</p>
              <p className={c.services}>{project.services}</p>
            </div>

            {relatedServices[project.slug]?.length ? (
              <div className={c.block}>
                <p className={c.label}>Explore related services</p>
                <p className={c.services}>
                  {relatedServices[project.slug].map((service, index) => (
                    <span key={service.href}>
                      {index > 0 ? " · " : ""}
                      <Link href={service.href}>{service.label}</Link>
                    </span>
                  ))}
                </p>
              </div>
            ) : null}

            <Link className={c.back} href="/work">
              <span className={c.backArrow} aria-hidden="true">←</span>
              <span>All work</span>
            </Link>
          </div>
        </aside>

        <div className={c.content}>
          {project.heroHtml ? (
            <div className={c.hero} dangerouslySetInnerHTML={{ __html: project.heroHtml }} />
          ) : null}

          {project.leadHtml ? (
            <div className={c.lead} dangerouslySetInnerHTML={{ __html: project.leadHtml }} />
          ) : null}

          {project.results.length ? (
            <section className={c.results}>
              {project.results.map((result) => (
                <div className={c.result} key={result.label}>
                  <p className={c.resultValue}>{result.value}</p>
                  <p className={c.resultLabel}>{result.label}</p>
                </div>
              ))}
            </section>
          ) : null}

          <section className={c.about}>
            <p className={c.aboutLabel}>About the project</p>
            {project.paragraphs.map((paragraph, index) => (
              <p className={c.paragraph} key={index}>{paragraph}</p>
            ))}
            {project.slug === "wonderball-mini-golf" && (
              <p className={c.paragraph}>
                Explore our <Link href="/services/mini-golf/">mini golf course design and build service</Link>.
              </p>
            )}
            {project.bodyHtml ? <div dangerouslySetInnerHTML={{ __html: project.bodyHtml }} /> : null}
            {project.quote ? (
              <blockquote className={c.quote}>
                <p className={c.quoteText}>“{project.quote.text.replace(/^“|”$/g, "")}”</p>
                <footer className={c.quoteBy}>{project.quote.by}</footer>
              </blockquote>
            ) : null}
          </section>

          {project.galleryHtml ? (
            <div className={c.gallery} dangerouslySetInnerHTML={{ __html: project.galleryHtml }} />
          ) : null}
        </div>
      </div>

      <CTASection />
    </main>
  );
}
