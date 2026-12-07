
import Link from "next/link";
import Image from "next/image";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__intro">
          <p className="eyebrow">Have something in mind?</p>
          <h2>
            Let's make
            <br />
            something <span>matter.</span>
          </h2>
        </div>

        <div className="site-footer__action">
          <p>
            Thoughtful ideas deserve thoughtful execution.
            Tell us what you're working on.
          </p>
          <Link href="/contact" className="site-footer__link">
            Start a conversation
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>

      <div className="site-footer__middle">
        <Link href="/" className="site-footer__brand">
          <Image
            src="/brand/kericreatives-logo.png"
            alt="KeriCreatives"
            width={180}
            height={72}
          />
        </Link>

        <nav aria-label="Footer navigation" className="site-footer__nav">
          {footerLinks.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="site-footer__bottom">
        <p>© 2026 KeriCreatives. All rights reserved.</p>
        <p>Independent creative studio · Kenya</p>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
