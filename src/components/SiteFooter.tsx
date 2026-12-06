
import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div>
          <p className="eyebrow">Independent creative studio</p>
          <h2>
            Good ideas deserve
            <br />
            thoughtful execution.
          </h2>
        </div>

        <Link href="/contact" className="site-footer__link">
          Have a project in mind? <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="site-footer__bottom">
        <p>© 2026 KeriCreatives. All rights reserved.</p>
        <p>Concept. Create. Communicate.</p>
      </div>
    </footer>
  );
}
