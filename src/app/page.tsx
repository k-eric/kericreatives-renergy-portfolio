
import Link from "next/link";
import VideoPreview from "@/components/VideoPreview";
import { renergyFilms } from "@/data/renergy-films";

const companyFilm = {
  poster:
    "https://res.cloudinary.com/y3ufbvry/video/upload/so_3,f_jpg/v1796568654/Renergy_Introduction_Video.jpg",
};

const projectFrames = renergyFilms;
const capabilities = [
  {
    number: "01",
    title: "Digital experiences",
    description:
      "Website design and development shaped around clarity, function and the people using them.",
  },
  {
    number: "02",
    title: "Brand identity",
    description:
      "Visual identities that give businesses a recognisable and consistent presence.",
  },
  {
    number: "03",
    title: "Film & visual storytelling",
    description:
      "Video production and visual content that communicate ideas through considered storytelling.",
  },
];

export default function Home() {
  return (
    <main className="hc-home">
      <section className="hc-hero">
        <div className="hc-hero__top">
          <p className="hc-eyebrow">Independent creative studio</p>
          <p className="hc-hero__location">
            Kenya <span>—</span> Working everywhere
          </p>
        </div>

        <div className="hc-hero__layout">
          <div className="hc-hero__copy">
            <p className="hc-hero__index">
              DESIGN / TECHNOLOGY / STORY
            </p>

            <h1>
              Ideas
              <br />
              deserve
              <br />
              <span>to be seen.</span>
            </h1>

            <div className="hc-hero__bottom">
              <p>
                KeriCreatives brings design, technology and visual
                storytelling together to turn ideas into thoughtful
                creative work.
              </p>

              <Link href="/work" className="hc-link">
                Explore selected work <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <Link href="/work/renergy-power" className="hc-hero__visual">
  <VideoPreview
    className="hc-hero__preview"
    video="https://res.cloudinary.com/y3ufbvry/video/upload/v1796568654/Renergy_Introduction_Video.mp4"
    poster={companyFilm.poster}
  >
    <div className="hc-hero__visual-top">
      <span>FEATURED PROJECT</span>
      <span>KC / 001</span>
    </div>
    <div className="hc-hero__visual-bottom">
      <span>Corporate & product films</span>
      <span>November 2025</span>
    </div>
  </VideoPreview>
</Link>
        </div>

        <div className="hc-hero__foot">
          <span>CONCEPT. CREATE. COMMUNICATE.</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      <section className="hc-work">
        <div className="hc-section-top">
          <div>
            <p className="hc-eyebrow">01 / Selected work</p>
            <h2>Work that speaks.</h2>
          </div>

          <Link href="/work" className="hc-link">
            All projects <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <Link
          href="/work/renergy-power"
          className="hc-project hc-project--editorial"
        >
          <VideoPreview
  className="hc-project__image hc-project__image--editorial"
  video="https://res.cloudinary.com/y3ufbvry/video/upload/v1796568654/Renergy_Introduction_Video.mp4"
  poster={companyFilm.poster}
>
  <span className="hc-project__image-number">001</span>
</VideoPreview>

          <div className="hc-project__details hc-project__details--editorial">
            <div className="hc-project__details-top">
              <span>SELECTED PROJECT</span>
              <span>KC / 001</span>
            </div>

            <div className="hc-project__details-main">
              <p className="hc-eyebrow">
                Renergy Power / November 2025
              </p>

              <h3>
                Eight films.
                <br />
                One brand story.
              </h3>

              <p>
                A company introduction film and seven individual
                productions, filmed at Renergy Power&apos;s offices.
              </p>
            </div>

            <div className="hc-project__details-bottom">
              <span>VIDEO PRODUCTION</span>
              <span>EXPLORE CASE STUDY ↗</span>
            </div>
          </div>
        </Link>

        <div className="hc-frames">
  {projectFrames.map((frame) => (
    <Link
      href={`/work/renergy-power/${frame.slug}`}
      className="hc-frame"
      key={frame.number}
    >
      <VideoPreview
        className="hc-frame__image"
        video={frame.video}
        poster={frame.poster}
      >
        <span>{frame.number}</span>
        <span className="hc-frame__arrow">↗</span>
      </VideoPreview>

      <div className="hc-frame__details">
        <span className="hc-frame__category">{frame.category}</span>
        <h3>{frame.title}</h3>
        <p>{frame.story}</p>
        <span className="hc-frame__view">VIEW FILM ↗</span>
      </div>
    </Link>
  ))}
</div>
      </section>

      <section className="hc-capabilities">
        <div className="hc-capabilities__intro">
          <p className="hc-eyebrow">02 / What we do</p>

          <h2>
            Different disciplines.
            <br />
            <span>One creative vision.</span>
          </h2>

          <p>
            We combine creative thinking and practical execution
            across digital, visual and brand experiences.
          </p>

          <Link
            href="/contact"
            className="hc-link hc-link--light"
          >
            Discuss a project <span aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="hc-capabilities__list">
          {capabilities.map((item) => (
            <article
              className="hc-capability"
              key={item.number}
            >
              <span className="hc-capability__number">
                {item.number}
              </span>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <span
                className="hc-capability__arrow"
                aria-hidden="true"
              >
                ↗
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="hc-studio">
        <div className="hc-studio__label">
          <p className="hc-eyebrow">03 / The studio</p>
          <span>Independent by nature.</span>
        </div>

        <div className="hc-studio__content">
          <h2>
            Good work begins with understanding{" "}
            <span>what needs to be said.</span>
          </h2>

          <div className="hc-studio__bottom">
            <p>
              KeriCreatives is an independent creative studio led by
              curiosity, clear thinking and attention to detail.
              We approach every brief as an opportunity to make
              something considered and meaningful.
            </p>

            <Link href="/about" className="hc-link">
              Discover the studio <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="hc-contact">
        <div className="hc-contact__top">
          <p className="hc-eyebrow">Have a project in mind?</p>
          <span>LET&apos;S MAKE SOMETHING MATTER.</span>
        </div>

        <h2>
          Let&apos;s make
          <br />
          <span>it happen.</span>
        </h2>

        <Link
          href="/contact"
          className="hc-contact__link"
        >
          Start a conversation <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </main>
  );
}
