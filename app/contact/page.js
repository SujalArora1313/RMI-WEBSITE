import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { SITE } from "@/data/site";
import s from "./contact.module.css";

export const metadata = { title: "Contact Us", description: "Contact RMI Machines International, Ludhiana – phone, WhatsApp, email and location." };

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" bg="/images/contact_bg.png" />

      <section className="section">
        <div className={`container ${s.grid}`}>
          <Reveal className={s.info}>
            <p className={s.label}>Get In Touch</p>
            <h2>Talk to our <em>team</em></h2>
            <p className={s.sub}>Tell us what you need — we’ll reply with the right machine, price and delivery details.</p>

            <ul className={s.list}>
              <li>
                <span className={s.ic}><PinIcon /></span>
                <div><b>Visit us</b><span>{SITE.address}</span></div>
              </li>
              <li>
                <span className={s.ic}><PhoneIcon /></span>
                <div><b>Call us</b>{SITE.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.number} <small>({p.label})</small></a>)}</div>
              </li>
              <li>
                <span className={s.ic}><MailIcon /></span>
                <div><b>Mail us</b>{SITE.emails.map((m) => <a key={m} href={`mailto:${m}`}>{m}</a>)}</div>
              </li>
              <li>
                <span className={s.ic}><ClockIcon /></span>
                <div><b>Online support</b><span>24×7 free support on WhatsApp</span></div>
              </li>
            </ul>
          </Reveal>

          <Reveal delay={120}><ContactForm /></Reveal>
        </div>

        <div className={`container ${s.map}`}>
          <iframe
            title="RMI Machines International location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${encodeURIComponent("RMI Machines International, Abdullapur Basti, Ludhiana 141003")}&output=embed`}
          />
        </div>
      </section>
    </>
  );
}
