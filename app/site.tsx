import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { artworkSizes } from "./artwork-sizes";
import { media } from "./media";
import { PrototypeVideo } from "./prototype-video";

export { media };
export const email = "info@assamapplevalley.com";
const navigation = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Products", "/products"],
  ["Our Promise", "/our-promise"],
] as const;
type SitePath = (typeof navigation)[number][1];

export function Artwork({
  file,
  alt = "",
  className,
  eager = false,
  sizes = "(max-width: 760px) 88vw, (max-width: 1920px) 32vw, 615px",
}: {
  file: string;
  alt?: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  const dimensions = artworkSizes[file];
  if (dimensions) {
    return (
      <Image
        className={className}
        src={media(file)}
        alt={alt}
        width={dimensions[0]}
        height={dimensions[1]}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
      />
    );
  }
  return (
    <img
      className={className}
      src={media(file)}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

export function Button({
  href,
  children,
  variant = "",
  arrow = true,
}: {
  href: string;
  children: ReactNode;
  variant?: string;
  arrow?: boolean;
}) {
  const contents = (
    <>
      {children}
      {arrow && (
        <Artwork
          file={variant === "light" ? "IconsArrow.svg" : "IconsArrow1.svg"}
        />
      )}
    </>
  );
  const className = `button ${variant}`;
  return href.startsWith("/") ? (
    <Link className={className} href={href}>
      {contents}
    </Link>
  ) : (
    <a className={className} href={href}>
      {contents}
    </a>
  );
}

export function Badge({ children }: { children: ReactNode }) {
  return <span className="badge">{children}</span>;
}

export function Header({ current }: { current: SitePath }) {
  const links = navigation.map(([label, href]) => (
    <Link
      key={href}
      href={href}
      aria-current={current === href ? "page" : undefined}
    >
      {label}
    </Link>
  ));
  return (
    <header className="site-header container">
      <Link href="/" aria-label="Assam Apple Valley home">
        <Artwork file="Logo2.png" className="header-logo" eager />
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links}
        <Button href="/products" variant="shop">
          Shop Now
        </Button>
      </nav>
      <details className="mobile-nav">
        <summary>
          Menu <span aria-hidden="true">☰</span>
        </summary>
        <nav aria-label="Main navigation">
          {links}
          <Button href="/products">Shop Now</Button>
        </nav>
      </details>
    </header>
  );
}

const socialLinks = [
  ["Facebook", "SocialLink.svg"],
  ["Instagram", "Instagram.svg", "https://www.instagram.com/assam_applevalleytea/"],
  ["WhatsApp", "Whatsapp.svg", "https://wa.me/917994435258"],
  ["YouTube", "YouTube.svg"],
] as const;

export function Footer() {
  return (
    <footer id="contact">
      <div className="footer-main">
        <div className="container footer-grid">
          <Link href="/" aria-label="Assam Apple Valley home">
            <Artwork file="Logo2.png" className="footer-logo" />
          </Link>
          <p className="footer-maker">
            Manufactured by Zemex, ensuring quality in every cup
          </p>
          <div className="footer-links">
            <h2>Quick Links</h2>
            {navigation.slice(1).map(([label, href]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
            <Link href="/#journal">Blogs</Link>
          </div>
          <div className="footer-links">
            <h2>Useful Links</h2>
            <a href={`mailto:${email}?subject=Privacy%20Policy%20request`}>
              Privacy Policy
            </a>
            <a
              href={`mailto:${email}?subject=Terms%20and%20Conditions%20request`}
            >
              Terms &amp; Conditions
            </a>
          </div>
          <div className="footer-address">
            <h2>Address</h2>
            <address>
              Apple Valley Tea House
              <br />
              No. 39/1474E A1
              <br />
              Joyes Garden
              <br />
              North Janatha Road
              <br />
              Palarivattom,
              <br />
              Ernakulam – 682025
            </address>
            <h2>Contact</h2>
            <div className="phone-links">
              <a href="tel:+917994435258">+91 79944 35258</a>
              <a href="tel:18004255664">+91 1800 425 5664</a>
              <Artwork file="IconsArrow1.svg" />
            </div>
            <a className="email-link" href={`mailto:${email}`}>
              {email}
              <Artwork file="IconsArrow1.svg" />
            </a>
          </div>
          <div className="footer-social">
            <h2>Get in Touch</h2>
            <div>
              {socialLinks.map(([name, file, href]) =>
                href ? (
                  <a key={name} href={href} aria-label={name}>
                    <Artwork file={file} />
                  </a>
                ) : (
                  <Artwork key={name} file={file} alt={name} />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>
            <Artwork file="CopyrightIcon.svg" />
            <span>2026</span> Assam Apple Valley. All Rights Reserved
          </p>
          <p>
            <span>Designed &amp; Developed By</span> mits
          </p>
        </div>
      </div>
    </footer>
  );
}

const qualitySteps = [
  [
    "Sourcing",
    "We procure premium tea leaves directly from certified tea gardens",
    "sourcing",
  ],
  [
    "Processing",
    "Leaves are carefully processed using modern machinery to maintain flavor, strength, and freshness.",
    "processing",
  ],
  [
    "Quality Test",
    "Every batch undergoes strict quality checks for taste, color, and aroma.",
    "testing",
  ],
  [
    "Packaging",
    "Packed hygienically in Kerala to preserve freshness and shelf life.",
    "packaging",
  ],
] as const;

export function QualityProcess({
  sourcingClip = "sourcing",
}: {
  sourcingClip?: "sourcing" | "about-sourcing";
}) {
  return (
    <section className="quality" id="quality">
      <Artwork file="Group10.svg" className="quality-leaves" />
      <div className="container">
        <Badge>Quality</Badge>
        <h2>Our Quality Process</h2>
        <div className="quality-grid">
          {qualitySteps.map(([title, description, clip]) => (
            <article className="quality-card" key={title}>
              <PrototypeVideo
                clip={clip === "sourcing" ? sourcingClip : clip}
                className="quality-video"
              />
              <div>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function InnerHero({
  page,
  title,
  subtitle,
  image,
  overlay,
}: {
  page: SitePath;
  title: string;
  subtitle: string;
  image: string;
  overlay: string;
}) {
  return (
    <section className="inner-hero">
      <Artwork file={image} className="inner-hero-image" sizes="100vw" eager />
      <Artwork
        file={overlay}
        className="inner-hero-image"
        sizes="100vw"
        eager
      />
      <div className="inner-glow" />
      <Header current={page} />
      <div className="container inner-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}

export const originStory =
  "Nestled in the misty landscapes of the Brahmaputra Valley, our journey began with a simple belief — great tea should tell a story. For generations, the fertile plains of Assam have produced some of the richest and most flavorful teas in the world. Inspired by this legacy, our brand was born to bring the authentic taste of Assam Valley directly to tea lovers everywhere.";

export function Introduction({
  label,
  title,
  file,
  alt,
  theme,
}: {
  label: string;
  title: string;
  file: string;
  alt: string;
  theme: "about" | "promise";
}) {
  return (
    <section className="intro">
      <Artwork file={`${theme}-leaf-left.svg`} className="intro-leaf left" />
      <Artwork file={`${theme}-leaf-right.svg`} className="intro-leaf right" />
      <div className="container">
        <Badge>{label}</Badge>
        <h2>{title}</h2>
        <p>{originStory}</p>
        {theme === "about" ? (
          <PrototypeVideo
            clip="loose-leaf"
            label={alt}
            className="intro-image intro-video"
          />
        ) : (
          <Artwork file={file} alt={alt} className="intro-image" sizes="88vw" />
        )}
      </div>
    </section>
  );
}
