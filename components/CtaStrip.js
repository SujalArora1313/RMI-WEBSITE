import { SITE, waLink } from "@/data/site";
import { PhoneIcon, WhatsAppIcon } from "./Icons";
import Reveal from "./Reveal";
import s from "./CtaStrip.module.css";

export default function CtaStrip() {
  return (
    <section className={s.cta}>
      <Reveal className={`container ${s.inner}`}>
        <div>
          <p className={s.label}>Dealers · Exporters · Tailors</p>
          <h2>Let’s build your next <em>stitching</em> solution.</h2>
        </div>
        <div className={s.actions}>
          <a className="btn btn-white" href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon width="18" height="18" /> WhatsApp Us</a>
          <a className="btn btn-line-white" href={`tel:${SITE.phones[0].tel}`}><PhoneIcon width="18" height="18" /> Call Now</a>
        </div>
      </Reveal>
    </section>
  );
}
