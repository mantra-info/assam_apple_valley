import type { Metadata } from "next";
import { PrototypeVideo } from "../prototype-video";
import {
  Artwork,
  Badge,
  Button,
  Footer,
  InnerHero,
  Introduction,
} from "../site";

export const metadata: Metadata = { title: "Our Promise" };

export default function PromisePage() {
  return (
    <>
      <main>
        <InnerHero
          page="/our-promise"
          title="Our Promise"
          subtitle="From the Heart of Assam to Your Cup"
          image="promise-hero.webp"
          overlay="promise-hero-couple.webp"
        />
        <Introduction
          theme="promise"
          label="Trust"
          title="A Promise Brewed with Purity"
          file="promise-range.webp"
          alt="Assam Apple Valley tea varieties"
        />
        <PrototypeVideo
          clip="hot-tea"
          className="promise-band"
          label="A cup of brewed Assam tea"
        />
        <section className="promise-story">
          <div className="story-grid">
            <div className="story-copy">
              <Badge>Promise</Badge>
              <h2>Sourced from the Finest Valleys</h2>
              <div className="story-text">
                <p>
                  Assam Apple Valley was created with a vision to bring the
                  bold, malty richness of Assam tea to households across Kerala
                  and beyond. Combining Assam’s world-renowned tea leaves with
                  Kerala’s expertise in quality packaging and distribution, we
                  have built a brand rooted in trust and authenticity.
                </p>
                <p>
                  Our journey began with a passion for great tea and a
                  commitment to offering consistent quality at an affordable
                  price.
                </p>
              </div>
              <Button href="/about#quality" variant="compact">
                Read More
              </Button>
            </div>
            <Artwork
              file="promise-valley-2.webp"
              className="promise-story-photo"
              alt="Two glasses of tea in the sunlight"
            />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
