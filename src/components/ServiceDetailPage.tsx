import { Fragment } from "react";
import Link from "next/link";
import proofStyles from "./ServiceProjectProof.module.css";
import capabilityStyles from "./ServiceCapabilities.module.css";
import {VenueHeroSlideshow} from "./VenueHeroSlideshow";
import { EnquiryForm, BookCallLink } from "@/components/EnquiryForm";
import type { ServicePageData } from "@/lib/service-pages";
import { serviceLinks } from "@/lib/site-data";

const projectHeadings: Record<string, string> = {
  "mini-golf": "Explore our mini golf projects",
  "brand-strategy-design": "Explore our hospitality and attraction brands",
  "campaigns-content": "Explore our campaigns and content",
  "wayfinding-signage": "Creative signage in the venue",
  "crm-email-marketing": "CRM in practice",
};

const relatedService: Record<string, { href: string; label: string }> = {
  "venue-experience-design": { href: "/services/wayfinding-signage/", label: "Explore wayfinding and creative signage" },
  "campaigns-content": { href: "/services/crm-email-marketing/", label: "Explore CRM and email marketing" },
};

const c = {
  main: "service-module__T4otXW__main",
  hero: "service-module__T4otXW__hero",
  inner: "service-module__T4otXW__inner",
  breadcrumb: "service-module__T4otXW__breadcrumb",
  heroGrid: "service-module__T4otXW__heroGrid",
  kicker: "service-module__T4otXW__kicker",
  title: "service-module__T4otXW__title",
  standfirst: "service-module__T4otXW__standfirst",
  actions: "service-module__T4otXW__actions",
  heroMedia: "service-module__T4otXW__heroMedia",
  proofLine: "service-module__T4otXW__proofLine",
  argument: "service-module__T4otXW__argument",
  argumentGrid: "service-module__T4otXW__argumentGrid",
  sectionLabel: "service-module__T4otXW__sectionLabel",
  displayHeading: "service-module__T4otXW__displayHeading",
  copyColumn: "service-module__T4otXW__copyColumn",
  capabilities: "service-module__T4otXW__capabilities",
  sectionHead: "service-module__T4otXW__sectionHead",
  capabilityGrid: "service-module__T4otXW__capabilityGrid",
  capability: "service-module__T4otXW__capability",
  process: "service-module__T4otXW__process",
  processList: "service-module__T4otXW__processList",
  processItem: "service-module__T4otXW__processItem",
  processNumber: "service-module__T4otXW__processNumber",
  caseStudy: "service-module__T4otXW__caseStudy",
  caseMedia: "service-module__T4otXW__caseMedia",
  caseCopy: "service-module__T4otXW__caseCopy",
  textLink: "service-module__T4otXW__textLink",
  relatedProof: "service-module__T4otXW__relatedProof",
  fitSection: "service-module__T4otXW__fitSection",
  fitGrid: "service-module__T4otXW__fitGrid",
  fitList: "service-module__T4otXW__fitList",
  faqSection: "service-module__T4otXW__faqSection",
  faqs: "service-module__T4otXW__faqs",
  faq: "service-module__T4otXW__faq",
  serviceNav: "service-module__T4otXW__serviceNav",
  serviceLinks: "service-module__T4otXW__serviceLinks",
  enquiryGrid: "service-module__T4otXW__enquiryGrid",
  enquiryTitle: "service-module__T4otXW__enquiryTitle",
  enquiryBody: "service-module__T4otXW__enquiryBody",
  enquiry: "service-module__T4otXW__enquiry",
  enquiryIntro: "service-module__T4otXW__enquiryIntro",
};

export function ServiceDetailPage({ data }: { data: ServicePageData }) {
  const specialistLink = relatedService[data.slug];
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: data.kicker,
        description: data.description,
        url: `https://smithanddevil.com/services/${data.slug}/`,
        provider: { "@type": "Organization", name: "Smith & Devil" },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Services",
            item: "https://smithanddevil.com/services",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: data.kicker,
            item: `https://smithanddevil.com/services/${data.slug}/`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faq.items.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
    ],
  };

  return (
    <main className={`${c.main}${data.slug === "crm-email-marketing" ? " sd-crm-service" : ""}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className={c.hero}>
        <div className={c.inner}>
          <nav className={c.breadcrumb} aria-label="Breadcrumb">
            <Link href="/services">Services</Link><span aria-hidden="true">/</span><span>{data.kicker}</span>
          </nav>
          <div className={c.heroGrid}>
            <div>
              <p className={c.kicker}>{data.kicker}</p>
              <h1 className={c.title}>{data.heroTitle}</h1>
            </div>
            <div>
              <p className={c.standfirst}>{data.standfirst}</p>
              <div className={c.actions}>
                {data.actions.map((action) => (
                  <Fragment key={action.href}>
                  {action.href.startsWith("/") ? (
                    <Link className={action.className} href={action.href} key={action.href}>{action.label}{action.className.includes("primaryAction") ? <> <span aria-hidden="true">→</span></> : null}</Link>
                  ) : (
                    <a className={action.className} href={action.href} key={action.href}>{action.label}{action.className.includes("primaryAction") ? <> <span aria-hidden="true">→</span></> : null}</a>
                  )}
                  {action.className.includes("primaryAction") ? <BookCallLink service={data.kicker} placement="hero" /> : null}
                  </Fragment>
                ))}
              </div>
            </div>
          </div>
          {data.slug === "value-proposition-brand-strategy" ? (
            <div className={`${c.heroMedia} sd-strategy-video`} style={{ background: "#000" }}>
              <iframe
                src="https://skiv.com/embed/Ze3fPaS?search=0&links=0&logo=0&title=0&autoplay=1&loop=1&volume=0&style=no-controls"
                title="Pop Playrooms brand and positioning film"
                loading="lazy"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                style={{ width: "100%", height: "100%", position: "absolute", inset: 0, border: 0 }}
              />
            </div>
          ) : data.heroMedia?.kind === "slideshow" && data.heroMedia.images?.length === 1 ? (
            <div className={c.heroMedia}>
              <img alt={data.heroMedia.images[0].alt || data.heroImage.alt} width="2000" height="1200" src={data.heroMedia.images[0].src} />
            </div>
          ) : data.heroMedia?.kind === "slideshow" && data.heroMedia.images?.length ? (
            <VenueHeroSlideshow className={c.heroMedia} images={data.heroMedia.images} label={data.heroImage.alt} />
          ) : data.heroMedia?.kind === "skiv" && data.heroMedia.videoId ? (
            <div className={`${c.heroMedia} sd-strategy-video`} style={{ background: "#000" }}>
              <iframe
                src={`https://skiv.com/embed/${data.heroMedia.videoId}?search=0&links=0&logo=0&title=0&autoplay=1&loop=1&volume=0&style=no-controls`}
                title={data.heroImage.alt}
                loading="eager"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                style={{ width: "100%", height: "100%", position: "absolute", inset: 0, border: 0, pointerEvents: "none" }}
              />
            </div>
          ) : data.slug === "mini-golf" ? (
            <div className={`${c.heroMedia} sd-strategy-video`} style={{ background: "#000" }}>
              <iframe
                src="https://player.vimeo.com/video/1242008565?background=1&autoplay=1&loop=1&muted=1&controls=0&title=0&byline=0&portrait=0"
                title="Wonderball mini golf course walkthrough"
                loading="eager"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
                style={{ width: "110%", height: "110%", position: "absolute", top: "50%", left: "50%", border: 0, transform: "translate(-50%, -50%)", pointerEvents: "none" }}
              />
            </div>
          ) : data.heroImage.src ? (
            <div className={c.heroMedia}>
              <img alt={data.heroImage.alt} width="2000" height="1200" src={data.heroImage.src} />
            </div>
          ) : null}
          {data.proofLine && <p className={c.proofLine}>{data.proofLine}</p>}
        </div>
      </section>


      {data.featuredProjects && (
        <section className={proofStyles.section} id={`${data.slug}-projects`} aria-labelledby={`${data.slug}-projects-title`}>
          <div className={c.inner}>
            <h2 className={proofStyles.heading} id={`${data.slug}-projects-title`}>{projectHeadings[data.slug] ?? "Explore our venue and experience projects"}</h2>
            <div className={`${proofStyles.grid} sd-service-project-grid`}>
              {data.featuredProjects.map((project) => (
                <Link className={proofStyles.card} href={project.href} key={project.href}>
                  <div className={`${proofStyles.media} sd-service-project-media`}>
                    <img src={project.image.src} alt={project.image.alt} width="900" height="600" loading="lazy" />
                  </div>
                  <h3 className={proofStyles.title}>{project.title}</h3>
                  <p className={proofStyles.description}>{project.description}</p>
                  <span className={proofStyles.link}>View project <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className={c.argument}>
        <div className={`${c.inner} ${c.argumentGrid}`}>
          <div className="Reveal-module__U2Tp6W__base">
            <p className={c.sectionLabel}>{data.argument.label}</p>
            <h2 className={c.displayHeading}>{data.argument.title}</h2>
          </div>
          <div className={`Reveal-module__U2Tp6W__base ${c.copyColumn}`}>
            {data.argument.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </div>
      </section>

      {data.comparison && (
        {data.fit.items.length > 0 && (
        <section className={c.fitSection}>
            <div className={`${c.inner} ${c.fitGrid}`}>
              <div className="Reveal-module__U2Tp6W__base">
                <p className={c.sectionLabel}>{data.comparison.label}</p>
                <h2 className={c.displayHeading}>{data.comparison.title}</h2>
              </div>
              <div className={`Reveal-module__U2Tp6W__base ${c.copyColumn}`}>
                <p>{data.comparison.intro}</p>
                {data.comparison.items.map((item) => (
                  <div key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                ))}
                {data.comparison.closing ? <p><strong>{data.comparison.closing}</strong></p> : null}
              </div>
            </div>
          </section>
        )}
  
        {data.slug === "mini-golf" && (
          <section className={c.fitSection} aria-labelledby="mini-golf-investment">
            <div className={`${c.inner} ${c.fitGrid}`}>
              <div>
                <p className={c.sectionLabel}>Project investment</p>
                <h2 className={c.displayHeading} id="mini-golf-investment">Planning your investment</h2>
              </div>
              <div className={c.copyColumn}>
                <p><strong>9-hole course design — from £40,000.</strong></p>
                <p><strong>18-hole course design — typically £68,000.</strong></p>
                <p>These are indicative design investments for commercial projects, developed through to construction-ready drawings. The final fee depends on the site, brief, complexity and scope.</p>
                <p>Construction is quoted separately. Site preparation, materials, lighting, theming, interactive elements and moving parts all affect the total build cost. We will discuss the likely overall investment before developing a detailed proposal.</p>
                <p>We also help with naming, branding, websites and launch marketing where your project needs them. You can commission course design on its own.</p>
                <a href="#project-enquiry" className={c.textLink}>Discuss your project →</a>
              </div>
            </div>
          </section>
        )}
  
        <section className={`${c.capabilities} ${capabilityStyles.section}`}>
          <div className={c.inner}>
            <div className={`Reveal-module__U2Tp6W__base ${c.sectionHead}`}>
              <p className={c.sectionLabel}>{data.capabilities.label}</p>
              <h2 className={c.displayHeading}>{data.capabilities.title}</h2>
            </div>
            <div className={`${c.capabilityGrid} ${capabilityStyles.grid}${data.slug === "campaigns-content" ? ` ${capabilityStyles.rows}` : ""}`}>
              {data.capabilities.items.map((item) => (
                <div className={`Reveal-module__U2Tp6W__base ${c.capability} ${capabilityStyles.item}`} key={item.number}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
            {specialistLink && (
              <Link className={c.textLink} href={specialistLink.href}>
                {specialistLink.label} <span aria-hidden="true">→</span>
              </Link>
            )}
          </div>
        </section>
  
        {data.slug !== "campaigns-content" && (
        <section className={c.process}>
          <div className={c.inner}>
            <div className={`Reveal-module__U2Tp6W__base ${c.sectionHead}`}>
              <p className={c.sectionLabel}>{data.process.label}</p>
              <h2 className={c.displayHeading}>{data.process.title}</h2>
            </div>
            <ol className={c.processList}>
              {data.process.items.map((item) => (
                <li key={item.number}>
                  <div className={`Reveal-module__U2Tp6W__base ${c.processItem}`}>
                    <span className={c.processNumber}>{item.number}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
        )}
  
        <section className={c.caseStudy}>
          <div className={c.inner}>
            <div className={`${c.caseMedia}${(data.caseStudy.image.src.includes("/t2-design-solutions/") || (data.slug === "venue-concept-development" && data.caseStudy.image.src.includes("/fortune-favours/"))) ? " sd-service-case-media--landscape" : ""}${data.slug === "value-proposition-brand-strategy" ? " sd-strategy-humbug-billboard" : ""}`}>
              <img alt={data.caseStudy.image.alt} loading="lazy" width="1400" height="900" src={data.caseStudy.image.src} />
            </div>
            <div className={`Reveal-module__U2Tp6W__base ${c.caseCopy}`}>
              <p className={c.sectionLabel}>{data.caseStudy.label}</p>
              <h2 className={c.displayHeading}>{data.caseStudy.title}</h2>
              {data.caseStudy.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              {data.caseStudy.link && <Link className={c.textLink} href={data.caseStudy.link.href}>{data.caseStudy.link.label} <span aria-hidden="true">→</span></Link>}
              {data.caseStudy.related.length > 0 && (
                <ul className={c.relatedProof}>
                  {data.caseStudy.related.map((item, i) => <li key={i}>{item}</li>)}
                </ul>
              )}
            </div>
          </div>
        </section>
  
        <section className={c.fitSection}>
          <div className={`${c.inner} ${c.fitGrid}`}>
            <div className="Reveal-module__U2Tp6W__base">
              <p className={c.sectionLabel}>{data.fit.label}</p>
              <h2 className={c.displayHeading}>{data.fit.title}</h2>
            </div>
            <div className="Reveal-module__U2Tp6W__base">
              <ul className={c.fitList}>{data.fit.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
            </div>
          </div>
        </section>
      )}

      <section className={c.faqSection}>
        <div className={c.inner}>
          <div className={`Reveal-module__U2Tp6W__base ${c.sectionHead}`}>
            <p className={c.sectionLabel}>{data.faq.label}</p>
            <h2 className={c.displayHeading}>{data.faq.title}</h2>
          </div>
          <div className={c.faqs}>
            {data.faq.items.map((item) => (
              <details className={c.faq} key={item.question}>
                <summary>{item.question}<span aria-hidden="true">+</span></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav className={c.serviceNav} aria-label="Other services">
        <div className={c.inner}>
          <p className={c.sectionLabel}>Explore the connected offer</p>
          <div className={c.serviceLinks}>
            {serviceLinks
              .filter(([, href]) => href !== `/services/${data.slug}`)
              .map(([label, href]) => <Link href={href} key={href}>{label}</Link>)}
          </div>
        </div>
      </nav>

      <section className={c.enquiry} id="project-enquiry">
        <div className={`${c.inner} ${c.enquiryGrid}`}>
          <div className="Reveal-module__U2Tp6W__base">
            <p className={c.sectionLabel}>{data.enquiry.label || "Start a conversation"}</p>
            <h2 className={c.enquiryTitle}>{data.enquiry.title || "Tell us what you are building."}</h2>
            {data.enquiry.intro && <p className={c.enquiryBody}>{data.enquiry.intro}</p>}
          </div>
          <div className="Reveal-module__U2Tp6W__base">
            <EnquiryForm service={data.kicker} />
          </div>
        </div>
      </section>
    </main>
  );
}
