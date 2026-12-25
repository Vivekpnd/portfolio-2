"use client";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
export default function Motion() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const cursor = ref.current!;
    const media = matchMedia(
      "(pointer:fine) and (prefers-reduced-motion:no-preference)",
    );
    let scroll: Lenis | undefined;
    function move(e: PointerEvent) {
      if (!media.matches || e.pointerType === "touch") return;
      const target = e.target as Element;
      cursor.hidden = !!target.closest(
        "canvas,dialog,input,button,textarea,select,a:not([data-preview])",
      );
      cursor.classList.toggle("play", !!target.closest("[data-preview]"));
      cursor.style.transform =
        "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
    }
    function hide() {
      cursor.hidden = true;
    }
    function position() {
      document.body.classList.toggle("scrolled", window.scrollY > 64);
    }
    position();
    window.addEventListener("scroll", position, { passive: true });
    function configure() {
      scroll?.destroy();
      hide();
      if (media.matches)
        scroll = new Lenis({ autoRaf: true, lerp: 0.115, anchors: true });
    }
    configure();
    media.addEventListener("change", configure);
    document.addEventListener("pointermove", move);
    document.addEventListener("pointerleave", hide);
    return () => {
      window.removeEventListener("scroll", position);
      scroll?.destroy();
      media.removeEventListener("change", configure);
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);
  return (
    <div ref={ref} hidden aria-hidden className="cursor">
      <i />
    </div>
  );
}
