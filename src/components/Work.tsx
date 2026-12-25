"use client";
import { useState } from "react";
import { studies } from "@/content/studies";
import Link from "next/link";
import { projects } from "@/content/portfolio";
import { Reel } from "./Reel";
export function Headline({ text }: { text: string }) {
  return (
    <h1
      className="headline"
      aria-label={text}
      style={{ fontSize: text.length > 12 ? "8vw" : undefined }}
    >
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden style={{ animationDelay: i * 38 + "ms" }}>
          {ch === " " ? "\u00a0" : ch}
        </span>
      ))}
    </h1>
  );
}
export function Gallery() {
  const [filter, choose] = useState("All");
  const categories = [
    "Web + mobile",
    "Platforms",
    "Web + mobile",
    "Integrations",
    "Platforms",
    "Extensions",
    "Platforms",
    "Commerce",
    "Nonprofit",
  ];
  return (
    <>
      {" "}
      <div className="filters" role="group" aria-label="Filter work">
        {["All", ...new Set(categories)].map((key) => (
          <button
            key={key}
            aria-pressed={filter === key}
            onClick={() => choose(key)}
          >
            {key}
          </button>
        ))}
        <span role="status">
          {filter === "All"
            ? projects.length
            : categories.filter((c) => c === filter).length}{" "}
          shown
        </span>
      </div>
      <div className="gallery" key={filter}>
        {projects.map((item, i) =>
          filter !== "All" && filter !== categories[i] ? null : (
            <Link
              className="project"
              data-preview
              key={item.slug}
              href={"/work/" + item.slug}
            >
              <Reel index={i} />
              <h2>
                {item.name}
                <span aria-hidden>↗</span>
              </h2>
              <p className="short">{studies[item.slug].title}</p>
              <p className="label">
                {item.type} | {item.tools}
              </p>
            </Link>
          ),
        )}
      </div>
    </>
  );
}
