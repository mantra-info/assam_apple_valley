import type { Metadata } from "next";
import { Testimonials } from "../carousels";
import { AboutValuesReveal, MissionMotion } from "./motion";
import {
  Artwork,
  Footer,
  InnerHero,
  Introduction,
  QualityProcess,
} from "../site";

export const metadata: Metadata = { title: "About Us" };

const principles = [
  {
    title: "Our Mission",
    intro:
      "Bringing the authentic taste of Assam tea to every household through quality, consistency, and trust.",
    goals: [
      "Source carefully selected tea leaves from renowned Assam tea gardens to ensure superior flavor, aroma, and freshness.",
      "Maintain the highest standards of quality control, processing, and packaging to deliver consistency in every cup.",
      "Build long-term relationships with customers by providing products that reflect trust, reliability, and excellence.",
    ],
  },
  {
    title: "Our Vision",
    intro:
      "To become a leading tea brand recognized for excellence, authenticity, and innovation.",
    goals: [
      "Become a preferred tea brand in households, retail markets, and international destinations through exceptional product quality.",
      "Expand our reach across India and global markets while maintaining the authenticity and heritage of Assam tea.",
      "Inspire a culture of tea appreciation by introducing consumers to premium tea experiences and unique blends.",
    ],
  },
];

const values = [
  [
    "Authentic Assam Origin",
    "Sourced directly from trusted tea estates in Assam.",
  ],
  ["Rich, Bold Flavor", "Known for its deep color and signature malty taste."],
  ["Pure & Natural", "No artificial additives or flavors."],
  ["Freshly Packed", "Sealed for maximum aroma and freshness."],
] as const;

export default function AboutPage() {
  return (
    <>
      <main>
        <InnerHero
          page="/about"
          title="About Us"
          subtitle="From the Heart of Assam to Your Cup"
          image="about-hero.webp"
          overlay="about-wave.webp"
        />
        <Introduction
          theme="about"
          label="Our Story"
          title="Why Tea Lovers Choose Us"
          file="loose-leaf.webp"
          alt="Loose black tea leaves above a teacup"
        />
        <AboutValuesReveal>
          {values.map(([title, description]) => (
            <div key={title}>
              <Artwork file="origin-icon.svg" />
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </AboutValuesReveal>
        <MissionMotion>
          <div className="container mission-grid">
            {principles.map(({ title, intro, goals }) => (
              <div key={title}>
                <h2>{title}</h2>
                <p>{intro}</p>
                <ul>
                  {goals.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </MissionMotion>
        <QualityProcess sourcingClip="about-sourcing" />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
