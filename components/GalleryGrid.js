"use client";
import { useCallback, useEffect, useState } from "react";
import { GALLERY } from "@/data/site";
import { ChevronIcon, CloseIcon } from "./Icons";
import Reveal from "./Reveal";
import s from "./GalleryGrid.module.css";

export default function GalleryGrid({ limit }) {
  const items = GALLERY.slice(0, limit || GALLERY.length);
  const [idx, setIdx] = useState(null);

  const step = useCallback((d) => setIdx((i) => (i === null ? i : (i + d + items.length) % items.length)), [items.length]);

  useEffect(() => {
    if (idx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [idx, step]);

  return (
    <>
      <div className={s.grid}>
        {items.map((g, i) => (
          <Reveal key={g.src} delay={(i % 3) * 80} className={s.item}>
            <button onClick={() => setIdx(i)} aria-label={`Open ${g.title}`}>
              <img src={g.src} alt={g.title} loading="lazy" />
              <span className={s.cap}><em>{g.tag}</em>{g.title}</span>
            </button>
          </Reveal>
        ))}
      </div>

      {idx !== null && (
        <div className={s.lightbox} onClick={() => setIdx(null)} role="dialog" aria-modal="true">
          <button className={s.x} onClick={() => setIdx(null)} aria-label="Close"><CloseIcon /></button>
          <button className={`${s.nav} ${s.l}`} onClick={(e) => { e.stopPropagation(); step(-1); }} aria-label="Previous"><ChevronIcon dir="left" /></button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={items[idx].src} alt={items[idx].title} />
            <figcaption>{items[idx].title} · {idx + 1}/{items.length}</figcaption>
          </figure>
          <button className={`${s.nav} ${s.r}`} onClick={(e) => { e.stopPropagation(); step(1); }} aria-label="Next"><ChevronIcon dir="right" /></button>
        </div>
      )}
    </>
  );
}
