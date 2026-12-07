
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          href="/"
          className="site-header__brand"
          aria-label="KeriCreatives home"
        >
          <Image
            src="/brand/kericreatives-logo.png"
            alt="KeriCreatives"
            width={180}
            height={72}
            priority
            className="site-header__logo"
          />
        </Link>

        <nav aria-label="Main navigation" className="site-nav">
          {navigation.map((item, index) => (
            <Link key={item.href} href={item.href}>
              <span className="site-nav__number">
                0{index + 1}
              </span>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="site-header__cta">
          <span>Start a project</span>
          <span className="site-header__arrow" aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
