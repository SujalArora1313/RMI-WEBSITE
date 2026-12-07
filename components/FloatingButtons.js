"use client";
import { useEffect, useState } from "react";
import { SITE, SUPPORT_TOPICS, waLink } from "@/data/site";
import { CloseIcon, HeadsetIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";
import s from "./FloatingButtons.module.css";

export default function FloatingButtons() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <div className={s.support}>
        {open && (
          <div className={s.panel} role="dialog" aria-label="24x7 support">
            <header>
              <span className={s.dot} />
              <div>
                <strong>24×7 Free Online Support</strong>
                <small>Pick a topic — we’ll continue on WhatsApp</small>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close support"><CloseIcon width="18" height="18" /></button>
            </header>

            <div className={s.bubble}>Namaste 🙏 Welcome to RMI Machines International. How can we help you today?</div>

            <div className={s.topics}>
              {SUPPORT_TOPICS.map((t) => (
                <a key={t.label} href={waLink(t.text)} target="_blank" rel="noopener noreferrer">{t.label}</a>
              ))}
            </div>

            <footer>
              <a href={`tel:${SITE.phones[0].tel}`}><PhoneIcon width="16" height="16" /> Call</a>
              <a href={`mailto:${SITE.emails[0]}`}><MailIcon width="16" height="16" /> Email</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon width="16" height="16" /> WhatsApp</a>
            </footer>
          </div>
        )}
        <button className={s.fab} onClick={() => setOpen(!open)} aria-label="Open 24x7 support" aria-expanded={open}>
          <HeadsetIcon width="22" height="22" />
          <span>24×7 Support</span>
        </button>
      </div>

      <a className={s.wa} href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon width="32" height="32" />
      </a>
    </>
  );
}
