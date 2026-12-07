"use client";
import { useEffect, useState } from "react";
import { CATEGORIES, PRODUCTS, waLink } from "@/data/site";
import { ArrowIcon, CloseIcon, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";
import s from "./ProductGrid.module.css";

export default function ProductGrid({ limit, showFilters = true }) {
  const [cat, setCat] = useState("All");
  const [active, setActive] = useState(null);

  const list = PRODUCTS.filter((p) => cat === "All" || p.category === cat).slice(0, limit || 99);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active]);

  return (
    <>
      {showFilters && (
        <div className={s.filters} role="tablist">
          {CATEGORIES.map((c) => (
            <button key={c} role="tab" aria-selected={cat === c} className={cat === c ? s.on : ""} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      )}

      <div className={s.grid}>
        {list.map((p, i) => (
          <Reveal key={p.id} delay={(i % 3) * 90}>
            <article className={s.card} onClick={() => setActive(p)}>
              <div className={s.img}>
                <img src={p.image} alt={p.name} loading="lazy" />
                <span className={s.tag}>{p.category}</span>
              </div>
              <div className={s.body}>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <span className={s.link}>View details <ArrowIcon width="16" height="16" /></span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {active && (
        <div className={s.modal} onClick={() => setActive(null)} role="dialog" aria-modal="true" aria-label={active.name}>
          <div className={s.modalCard} onClick={(e) => e.stopPropagation()}>
            <button className={s.close} onClick={() => setActive(null)} aria-label="Close"><CloseIcon /></button>
            <div className={s.modalImg}><img src={active.image} alt={active.name} /></div>
            <div className={s.modalBody}>
              <p className={s.modalLabel}>{active.category} Series</p>
              <h3>{active.name}</h3>
              <p>{active.blurb}</p>
              <ul className={s.ticks}>
                {active.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <a className="btn btn-red" target="_blank" rel="noopener noreferrer"
                 href={waLink(`Hello RMI, I am interested in the *${active.name}* (${active.category}). Please share price and details.`)}>
                <WhatsAppIcon width="18" height="18" /> Enquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
