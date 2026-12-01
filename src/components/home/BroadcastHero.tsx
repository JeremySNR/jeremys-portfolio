"use client";

import { useEffect, useRef } from "react";

export function BroadcastHero({ action }: { action: { href: string; label: string } }) {
  const section = useRef<HTMLElement>(null);
  const poster = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const stage = section.current;
    const image = poster.current;
    if (!stage || !image || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cancelled = false;
    let decoded = false;
    let inView = false;
    let played = false;

    function enter() {
      if (cancelled || played || !decoded || !inView || document.hidden) return;
      played = true;
      stage?.setAttribute("data-on-air", "");
      observer.disconnect();
      document.removeEventListener("visibilitychange", enter);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        enter();
      },
      { threshold: 0.25 },
    );
    observer.observe(stage);
    document.addEventListener("visibilitychange", enter);
    image
      .decode()
      .then(() => {
        decoded = true;
        enter();
      })
      .catch(() => {
        /* Keep the server-rendered introduction visible. */
      });

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", enter);
    };
  }, []);

  return (
    <section ref={section} className="broadcast-hero" aria-labelledby="hero-name">
      <picture className="hero-art">
        <source
          media="(max-width: 700px)"
          type="image/avif"
          srcSet="/broadcast/jeremy-smith-mobile.avif?v=studio 780w, /broadcast/jeremy-smith-mobile@2x.avif?v=studio 1560w"
          sizes="100vw"
          width={780}
          height={720}
        />
        <source
          media="(max-width: 700px)"
          srcSet="/broadcast/jeremy-smith-mobile.webp?v=studio 780w, /broadcast/jeremy-smith-mobile@2x.webp?v=studio 1560w"
          sizes="100vw"
          width={780}
          height={720}
        />
        <source
          type="image/avif"
          srcSet="/broadcast/jeremy-smith-hero.avif?v=studio 1600w, /broadcast/jeremy-smith-hero@2x.avif?v=studio 3200w"
          sizes="100vw"
          width={1600}
          height={667}
        />
        <img
          ref={poster}
          src="/broadcast/jeremy-smith-hero.webp?v=studio"
          srcSet="/broadcast/jeremy-smith-hero.webp?v=studio 1600w, /broadcast/jeremy-smith-hero@2x.webp?v=studio 3200w"
          sizes="100vw"
          width="1600"
          height="667"
          alt=""
          fetchPriority="high"
        />
      </picture>
      <div className="hero-intro">
        <h1 id="hero-name">
          <span className="sr-only">Jeremy Smith, </span>The AI<br /> Travel Guy
        </h1>
        <a className="broadcast-button" href={action.href}>
          {action.label}
        </a>
      </div>
      <p className="hero-bio">
        Jeremy Smith leads AI at Travel Counsellors. What does AI actually change for the people
        running travel businesses and the agents selling holidays?
      </p>
    </section>
  );
}
