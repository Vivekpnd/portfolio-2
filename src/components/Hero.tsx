"use client";
import { useEffect, useRef, useState } from "react";
import { Monogram } from "./Monogram";
import Link from "next/link";
import { projects } from "@/content/portfolio";
const picks = [4, 5, 0, 6, 2];
export function Hero() {
  const [slide, select] = useState(0);
  const [paused, pause] = useState(false);
  const [visible, show] = useState(true);
  const ref = useRef<HTMLElement>(null);
  const start = useRef(0);
  const id = picks[slide],
    p = projects[id];
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion:reduce)");
    const sync = () => pause(mq.matches);
    sync();
    const observer = new IntersectionObserver(([entry]) =>
      show(entry.isIntersecting),
    );
    observer.observe(ref.current!);
    mq.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", sync);
    };
  }, []);
  function advance(step: number) {
    select((v) => (v + step + picks.length) % picks.length);
  }
  useEffect(() => {
    if (paused || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden && !document.querySelector("dialog[open]"))
        advance(1);
    }, 7600);
    return () => clearInterval(timer);
  }, [paused, visible, slide]);
  return (
    <section
      ref={ref}
      className={"cinema" + (paused || !visible ? " still" : "")}
      aria-label="Featured projects"
      aria-roledescription="carousel"
      onTouchStart={(e) => (start.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        const d = start.current - e.changedTouches[0].clientX;
        if (Math.abs(d) > 65) advance(Math.sign(d));
      }}
    >
      <div className="opener" aria-hidden="true">
        <span>Vivek Kumar</span>
        <i>
          <Monogram />
        </i>
        <span>Full Stack</span>
      </div>
      <div
        className="underlay"
        style={{ backgroundImage: "url(/renders/" + id + ".webp)" }}
      />
      <div
        className="shot"
        data-shot={id}
        key={id}
        style={{ backgroundImage: "url(/renders/" + id + ".webp)" }}
      />
      <Link
        className="heroLink"
        data-preview
        href={"/work/" + p.slug}
        onFocus={() => pause(true)}
      >
        <div
          className="credit"
          aria-live={paused ? "polite" : "off"}
          key={p.slug}
        >
          <div>
            {p.type}　 |　 {p.tools}
          </div>
          <strong>{p.name}</strong>
          <small>Read case study　↗</small>
        </div>
      </Link>
      <div className="byline">
        <h1>Vivek Kumar　 /　 Full Stack Developer</h1>
        <button
          onClick={() => pause(!paused)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            aria-hidden
            fill="currentColor"
          >
            <path
              d={paused ? "M3 1L15 8L3 15Z" : "M3 2H6V14H3ZM10 2H13V14H10Z"}
            />
          </svg>
        </button>
      </div>
      <div className="selector">
        {picks.map((n, i) => (
          <button
            key={n}
            aria-pressed={i === slide}
            onClick={() => {
              select(i);
              pause(true);
            }}
          >
            <span>0{i + 1}</span>
            {projects[n].name}
          </button>
        ))}
      </div>
      <div className="swipe">
        <button aria-label="Previous project" onClick={() => advance(-1)}>
          ←
        </button>
        0{slide + 1}　/　05
        <button aria-label="Next project" onClick={() => advance(1)}>
          →
        </button>
      </div>
    </section>
  );
}
