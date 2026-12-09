import type { Metadata } from "next";
import Link from "next/link";
import { HomeHero } from "@/components/HomeHero";
import { CTASection } from "@/components/CTASection";

export const metadata: Metadata = {
  title: { absolute: "Creative Agency for the Experience Economy | Smith & Devil" },
  description:
    "Creative agency for the experience economy. Smith & Devil specialises in brand strategy, venue design and themed experiences for leisure, hospitality and attractions.",
  alternates: { canonical: "/" },
};

const panels = [
  {
    slug: "humbug",
    title: "Humbug",
    image: "/images/humbug.jpg",
    intro: "Our brand helped sell 30,000 tickets and sell out key dates across three years of Christmas shows.",
    position: "50% 4%",
  },
  {
    slug: "pop-playrooms",
    title: "Pop Playrooms",
    image: "/images/pop-playrooms.jpg",
    intro: "One of the most unique design concepts in the competitive socialising category.",
    position: "50% 28%",
  },
  {
    slug: "mighty-adventures",
    title: "Mighty Adventures",
    image: "/images/mighty-adventures.jpg",
    intro: "We turned this outdoor mini golf concept into a mission-led family experience with real teeth.",
    position: "50% 50%",
  },
  {
    slug: "t2-design-solutions",
    title: "T2 Design Solutions",
    image: "/images/t2-design-solutions.jpg",
    intro: "Our rebrand helped this Nottinghamshire based 3D visualisation studio grow into a global creative technology brand.",
    position: "62% 50%",
  },
];

const clients = [
  ["Strike", "/brand/clients/strike.png", 249],
  ["Draughts", "/brand/clients/draughts.png", 132],
  ["Humbug", "/brand/clients/humbug.png", 151],
  ["Fortune Favours", "/brand/clients/fortune-favours.png", 199],
  ["Pop Golf", "/brand/clients/pop-golf.png", 179],
  ["Putt Crazy", "/brand/clients/putt-crazy.png", 306],
  ["Mama Bamboo", "/brand/clients/mama-bamboo.png", 318],
  ["T2 Design Solutions", "/brand/clients/t2.png", 138],
  ["Amadeus", "/brand/clients/amadeus.png", 520],
] as const;

export default function HomePage() {
  return (
    <main className="sd-home">
      <HomeHero />

      <section className="sd-home-projects" aria-label="Featured work">
        <div className="sd-home-projects-inner">
          <div className="sd-home-project-stack">
            {panels.map((project) => (
              <Link key={project.slug} className="sd-home-project" href={`/work/${project.slug}`}>
                <span className="sd-home-project-media" >
                  <img
                    alt={project.title}
                    src={project.image}
                    style={{
                      objectFit: "cover",
                      objectPosition: project.position,
                    }}
                  />
                </span>
                <span className="sd-home-project-copy">
                  <span className="sd-home-project-title">{project.title}</span>
                  <span className="sd-home-project-intro">{project.intro}</span>
                  <span className="sd-home-project-link">View project <span aria-hidden="true">→</span></span>
                </span>
              </Link>
            ))}
          </div>
          <div className="sd-home-more">
            <Link className="sd-home-more-link" href="/work">
              <span>See more work</span>
              <span className="sd-circle-arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="sd-home-statement" style={{ flexDirection: "column" }}>
        <p className="sd-home-statement-desktop">
          We partner with brands and businesses<br />
          that are as ambitious as we are.<br />
          Winning <em>hearts &amp; markets</em> with<br />
          solid strategy and powerful creative.
        </p>
        <p className="sd-home-statement-mobile">
          We partner with brands and businesses<br />
          that are as ambitious as we are.<br /><br />
          Winning <em>hearts &amp; markets</em><br />
          with solid strategy and powerful creative.
        </p>
        <Link className="sd-home-more-link" href="/studio" style={{ marginTop: "clamp(32px, 4vw, 54px)" }}>
          <span>About us</span>
          <span className="sd-circle-arrow" aria-hidden="true">→</span>
        </Link>
      </section>

      <section style={{ padding: "clamp(72px, 9vw, 140px) var(--gutter)", background: "#14120f", color: "#fafaf8" }} aria-labelledby="ctm-home-title">
        <div style={{ maxWidth: "var(--container)", margin: "0 auto" }}>
          <p style={{ textTransform: "uppercase", letterSpacing: ".16em", fontSize: 12, marginBottom: 24 }}>Value Proposition &amp; Brand Strategy</p>
          <h2 id="ctm-home-title" style={{ fontFamily: "var(--font-serif)", fontWeight: 400, fontSize: "clamp(42px, 6vw, 88px)", maxWidth: "13ch", lineHeight: 1.05 }}>We create and grow brands and destinations for the experience economy.</h2>
          <p style={{ fontSize: "clamp(16px, 2vw, 23px)", maxWidth: 690, marginTop: 30, lineHeight: 1.5 }}>As a creative agency for the experience economy, we develop propositions, brands and launch strategies for immersive experiences, entertainment technologies, licensed IP and new leisure venues.</p>
          <Link href="/services/value-proposition-brand-strategy" style={{ marginTop: 30, display: "inline-block", color: "#fff", fontSize: 13, textDecoration: "underline", textUnderlineOffset: 7 }}>Explore Value Proposition &amp; Brand Strategy →</Link>
          <nav aria-label="Related creative services" style={{ display: "flex", flexWrap: "wrap", gap: "16px 28px", marginTop: 24, fontSize: 13 }}>
            <Link href="/services/brand-strategy-design" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 5 }}>Leisure &amp; entertainment branding</Link>
            <Link href="/services/venue-experience-design" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 5 }}>Venue &amp; experience design</Link>
            <Link href="/services/themed-experiences" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 5 }}>Themed experience design</Link>
            <Link href="/services/mini-golf" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 5 }}>Mini golf design &amp; build</Link>
            <Link href="/services" style={{ color: "#fff", textDecoration: "underline", textUnderlineOffset: 5 }}>All creative services</Link>
          </nav>
        </div>
      </section>

      <section className="sd-home-clients" aria-label="Our clients">
        <ul>
          {clients.map(([name, src, width]) => (
            <li key={name}>
              <img alt={name} loading="lazy" width={width} height="132" src={src} />
            </li>
          ))}
        </ul>
        <p>Our clients</p>
      </section>

      <CTASection />
    </main>
  );
}
