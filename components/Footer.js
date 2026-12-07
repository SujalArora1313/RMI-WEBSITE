import Link from "next/link";
import { NAV, PRODUCTS, SITE, SOCIALS } from "@/data/site";
import { SocialIcon } from "./Icons";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className={`container ${s.grid}`}>
        <div>
          <div className={s.brand}>
            <img src={SITE.logo} alt="RMI" />
            <span><strong>RMI MACHINES INTERNATIONAL</strong><small>Mfrs. &amp; Exp. of: Sewing Machine &amp; Hand Tools</small></span>
          </div>
          <p className={s.about}>Trusted manufacturer &amp; exporter of domestic and industrial sewing machines, spare parts and hand tools — crafted in Ludhiana since {SITE.founded}.</p>
          <div className={s.social}>
            {SOCIALS.map((x) => (
              <a key={x.name} href={x.url} target="_blank" rel="noopener noreferrer" aria-label={x.name}><SocialIcon name={x.name} /></a>
            ))}
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            {NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
          </ul>
        </div>

        <div>
          <h4>Our Machines</h4>
          <ul>
            {PRODUCTS.map((p) => <li key={p.id}><Link href="/products">{p.name}</Link></li>)}
          </ul>
        </div>

        <div>
          <h4>Contact</h4>
          <ul className={s.contact}>
            <li>{SITE.address}</li>
            {SITE.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.number}</a></li>)}
            {SITE.emails.map((m) => <li key={m}><a href={`mailto:${m}`}>{m}</a></li>)}
          </ul>
        </div>
      </div>

      <div className={`container ${s.bar}`}>
        <span>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</span>
        <span>Made in Ludhiana, India 🇮🇳</span>
      </div>
    </footer>
  );
}
