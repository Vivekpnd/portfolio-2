"use client";
import { useEffect, useRef, useState } from "react";
type Props = { id: number; name: string };
export default function Viewer({ id, name }: Props) {
  const [open, set] = useState(false);
  const [state, update] = useState<"loading" | "ready" | "fallback">("loading");
  const canvas = useRef<HTMLCanvasElement>(null);
  const turn = useRef<(dx: number) => void>(() => {});
  useEffect(() => {
    if (!open) return;
    let disposed = false,
      clean: (() => void) | undefined;
    update("loading");
    import("./device")
      .then(async ({ mount }) => {
        if (disposed || !canvas.current) return;
        const device = await mount(canvas.current, id);
        if (disposed) {
          device.destroy();
          return;
        }
        turn.current = device.turn;
        clean = device.destroy;
        update("ready");
      })
      .catch(() => {
        if (!disposed) update("fallback");
      });
    return () => {
      disposed = true;
      clean?.();
    };
  }, [open, id]);
  return (
    <figure className="product">
      <div
        className="exhibit"
        style={{ backgroundImage: "url(/renders/" + id + ".webp)" }}
      >
        {open && (
          <canvas
            ref={canvas}
            aria-label={name + " interactive device"}
            className={state === "ready" ? "ready" : ""}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                e.preventDefault();
                turn.current(e.key === "ArrowLeft" ? -0.38 : 0.38);
              }
            }}
          />
        )}
      </div>
      <figcaption>
        <span aria-live="polite">
          {!open
            ? "Concept interface · Blender render"
            : state === "loading"
              ? "Preparing 3D view…"
              : state === "ready"
                ? "Drag or use arrow keys to rotate"
                : "3D unavailable here · Showing render"}
        </span>
        <div>
          {open && state === "ready" && (
            <>
              <button
                aria-label="Rotate left"
                onClick={() => turn.current(-0.4)}
              >
                ←
              </button>
              <button
                aria-label="Rotate right"
                onClick={() => turn.current(0.4)}
              >
                →
              </button>
            </>
          )}
          <button className="inspect" onClick={() => set(!open)}>
            {open ? "Close 3D" : "Explore in 3D"}
          </button>
        </div>
      </figcaption>
    </figure>
  );
}
