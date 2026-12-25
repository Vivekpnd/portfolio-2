"use client";
import { Monogram } from "./Monogram";
import { NavGlyph } from "./NavGlyph";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, useEffect } from "react";
import { profile } from "@/content/portfolio";
export default function Header() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setOpen(false);
    dialog.current?.close();
  }, [path]);
  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    setBusy(true);
    setStatus("");
    try {
      const result = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (result.ok) {
        form.reset();
        setStatus("Thank you. Your inquiry has been saved.");
      } else
        setStatus(
          result.status === 429
            ? "Too many requests. Please try again later."
            : result.status === 400
              ? "Check your details and use at least 10 characters for your message."
              : "Unable to save. Please email me directly.",
        );
    } catch {
      setStatus("Connection failed. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
        }}
      >
        <Link
          className="mark"
          href="/"
          aria-label="Vivek Kumar home"
          onClick={() => setOpen(false)}
        >
          <Monogram />
        </Link>
        <button
          className="menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close −" : "Menu +"}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {["Home", "About", "Work"].map((name, i) => {
            const href = i ? "/" + name.toLowerCase() : "/";
            return (
              <Link
                key={href}
                aria-current={
                  href === path || (i === 2 && path.startsWith("/work/"))
                    ? "page"
                    : undefined
                }
                onClick={() => setOpen(false)}
                href={href}
              >
                <NavGlyph index={i} />
                {name}
              </Link>
            );
          })}
        </nav>
        <button
          className="start"
          onClick={() => {
            setOpen(false);
            setStatus("");
            dialog.current?.showModal();
          }}
        >
          Start a project
        </button>
      </header>
      <dialog
        data-lenis-prevent
        ref={dialog}
        aria-labelledby="contact-title"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="panel">
          <button className="label" onClick={() => dialog.current?.close()}>
            ← Back to website
          </button>
          <h2 id="contact-title">Start a project</h2>
          <form onSubmit={send}>
            <label>
              Full name
              <input
                required
                minLength={2}
                maxLength={100}
                name="name"
                autoComplete="name"
              />
            </label>
            <label>
              Email
              <input
                required
                type="email"
                name="email"
                maxLength={254}
                autoComplete="email"
              />
            </label>
            <label>
              Project stage
              <select name="stage" required defaultValue="">
                <option value="" disabled>
                  Select stage
                </option>
                <option>Idea</option>
                <option>Ready to build</option>
                <option>Existing product</option>
              </select>
            </label>
            <label>
              Budget
              <select name="budget" required defaultValue="">
                <option value="" disabled>
                  Select budget
                </option>
                <option>Under ₹50k</option>
                <option>₹50k–₹2L</option>
                <option>Above ₹2L</option>
                <option>To discuss</option>
              </select>
            </label>
            <label className="wide">
              Project details
              <textarea
                name="message"
                minLength={10}
                maxLength={3000}
                rows={4}
                required
              />
            </label>
            <input hidden name="website" tabIndex={-1} autoComplete="off" />
            <label className="wide consent">
              <input type="checkbox" name="consent" required /> I agree to have
              my details stored and to be contacted about this inquiry.
            </label>
            <button disabled={busy} className="submit wide">
              {busy ? "Sending…" : "Start project ↗"}
            </button>
            <div className="wide" role="status">
              {status}
            </div>
          </form>
          <a href={"mailto:" + profile.email}>{profile.email}</a>
        </div>
      </dialog>
    </>
  );
}
