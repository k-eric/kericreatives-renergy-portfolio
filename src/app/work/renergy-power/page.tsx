
import type { Metadata } from "next";
import { companyFilm, renergyFilms as films } from "@/data/renergy-films";
import VideoPlayer from "@/components/VideoPlayer";

export const metadata: Metadata = {
  title: "Renergy Power — Video Production | KeriCreatives",
  description:
    "A November 2025 corporate and product video production project by KeriCreatives for Renergy Power.",
};

export default function RenergyProject() {
  return (
    <main className="rp-page">
      <section className="rp-hero">
        <div className="rp-hero__top">
          <p className="eyebrow">KeriCreatives / Selected work</p>
          <p className="eyebrow">November 2025 / Video production</p>
        </div>

        <div className="rp-hero__heading">
          <p className="rp-kicker">A featured production</p>
          <h1>
            Renergy
            <br />
            <span>Power.</span>
          </h1>
          <p className="rp-hero__description">
            Eight films. One brand story. A company introduction film
            and seven individual productions filmed at Renergy Power&apos;s
            offices.
          </p>
        </div>

        <div className="rp-feature">
          <div className="rp-feature__meta">
            <span>Featured film / Company introduction</span>
            <span>November 2025</span>
          </div>

          <div className="rp-video-frame rp-video-frame--feature">
            <VideoPlayer src={companyFilm.video} poster={companyFilm.poster} />
          </div>

          <div className="rp-feature__caption">
            <h2>Introducing Renergy Power</h2>
            <span>Company film / 01 of 08</span>
          </div>
        </div>

        <div className="rp-hero__footer">
          <span>Corporate video production</span>
          <span>Kenya</span>
          <span>01 company film + 07 individual films</span>
        </div>
      </section>

      <section className="rp-overview">
        <div className="rp-section-label">
          <span>01</span>
          <span>Project overview</span>
        </div>

        <div className="rp-overview__content">
          <div className="rp-overview__heading">
            <p className="rp-kicker">The project</p>
            <h2>
              Bringing the
              <br />
              brand into focus.
            </h2>
          </div>

          <div className="rp-overview__details">
            <p>
              A video production project for Renergy Power, comprising
              a company introduction film and seven individual videos.
              The productions were filmed at the company&apos;s offices
              with an on-camera presenter.
            </p>

            <div className="rp-facts">
              <div>
                <span>Client</span>
                <strong>Renergy Power</strong>
              </div>
              <div>
                <span>Project period</span>
                <strong>November 2025</strong>
              </div>
              <div>
                <span>Deliverables</span>
                <strong>Eight films</strong>
              </div>
              <div>
                <span>Production</span>
                <strong>On-location filming</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rp-films">
        <div className="rp-films__intro">
          <div className="rp-section-label">
            <span>02</span>
            <span>The film collection</span>
          </div>

          <div className="rp-films__heading">
            <p className="rp-kicker">Seven individual productions</p>
            <h2>
              Every film
              <br />
              has a story.
            </h2>
            <p>
              A closer look at the seven individual videos produced
              as part of the Renergy Power project.
            </p>
          </div>
        </div>

        <div className="rp-film-list">
          {films.map((film, index) => (
            <article className="rp-film" key={film.number}>
              <div className="rp-film__top">
                <span className="rp-film__number">
                  {film.number} <span>/ 07</span>
                </span>
                <span className="rp-film__category">{film.category}</span>
              </div>

              <div className="rp-film__body">
                <div className="rp-film__copy">
                  <div className="rp-film__heading">
                    <h3>{film.title}</h3>
                    <p>Renergy Power / November 2025</p>
                  </div>

                  <p className="rp-film__description">{film.story}</p>

                  <div className="rp-film__responsibility">
                    <span>My role</span>
                    <p>
                      Scriptwriting, production preparation, on-location
                      filming and post-production editing.
                    </p>
                  </div>
                </div>

                <div className="rp-film__media">
                  <div className="rp-video-frame">
                    <video
                      controls
                      playsInline
                      preload="none"
                      poster={film.poster}
                      className="rp-video"
                    >
                      <source src={film.video} type="video/mp4" />
                      Your browser does not support video playback.
                    </video>
                  </div>

                  <div className="rp-film__footer">
                    <span>Renergy Power</span>
                    <span>Film {String(index + 1).padStart(2, "0")} of 07</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      
<section className="rp-production">
  <div className="rp-section-label">
    <span>03</span>
    <span>My role &amp; responsibilities</span>
  </div>

  <div className="rp-production__content">
    <p className="rp-kicker">End-to-end video production</p>

    <h2>
      From the first
      <br />
      script to the final cut.
    </h2>

    <p className="rp-production__intro">
      I handled the video production process for this project,
      taking each production from initial scripting and preparation
      through on-location filming, editing and final delivery.
      My involvement covered the complete journey from developing
      the content to producing the finished films.
    </p>

    <div className="rp-role-grid">
      <div>
        <span>01</span>
        <h3>Scriptwriting</h3>
        <p>
          Developing scripts and structuring the content for the
          company introduction and individual product videos.
        </p>
      </div>

      <div>
        <span>02</span>
        <h3>Production</h3>
        <p>
          Preparing and coordinating the video shoots at Renergy
          Power&apos;s offices, including the on-camera presentations.
        </p>
      </div>

      <div>
        <span>03</span>
        <h3>Filming</h3>
        <p>
          Shooting the footage for the company film and seven
          individual productions.
        </p>
      </div>

      <div>
        <span>04</span>
        <h3>Post-production</h3>
        <p>
          Editing the footage and shaping the final videos into
          completed productions ready for delivery.
        </p>
      </div>
    </div>

    <div className="rp-production__credit">
      <span>Creative lead &amp; video production</span>
      <strong>Eric Kwendo / KeriCreatives</strong>
    </div>
  </div>
</section>


      <section className="rp-outro">
        <p className="rp-kicker">KeriCreatives / Selected work</p>
        <h2>
          Thoughtfully produced.
          <br />
          Purposefully presented.
        </h2>
        <a href="/work" className="rp-outro__link">
          Explore more work <span>↗</span>
        </a>
      </section>
    </main>
  );
}
