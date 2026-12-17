"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Artwork, Badge, Button, email } from "./site";

const featureImages = [
  "Rectangle105.webp",
  "Rectangle106.webp",
  "Rectangle107.webp",
  "Rectangle108.webp",
];

export function ProductFeature() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const panel = panelRef.current;
    if (!section || !panel) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const draw = () => {
      frame = 0;
      if (reducedMotion.matches) {
        panel.style.removeProperty("--feature-page");
        return;
      }

      const bounds = section.getBoundingClientRect();
      const distance = bounds.height - panel.offsetHeight;
      const progress = distance > 0 ? -bounds.top / distance : 0;
      const steps = featureImages.length;
      const page = Math.min(
        steps - 1,
        Math.max(0, Math.floor(progress * steps)),
      );
      if (panel.style.getPropertyValue("--feature-page") !== String(page)) {
        panel.style.setProperty("--feature-page", String(page));
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reducedMotion.addEventListener("change", schedule);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reducedMotion.removeEventListener("change", schedule);
    };
  }, []);

  return (
    <section
      className="product-feature"
      id="products"
      ref={sectionRef}
      style={{ "--feature-count": featureImages.length } as CSSProperties}
    >
      <div className="feature-panel" ref={panelRef}>
        <div className="feature-track" aria-hidden="true">
          {featureImages.map((file, index) => (
            <div
              className="feature-slide"
              key={file}
              style={{ "--feature-index": index } as CSSProperties}
            >
              <Artwork file={file} sizes="100vw" />
            </div>
          ))}
        </div>
        <div className="container feature-heading">
          <div>
            <Badge>Products</Badge>
            <h2>Premium Tea Selections</h2>
          </div>
          <Button href="/products" variant="light">
            View All Product
          </Button>
        </div>
      </div>
    </section>
  );
}

export function StoryCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const hasAdvanced = useRef(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const timeout = window.setTimeout(
      () => {
        hasAdvanced.current = true;
        setActive((index) => (index + 1) % 3);
      },
      hasAdvanced.current ? 2700 : 1500,
    );
    return () => clearTimeout(timeout);
  }, [active, paused]);

  return (
    <div
      className="story-carousel"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setPaused(false);
      }}
    >
      <div className="story-window">
        <div
          className="story-track"
          style={{
            transform: `translateX(calc(-${active} * (100% + 20.5 * var(--u))))`,
          }}
        >
          <Artwork
            file="story-tea-hills.webp"
            alt="Tea garden terraces winding over green hills"
          />
          <Artwork
            file="story-misty-hills.webp"
            alt="Rolling tea hills in morning mist"
          />
          <Artwork
            file="story-gardens-to-cup.webp"
            className="story-poster"
            alt="From the Gardens of Assam to Your Cup: a tea picker in a garden rising from a red Assam Apple Valley Tea cup"
          />
        </div>
      </div>
      <div className="dots story-dots" aria-label="Story photographs">
        {[0, 1, 2].map((index) => (
          <button
            key={index}
            type="button"
            aria-label={`Show story photograph ${index + 1}`}
            aria-pressed={index === active}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </div>
  );
}

const teas = [
  ["Nature Gold Strong Tea", "250g", "product-nature.webp"],
  ["Gold Cup", "250g", "product-cup.webp"],
  ["Nature Gold Strong Tea", "250g", "product-nature-alt.webp"],
  ["Premium Strong Tea", "25g", "product-premium.webp"],
] as const;

const productDescription =
  "Experience the invigorating strength of Nature Gold Strong Tea, crafted for tea lovers who enjoy a full-bodied, refreshing cup. Carefully selected tea leaves are blended to deliver a deep color, strong flavor, and irresistible aroma making every sip satisfying.";

export function ProductCarousel() {
  const [active, setActive] = useState(0);
  const [name, size] = teas[active];
  const previous = (active + teas.length - 1) % teas.length;
  const next = (active + 1) % teas.length;
  return (
    <>
      {featureImages.map((file, index) => (
        <Artwork
          key={file}
          file={file}
          className={`catalog-background ${index === active ? "is-active" : ""}`}
          sizes="100vw"
          eager={index === 0}
        />
      ))}
      <div className="catalog-overlay" />
      <div className="container catalog-inner">
        <div className="catalog-copy" aria-live="polite">
          <h1 aria-label={`${name} · ${size}`} className="catalog-title">
            <span
              className="catalog-title-track"
              style={{ transform: `translateY(-${active * 100}%)` }}
              aria-hidden="true"
            >
              {teas.map(([title, amount, file]) => (
                <span className="catalog-title-row" key={file}>
                  {title} <span>· {amount}</span>
                </span>
              ))}
            </span>
          </h1>
          <p>{productDescription}</p>
          <Button
            href={`mailto:${email}?subject=${encodeURIComponent(`Order inquiry: ${name} ${size}`)}`}
            arrow={false}
          >
            Buy Now
          </Button>
        </div>
        <div className="catalog-gallery">
          {[...teas, teas[0]].map(([title, , file], index) => {
            const offset = index - active;
            const selected = offset === 0;
            const canSelect = offset === 1 || (selected && active > 0);
            const shown = selected || offset === 1 || offset === -1;
            const offsetX =
              offset < 1 ? offset * 548 : 549 + (offset - 1) * 412;
            return (
              <button
                key={index}
                className={`catalog-card ${selected ? "catalog-selected" : offset === -1 ? "catalog-previous" : offset === 1 ? "catalog-next" : "catalog-offstage"}`}
                type="button"
                tabIndex={canSelect ? 0 : -1}
                disabled={!shown || (selected && active === 0)}
                aria-hidden={!shown ? true : undefined}
                onClick={() => setActive(offset <= 0 ? previous : next)}
                aria-label={
                  selected && active > 0
                    ? `View ${teas[previous][0]}`
                    : `View ${title}`
                }
                style={{ left: `calc(${offsetX} * var(--u))` }}
              >
                <Artwork
                  file={file}
                  alt={selected ? `${name} ${size}` : ""}
                  eager={shown}
                />
              </button>
            );
          })}
        </div>
      </div>
      <div className="dots catalog-dots" aria-label="Choose a tea">
        {teas.map(([title, amount, file], index) => (
          <button
            key={file}
            type="button"
            aria-label={`Show ${title}, ${amount}, option ${index + 1}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          />
        ))}
      </div>
    </>
  );
}

export function Testimonials() {
  const [active, setActive] = useState(0);
  return (
    <section className="testimonials">
      <Artwork
        file="testimonial-flourish.svg"
        className="testimonial-flourish"
      />
      <div className="container testimonial-inner">
        <div>
          <Artwork file="quote.svg" />
          <h2>What Our Tea Lovers Say</h2>
        </div>
        <div className="testimonial-window">
          <div
            className="testimonial-track"
            style={{
              transform: `translateX(calc(-${active} * (var(--review-width) + var(--review-gap))))`,
            }}
          >
            {[0, 1, 2].map((review) => (
              <article className="testimonial-card" key={review}>
                <p className="rating" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Artwork file="star.svg" key={star} />
                  ))}
                </p>
                <h3>The Perfect Morning Tea</h3>
                <blockquote>
                  I’ve tried many Assam teas, but this one stands out. The
                  flavor is bold, rich, and incredibly smooth. It has become my
                  daily morning ritual.
                </blockquote>
                <p>— Rahul Sharma, Mumbai</p>
              </article>
            ))}
          </div>
        </div>
      </div>
      <div className="container testimonial-controls">
        <div className="review-progress" aria-hidden="true">
          <Artwork file="testimonial-leaves.svg" className="review-track" />
          <span style={{ transform: `translateX(${active * 100}%)` }} />
        </div>
        <button
          type="button"
          aria-label="Previous testimonial"
          onClick={() => setActive((active + 2) % 3)}
        >
          <Artwork file="testimonial-arrow.svg" />
        </button>
        <button
          type="button"
          aria-label="Next testimonial"
          onClick={() => setActive((active + 1) % 3)}
        >
          <Artwork file="testimonial-arrow.svg" />
        </button>
      </div>
    </section>
  );
}
