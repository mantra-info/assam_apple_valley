"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Artwork } from "../site";

export function AboutValuesReveal({ children }: { children: ReactNode }) {
  const valuesRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const values = valuesRef.current;
    if (!values) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(values);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={valuesRef}
      className="container about-values"
      aria-label="What sets Assam Apple Valley apart"
      data-revealed={revealed}
    >
      {children}
    </div>
  );
}

const missionPacks = [
  {
    file: "mission-jar.webp",
    name: "Gold Cup tea jar",
    bounds: [729, -101, 425, 648],
  },
  {
    file: "mission-gold.webp",
    name: "Nature Gold tea",
    bounds: [740, -69, 376, 500],
  },
  {
    file: "mission-premium.webp",
    name: "Premium Strong Tea",
    bounds: [717, -62, 394, 445],
  },
  {
    file: "mission-nature.webp",
    name: "Nature Gold Strong Tea",
    bounds: [715, -88, 402, 518],
    clipMatte: true,
  },
] as const;

const missionEntry = { x: 1547, y: 276 };
const missionExit = { x: 335, y: 277 };

export function MissionMotion({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [{ active, outgoing }, setPacks] = useState<{
    active: number;
    outgoing: number | null;
  }>({ active: 0, outgoing: null });
  const advance = useCallback(() => {
    setPacks(({ active }) => ({
      active: (active + 1) % missionPacks.length,
      outgoing: active,
    }));
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    let timer: number | undefined;

    const updatePlayback = () => {
      window.clearInterval(timer);
      if (inView && !document.hidden && !reducedMotion.matches) {
        timer = window.setInterval(advance, 1200);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updatePlayback();
      },
      { rootMargin: "-20% 0px -20% 0px" },
    );
    observer.observe(section);
    document.addEventListener("visibilitychange", updatePlayback);
    reducedMotion.addEventListener("change", updatePlayback);

    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
      reducedMotion.removeEventListener("change", updatePlayback);
    };
  }, [advance]);

  return (
    <section className="mission" ref={sectionRef}>
      <Artwork file="mission-left-deco.webp" className="mission-flourish" />
      <Artwork file="mission-right-deco.webp" className="mission-leaves" />
      <div className="mission-packages" aria-hidden="true">
        {missionPacks.map((pack, index) => {
          const [left, top, width, height] = pack.bounds;
          const centerX = left + width / 2;
          const centerY = top + height / 2;
          return (
            <span
              className="mission-pack"
              key={pack.file}
              data-active={index === active}
              data-motion={
                index === outgoing
                  ? "outgoing"
                  : index === active && outgoing !== null
                    ? "incoming"
                    : undefined
              }
              style={
                {
                  "--pack-x": `${(left / 1920) * 100}%`,
                  "--pack-y": `calc(${top} * var(--u))`,
                  "--pack-width": `calc(${width} * var(--u))`,
                  "--entry-x": `calc(${missionEntry.x - centerX} * var(--u))`,
                  "--entry-y": `calc(${missionEntry.y - centerY} * var(--u))`,
                  "--exit-x": `calc(${missionExit.x - centerX} * var(--u))`,
                  "--exit-y": `calc(${missionExit.y - centerY} * var(--u))`,
                } as CSSProperties
              }
            >
              <Artwork
                file={pack.file}
                sizes="(max-width: 760px) 130px, 23vw"
                className={
                  "clipMatte" in pack ? "mission-pack-cutout" : undefined
                }
              />
            </span>
          );
        })}
      </div>
      <button
        className="mission-next"
        type="button"
        aria-label={`Show next tea variety. Currently showing ${missionPacks[active].name}`}
        onClick={advance}
      />
      {children}
    </section>
  );
}
