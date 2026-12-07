"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE, waLink } from "@/data/site";
import { CloseIcon, HeadsetIcon, MenuIcon } from "./Icons";
import s from "./Navbar.module.css";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`${s.nav} ${scrolled || open ? s.solid : ""}`}>
      <div className={s.inner}>
        <Link href="/" className={s.brand} aria-label={SITE.name}>
          <img src={SITE.logo} alt="RMI" className={s.logo} />
          <span className={s.divider} />
          <span className={s.brandText}>
            <strong>RMI MACHINES INTERNATIONAL</strong>
            <small>Mfrs. &amp; Exp. of: Sewing Machine &amp; Hand Tools</small>
          </span>
        </Link>

        <nav className={`${s.links} ${open ? s.open : ""}`} aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className={pathname === item.href ? s.active : ""}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={s.right}>
          <a className={s.support} href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Contact 24x7 support on WhatsApp">
            <HeadsetIcon width="20" height="20" /> <span>24×7 Support</span>
          </a>
          <button className={s.toggle} onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
            {open ? <CloseIcon width="26" height="26" /> : <MenuIcon width="26" height="26" />}
          </button>
        </div>
      </div>
    </header>
  );
}
