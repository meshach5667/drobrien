"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import type { DigestPost } from "@/lib/db";

const SLIDE_MS = 6500;

const fmt = (d: string) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

/**
 * Research digest as an auto-advancing carousel: a fixed-height strip no
 * matter how many readings there are. Pauses on hover, focus, when off
 * screen, and never autoplays with reduced motion.
 */
export default function Digest({ items }: { items: DigestPost[] }) {
  const [q, setQ] = useState("");
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const [cycle, setCycle] = useState(0);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [flipped, setFlipped] = useState<Set<string>>(new Set());
  const track = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);

  const shown = items.filter((p) => `${p.title} ${p.topic} ${p.notes}`.toLowerCase().includes(q.toLowerCase()));

  const step = () => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return 1;
    return card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "0");
  };

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const s = step();
    const max = el.scrollWidth - el.clientWidth;
    setPages(Math.max(1, Math.round(max / s) + 1));
    setPage(max <= 2 ? 0 : el.scrollLeft >= max - 2 ? Math.round(max / s) : Math.round(el.scrollLeft / s));
  }, []);

  const goTo = useCallback((i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: i * step(), behavior: "smooth" });
    setCycle((c) => c + 1);
  }, []);

  const next = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    goTo(atEnd ? 0 : page + 1);
  }, [goTo, page]);
  const prev = () => goTo(page <= 0 ? pages - 1 : page - 1);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.scrollTo({ left: 0 });
    let t: ReturnType<typeof setTimeout>;
    const onScroll = () => { clearTimeout(t); t = setTimeout(measure, 60); };
    el.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", onScroll); ro.disconnect(); clearTimeout(t); };
  }, [measure, shown.length]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (wrap.current) io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  // Flip a card, then hand keyboard focus to the button on the face now showing.
  const setFlip = (id: string, on: boolean) =>
    setFlipped((prev) => {
      if (prev.has(id) === on) return prev;
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });

  const flip = (id: string, from: HTMLElement) => {
    setFlip(id, !flipped.has(id));
    const card = from.closest(".digest-flip");
    requestAnimationFrame(() => {
      const target = card?.querySelector<HTMLElement>(".digest-face:not([inert]) .flip-btn, .digest-face:not([inert]) a");
      target?.focus({ preventScroll: true });
    });
  };

  // Desktop: flip on hover (after a short intent delay so a passing cursor doesn't spin every card).
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const canHover = (e: ReactPointerEvent) => e.pointerType === "mouse" && matchMedia("(hover: hover)").matches;
  const onCardEnter = (id: string) => (e: ReactPointerEvent) => {
    if (!canHover(e)) return;
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setFlip(id, true), 140);
  };
  const onCardLeave = (id: string) => (e: ReactPointerEvent) => {
    if (!canHover(e)) return;
    clearTimeout(hoverTimer.current);
    setFlip(id, false);
  };
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const paused = flipped.size > 0 || hover || !visible || pages <= 1;
  const timer = (
    <span
      key={`${cycle}-${page}`}
      className="dot-fill"
      style={{ animationDuration: `${SLIDE_MS}ms`, animationPlayState: paused ? "paused" : "running" }}
      onAnimationEnd={next}
    />
  );

  return (
    <div
      ref={wrap}
      className="digest-wrap"
      data-reveal
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHover(false)}
    >
      <div className="toolbar">
        <label className="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
          <input type="search" placeholder="Search readings…" aria-label="Search reading recommendations" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      {shown.length > 0 ? (
        <>
          <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Research digest readings">
            <div className="carousel-track" ref={track}>
              {shown.map((p, i) => {
                const isFlipped = flipped.has(p._id);
                return (
                  <article
                    className={isFlipped ? "digest-flip flipped" : "digest-flip"}
                    key={p._id}
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${shown.length}`}
                    style={{ ["--n" as string]: i }}
                    onPointerEnter={onCardEnter(p._id)}
                    onPointerLeave={onCardLeave(p._id)}
                  >
                    <div className="digest-inner">
                      <div className="digest-card digest-face spot" inert={isFlipped}>
                        <div className="digest-meta">
                          <time dateTime={p.date}>{fmt(p.date)}</time>
                        </div>
                        <span className="digest-topic">{p.topic}</span>
                        <h3>{p.title}</h3>
                        <p>{p.notes}</p>
                        <button type="button" className="flip-btn" onClick={(e) => flip(p._id, e.currentTarget)}>
                          Read full note <span aria-hidden="true">↻</span>
                        </button>
                      </div>
                      <div className="digest-card digest-face digest-back spot" inert={!isFlipped}>
                        <div className="digest-meta">
                          <span className="digest-topic">{p.topic}</span>
                        </div>
                        <h3>{p.title}</h3>
                        <div className="digest-full" tabIndex={0}>
                          <p>{p.notes}</p>
                        </div>
                        <div className="digest-back-actions">
                          <a href={p.url} target="_blank" rel="noopener noreferrer" className="arrow-link">
                            Read original paper <span aria-hidden="true">→</span>
                          </a>
                          <button type="button" className="flip-btn ghost" onClick={(e) => flip(p._id, e.currentTarget)} aria-label="Flip back">
                            <span aria-hidden="true">↺</span> Back
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {pages > 1 && (
            <div className="carousel-nav">
              <button type="button" className="round" onClick={prev} aria-label="Previous readings">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
              </button>
              {pages <= 10 ? (
                <div className="dots" role="group" aria-label="Choose slide">
                  {Array.from({ length: pages }, (_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={i === page ? "dot-btn active" : "dot-btn"}
                      aria-label={`Go to slide ${i + 1}`}
                      aria-current={i === page}
                      onClick={() => goTo(i)}
                    >
                      {i === page && timer}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rail" aria-hidden="true">
                  <span className="rail-pos" style={{ width: `${((page + 1) / pages) * 100}%` }}>{timer}</span>
                </div>
              )}
              <span className="count" aria-live="polite">
                {String(page + 1).padStart(2, "0")} <i>/</i> {String(pages).padStart(2, "0")}
              </span>
              <button type="button" className="round" onClick={next} aria-label="Next readings">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
              </button>
            </div>
          )}
        </>
      ) : (
        <p className="empty">{items.length ? "No matching readings." : "New reading recommendations are coming soon."}</p>
      )}
    </div>
  );
}
