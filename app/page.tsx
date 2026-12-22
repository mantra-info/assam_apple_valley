import { ProductFeature, StoryCarousel } from "./carousels";
import { PrototypeVideo } from "./prototype-video";
import {
  Artwork,
  Badge,
  Button,
  email,
  Footer,
  Header,
  QualityProcess,
} from "./site";

const benefits = [
  ["Strong Aroma & Rich Color", "Group3.svg"],
  ["Freshly Packed for Maximum Flavor", "Group5.svg"],
  ["Hygienic Processing Standards", "Group9.svg"],
  ["Perfect for Daily Tea Lovers", "Group8.svg"],
] as const;

const tastingSteps = [
  [
    "Examine the Dry Leaf",
    "Each sample is spread on white paper and checked for an even grade, rich colour and clean, uniform granules before it is brewed.",
  ],
  [
    "Weigh & Brew",
    "A precise 2 g of tea is brewed in 100 ml of water heated to just below boiling, when small bubbles begin to rise, in a lidded tasting pot for 5 minutes, so every batch is judged the same way.",
  ],
  [
    "Inspect the Infused Leaf",
    "The wet leaf is turned out onto the lid and judged for a bright, coppery colour and a fresh, lively aroma.",
  ],
  [
    "Judge the Liquor",
    "The brewed tea is poured into a white tasting bowl to assess its colour, brightness and clarity.",
  ],
  [
    "Slurp & Taste",
    "Tasters slurp from a spoon to spray the tea across the palate, rating its strength, body, briskness and malty character.",
  ],
  [
    "The Milk Test",
    "As most cups are enjoyed as chai, a dash of milk is added to make sure the tea keeps its rich colour and creamy strength.",
  ],
] as const;

const posts = [
  {
    date: "03-06-2026",
    dateTime: "2026-06-03",
    title: "Health Benefits of Drinking Black Tea Daily",
    file: "Rectangle90.webp",
  },
  {
    date: "01-06-2026",
    dateTime: "2026-06-01",
    title: "Difference Between CTC and Orthodox Tea",
    file: "Rectangle91.webp",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <main>
        <section className="home-hero">
          <div className="hero-art">
            <svg
              className="hero-video-definition"
              width="0"
              height="0"
              aria-hidden="true"
            >
              <defs>
                <clipPath
                  id="landing-video-mask"
                  clipPathUnits="objectBoundingBox"
                >
                  <path
                    transform="scale(0.0005205622071837585 0.0011976047904191617)"
                    d="M 0 0 L 0 741.601318359375 C 122.65962358890383 695.0949668884277 390.33408114772914 627.8385486602783 501.6528332613097 648.588623046875 C 643.8378633284337 675.0922431945801 762.9929620111488 801.1094131469727 1021.3291468411034 832.1136474609375 C 1227.9980885983728 856.9170341491699 1707.2217975793328 715.7644348144531 1920.9999999999998 642.0877075195312 L 1920.9999999999998 0 L 0 0 Z"
                  />
                </clipPath>
              </defs>
            </svg>
            <PrototypeVideo
              clip="landing-hero"
              className="hero-landscape hero-video"
            />
            <Artwork
              file="25G1.webp"
              className="hero-packet"
              alt="Assam Apple Valley tea packet"
              eager
            />
            <Artwork
              file="384745325E11389126Ecc4E509E9747D4E6Bad78C2.webp"
              className="hero-cups"
              eager
            />
            <Artwork file="hero-leaf-art.webp" className="hero-leaves" />
          </div>
          <Header current="/" />
          <div className="hero-copy">
            <h1>The King Of Tea</h1>
            <p>
              Assam Apple Valley delivers a rich, aromatic cup with a bold
              flavor that awakens your senses and refreshes your spirit with
              every sip.
            </p>
          </div>
          <div className="container hero-stat">
            <p>
              <strong>50+</strong> <span>Years</span>
            </p>
            <p>Market Experience</p>
          </div>
        </section>

        <section className="story-section">
          <div className="story-grid">
            <div className="story-copy">
              <Badge>Our Story</Badge>
              <h2>A Legacy of Tea Excellence</h2>
              <div className="story-text">
                <p>
                  Assam Apple Valley was created with a vision to bring the
                  bold, malty richness of Assam tea to households across Kerala
                  and beyond. Backed by over 50 years of experience in the tea
                  industry, we combine Assam’s world-renowned tea leaves with
                  Kerala’s expertise in quality packaging and distribution to
                  build a brand rooted in trust, authenticity, and excellence.
                </p>
                <p>
                  Our journey began with a passion for great tea and a
                  commitment to delivering consistent quality, rich flavor, and
                  exceptional value to tea lovers across generations.
                </p>
              </div>
              <Button href="/about" variant="compact">
                Read More
              </Button>
            </div>
            <StoryCarousel />
          </div>
        </section>

        <section
          className="benefits"
          aria-label="The Assam Apple Valley difference"
        >
          <div className="container benefit-grid">
            {benefits.map(([label, file], index) => (
              <div className="benefit" key={file}>
                <Artwork file={file} className="benefit-icon" />
                <p>{label}</p>
                {index < benefits.length - 1 && (
                  <Artwork file="Line1.svg" className="benefit-divider" />
                )}
              </div>
            ))}
          </div>
        </section>

        <ProductFeature />
        <QualityProcess />

        <section className="tasting" id="tasting">
          <div className="container">
            <div className="tasting-heading">
              <Badge>Tea Tasting</Badge>
              <h2>How We Taste Every Batch</h2>
              <p>
                Before any tea earns the Assam Apple Valley name, it goes
                through the same time-honoured cupping ritual followed by
                professional tea tasters across Assam.
              </p>
            </div>
            <ol className="tasting-steps">
              {tastingSteps.map(([title, description], index) => (
                <li key={title}>
                  <span className="tasting-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="journal" id="journal">
          <Artwork file="Group2.svg" className="journal-leaf" />
          <div className="container journal-grid">
            <div className="journal-heading">
              <Badge>Tea Journal</Badge>
              <h2>Fresh Stories, Fresh Brews</h2>
              <Button href="#journal-posts">Read More News</Button>
            </div>
            <div className="journal-posts" id="journal-posts">
              {posts.map(({ date, dateTime, title, file }) => (
                <article key={title}>
                  <div className="journal-meta">
                    <time dateTime={dateTime}>{date}</time>
                    <span>2 min read</span>
                  </div>
                  <Artwork file="Line10.svg" className="journal-line" />
                  <h3>{title}</h3>
                  <Artwork file={file} className="journal-photo" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="distributor">
          <PrototypeVideo clip="distributor" className="distributor-bg" />
          <div className="container distributor-content">
            <Badge>Partnership Opportunity</Badge>
            <h2>Become an Assam Apple Valley Distributor</h2>
            <p>
              Join hands with a trusted tea brand and grow your business with
              premium Assam tea. Benefit from strong market demand, reliable
              supply, and dedicated partner support.
            </p>
            <Button href={`mailto:${email}?subject=Distributorship%20inquiry`}>
              Contact Us Now
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
