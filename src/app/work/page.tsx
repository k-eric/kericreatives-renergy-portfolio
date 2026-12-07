
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Selected Work — KeriCreatives",
  description:
    "Explore selected creative projects by KeriCreatives, an independent creative studio based in Kenya.",
};

const projects = [
  {
    number: "01",
    client: "Renergy Power",
    title: "Bringing energy stories to life.",
    category: "Corporate & product video production",
    year: "November 2025",
    location: "Kenya",
    href: "/work/renergy-power",
    poster:
      "https://res.cloudinary.com/y3ufbvry/video/upload/so_3,f_jpg/v1796568654/Renergy_Introduction_Video.jpg",
    description:
      "A video production project featuring a company introduction film and seven individual product videos, filmed at Renergy Power's offices.",
  },
];

export default function WorkPage() {
  return (
    <main className="work-page">
      <section className="work-hero">
        <div className="work-hero__top">
          <p className="eyebrow">KeriCreatives / Portfolio</p>
          <p className="eyebrow">Selected projects · 2025—2026</p>
        </div>

        <h1>
          Work that
          <br />
          <span>makes an impression.</span>
        </h1>

        <div className="work-hero__bottom">
          <p>
            A selection of creative projects shaped through
            thoughtful design, technology and visual storytelling.
          </p>
          <span className="work-hero__count">01 PROJECT</span>
        </div>
      </section>

      <section className="work-projects">
        <div className="work-projects__heading">
          <p className="eyebrow">Selected work / 01</p>
          <p className="eyebrow">Client projects</p>
        </div>

        {projects.map((project) => (
          <Link
            href={project.href}
            className="work-project"
            key={project.number}
          >
            <div
              className="work-project__visual"
              style={{
                backgroundImage: `url("${project.poster}")`,
              }}
            >
              <div className="work-project__visual-top">
                <span>KERICREATIVES / CASE {project.number}</span>
                <span>{project.category}</span>
              </div>

              <div className="work-project__visual-center">
                <span className="work-project__number">
                  {project.number}
                </span>
                <span className="work-project__client">
                  RENERGY
                  <br />
                  POWER
                </span>
                <span className="work-project__explore">
                  Explore project <span aria-hidden="true">↗</span>
                </span>
              </div>

              <div className="work-project__visual-bottom">
                <span>{project.location}</span>
                <span>{project.year}</span>
              </div>
            </div>

            <div className="work-project__details">
              <div className="work-project__description">
                <p className="eyebrow">
                  {project.number} / {project.category}
                </p>
                <h2>{project.title}</h2>
                <p>{project.description}</p>
              </div>

              <span
                className="work-project__arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </div>
          </Link>
        ))}
      </section>

      <section className="work-closing">
        <p className="eyebrow">Have a project in mind?</p>
        <h2>
          Let's create
          <br />
          something <span>worth seeing.</span>
        </h2>
        <Link href="/contact" className="text-link">
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
