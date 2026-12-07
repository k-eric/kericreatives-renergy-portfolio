
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact — KeriCreatives",
  description:
    "Get in touch with KeriCreatives about your next creative, design or digital project.",
};

export default function ContactPage() {
  return (
    <main className="contact-page">
      <section className="contact-hero">
        <div className="contact-hero__top">
          <p className="eyebrow">KeriCreatives / Contact</p>
          <p className="eyebrow">Let's start something</p>
        </div>

        <h1>
          Have an idea?
          <br />
          <span>Let's talk.</span>
        </h1>

        <div className="contact-hero__bottom">
          <p>
            Have a project in mind, a question or an opportunity
            to collaborate? We'd love to hear from you.
          </p>
          <span className="contact-hero__index">01 / GET IN TOUCH</span>
        </div>
      </section>

      <section className="contact-details">
        <div className="contact-details__intro">
          <p className="eyebrow">01 / Start a conversation</p>
          <h2>
            Good work begins
            <br />
            with a conversation.
          </h2>
          <p>
            Tell us what you're thinking. Whether it's a new
            website, a visual identity or a video production
            project, let's explore how we can bring it to life.
          </p>
        </div>

        <div className="contact-methods">
          <a
            href="mailto:eric@kericreatives.com"
            className="contact-method"
          >
            <span className="eyebrow">Email</span>
            <span className="contact-method__value">
              eric@kericreatives.com
            </span>
            <span className="contact-method__arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <a
            href="https://wa.me/254715122917"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-method"
          >
            <span className="eyebrow">Call / WhatsApp</span>
            <span className="contact-method__value">
              +254 715 122 917
            </span>
            <span className="contact-method__arrow" aria-hidden="true">
              ↗
            </span>
          </a>

          <div className="contact-method contact-method--location">
            <span className="eyebrow">Location</span>
            <span className="contact-method__value">
              Kenya · Working everywhere
            </span>
          </div>
        </div>
      </section>

      <section className="contact-cta">
        <p className="eyebrow">Ready when you are</p>
        <h2>
          Let's make
          <br />
          something <span>matter.</span>
        </h2>

        <div className="contact-cta__links">
          <a href="mailto:eric@kericreatives.com">
            Send an email <span aria-hidden="true">↗</span>
          </a>

          <a
            href="https://wa.me/254715122917"
            target="_blank"
            rel="noopener noreferrer"
          >
            Message on WhatsApp <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>
    </main>
  );
}
