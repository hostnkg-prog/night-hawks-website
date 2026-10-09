"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type Champion = {
  tournament: string;
  team: string;
  teamLogo: string | null;
};

export function HomeChampionCarousel({ champions }: { champions: Champion[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (champions.length < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const interval = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % champions.length);
    }, 5000);

    return () => window.clearInterval(interval);
  }, [champions.length]);

  if (champions.length === 0) return null;

  const activeChampion = champions[activeIndex];
  const goTo = (direction: -1 | 1) => {
    setActiveIndex((index) => (index + direction + champions.length) % champions.length);
  };
  const initials = activeChampion.team.split(/\s+/).map((word) => word[0]).slice(0, 3).join("");

  return (
    <div className="champion-spotlight" aria-label="Past tournament champions">
      <article className="champion-spotlight-card" aria-live="polite" aria-atomic="true">
        <div className="champion-spotlight-art" key={activeChampion.tournament}>
          {activeChampion.teamLogo ? (
            <Image
              src={activeChampion.teamLogo}
              alt={`${activeChampion.team} logo`}
              fill
              sizes="(max-width: 720px) 88px, 118px"
              className="champion-spotlight-logo"
            />
          ) : (
            <span className="champion-spotlight-fallback" aria-hidden="true">{initials}</span>
          )}
        </div>
        <div className="champion-spotlight-copy">
          <span className="champion-spotlight-label">Tournament champion</span>
          <h3>{activeChampion.team}</h3>
          <p>{activeChampion.tournament}</p>
        </div>
        <span className="champion-spotlight-crown" aria-hidden="true">01</span>
      </article>
      <div className="champion-spotlight-controls">
        <span>{String(activeIndex + 1).padStart(2, "0")} <i>/</i> {String(champions.length).padStart(2, "0")}</span>
        <button type="button" onClick={() => goTo(-1)} aria-label="Show previous champion">←</button>
        <button type="button" onClick={() => goTo(1)} aria-label="Show next champion">→</button>
      </div>
    </div>
  );
}
