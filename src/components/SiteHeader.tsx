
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
          {navigation.map((item) => (
            <Link key={item.href} href={item.href}>
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/contact" className="site-header__cta">
          Start a project <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </header>
  );
}
