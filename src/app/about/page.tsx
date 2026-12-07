
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About — KeriCreatives",
  description:
    "Get to know KeriCreatives, an independent creative studio led by Eric Kwendo and based in Kenya.",
};

const disciplines = [
  {
    number: "01",
    title: "Digital experiences",
    description:
      "Website design and development, bringing ideas to life through functional, considered digital experiences.",
  },
  {
    number: "02",
    title: "Brand identity",
    description:
      "Visual identities that give businesses a recognisable and consistent way to express themselves.",
  },
  {
    number: "03",
    title: "Film & visual storytelling",
    description:
      "Video production and visual content shaped to communicate stories with clarity and purpose.",
  },
];

export default function AboutPage() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero__top">
          <p className="eyebrow">KeriCreatives / About the studio</p>
          <p className="eyebrow">Independent creative studio · Kenya</p>
        </div>

        <h1>
          Creativity with
          <br />
          <span>purpose.</span>
        </h1>

        <div className="about-hero__bottom">
          <p className="about-hero__statement">
            We bring ideas together with design, technology and
            visual storytelling to create work that means something.
          </p>
          <span className="about-hero__index">01 / THE STUDIO</span>
        </div>
      </section>

      <section className="about-intro">
        <p className="eyebrow">01 / Who we are</p>

        <div className="about-intro__content">
          <h2>
            An independent creative studio built around
            <span> ideas and execution.</span>
          </h2>

          <p>
            KeriCreatives is a Kenya-based creative studio led by
            Eric Kwendo. We work across digital experiences,
            brand identity and film, bringing different creative
            disciplines together to solve communication and
            design challenges.
          </p>

          <p>
            Our approach is grounded in understanding the idea
            behind each project, making considered creative
            decisions and paying attention to the details that
            shape the final result.
          </p>
        </div>
      </section>

      <section className="about-disciplines">
        <div className="about-disciplines__intro">
          <p className="eyebrow">02 / What we do</p>
          <h2>
            Different disciplines.
            <br />
            <span>One considered approach.</span>
          </h2>
        </div>

        <div className="about-disciplines__list">
          {disciplines.map((item) => (
            <article key={item.number} className="about-discipline">
              <span className="about-discipline__number">
                {item.number}
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span className="about-discipline__arrow" aria-hidden="true">
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-lead">
        <div className="about-lead__label">
          <p className="eyebrow">03 / Creative leadership</p>
          <span>Founder · Creative lead</span>
        </div>

        <div className="about-lead__content">
          <p className="about-lead__name">Eric Kwendo</p>
          <h2>
            Bringing creative thinking and practical execution
            <span> into the same process.</span>
          </h2>
          <p>
            Eric leads KeriCreatives, working across creative
            direction, digital design and visual production.
            His work brings together the thinking behind an idea
            and the practical steps required to deliver it.
          </p>
        </div>
      </section>

      <section className="about-closing">
        <p className="eyebrow">Have an idea?</p>
        <h2>
          Let's give it
          <br />
          <span>a meaningful form.</span>
        </h2>

        <div className="about-closing__links">
          <Link href="/work" className="text-link">
            Explore selected work <span aria-hidden="true">↗</span>
          </Link>

          <Link href="/contact" className="text-link">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
