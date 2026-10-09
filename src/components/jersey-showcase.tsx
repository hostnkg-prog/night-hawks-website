"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { organization } from "@/data/mock-data";

const jerseyViews = [
  {
    src: "/images/jersey/official-kit.png",
    alt: "NHK ESPORTS official jersey presented in its collector's box",
    label: "Official kit",
  },
  {
    src: "/images/jersey/front-and-back.png",
    alt: "Front and back views of the NHK ESPORTS jersey",
    label: "Front + back",
  },
  {
    src: "/images/jersey/front.png",
    alt: "Front view of the blue NHK ESPORTS jersey",
    label: "Front view",
  },
  {
    src: "/images/jersey/back.png",
    alt: "Back view of the NHK ESPORTS jersey with player name and number",
    label: "Back view",
  },
  {
    src: "/images/jersey/front-back-detail.png",
    alt: "Front and back jersey design detail",
    label: "Design detail",
  },
];

export function JerseyShowcase() {
  const [activeView, setActiveView] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches) return;

    const interval = window.setInterval(() => {
      setActiveView((current) => (current + 1) % jerseyViews.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, []);

  const showPrevious = () => {
    setActiveView((current) => (current - 1 + jerseyViews.length) % jerseyViews.length);
  };

  const showNext = () => {
    setActiveView((current) => (current + 1) % jerseyViews.length);
  };

  return (
    <section className="jersey-showcase" aria-labelledby="products-title">
      <div className="jersey-copy">
        <p className="jersey-kicker"><span /> Official NHK ESPORTS merchandise</p>
        <h1 id="products-title">Wear the <em>Hawk.</em></h1>
        <p className="jersey-description">
          Meet the official NHK ESPORTS jersey: bold team blue, signature feather sleeves, and the Night Hawks crest made for match day and beyond.
        </p>
        <div className="jersey-product-tag">
          <span className="jersey-tag-mark" aria-hidden="true">NHK</span>
          <div>
            <span className="jersey-tag-label">Featured product</span>
            <strong>NHK ESPORTS Official Jersey</strong>
          </div>
        </div>
        <a
          className="jersey-enquire"
          href={organization.instagram}
          target="_blank"
          rel="noopener noreferrer"
        >
          Order via Instagram <span aria-hidden="true">↗</span>
        </a>
        <p className="jersey-note">Tap to open the official Night Hawks Instagram page and DM us for sizes, availability, and ordering details.</p>
      </div>

      <div className="jersey-gallery" aria-label="NHK ESPORTS jersey gallery">
        <div className="jersey-gallery-topline">
          <span>NHK ESPORTS</span>
          <span>{String(activeView + 1).padStart(2, "0")} <i>/</i> {String(jerseyViews.length).padStart(2, "0")}</span>
        </div>

        <div className="jersey-image-frame" aria-live="polite" aria-atomic="true">
          {jerseyViews.map((view, index) => (
            <div
              key={view.src}
              className={`jersey-slide${activeView === index ? " is-active" : ""}`}
              aria-hidden={activeView !== index}
            >
              <Image
                src={view.src}
                alt={view.alt}
                fill
                priority={index === 0}
                sizes="(max-width: 900px) 100vw, 54vw"
                className="jersey-main-image"
              />
            </div>
          ))}
          <div className="jersey-image-shade" aria-hidden="true" />
          <p className="jersey-image-caption">{jerseyViews[activeView].label}</p>
          <div className="jersey-arrow-controls">
            <button type="button" onClick={showPrevious} aria-label="Show previous jersey image">←</button>
            <button type="button" onClick={showNext} aria-label="Show next jersey image">→</button>
          </div>
        </div>

        <div className="jersey-thumbnails" aria-label="Choose a jersey image">
          {jerseyViews.map((view, index) => (
            <button
              key={view.src}
              type="button"
              className={`jersey-thumbnail${activeView === index ? " is-active" : ""}`}
              onClick={() => setActiveView(index)}
              aria-label={`Show ${view.label.toLowerCase()}`}
              aria-pressed={activeView === index}
            >
              <Image src={view.src} alt="" fill sizes="92px" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
