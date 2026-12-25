"use client";
import { useEffect, useRef } from "react";
export function Sequence({ children }: { children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const area = root.current!;
    const media = matchMedia("(prefers-reduced-motion:reduce)");
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("entered");
            observer.unobserve(entry.target);
          }
        }),
      { threshold: 0.09 },
    );
    area.querySelectorAll("[data-enter]").forEach((el) => observer.observe(el));
    const sections = Array.from(
      area.querySelectorAll<HTMLElement>("[data-scroll]"),
    );
    let frame = 0;
    function update() {
      frame = 0;
      const height = innerHeight;
      sections.forEach((el) => {
        const { top, bottom } = el.getBoundingClientRect();
        if (bottom < 0 || top > height) return;
        const progress = media.matches
          ? 1
          : Math.max(0, Math.min(1, (height - top) / (height * 0.65)));
        el.style.setProperty("--progress", String(progress));
        el.style.setProperty(
          "--angle",
          media.matches ? "0deg" : (height - top) * 0.12 + "deg",
        );
      });
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    media.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
      media.removeEventListener("change", queue);
    };
  }, []);
  return <div ref={root}>{children}</div>;
}
export function ContactButton() {
  return (
    <button
      className="lineLink"
      onClick={() =>
        document.querySelector<HTMLButtonElement>("header .start")?.click()
      }
    >
      Start a project ↗
    </button>
  );
}
