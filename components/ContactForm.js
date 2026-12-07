"use client";
import { useState } from "react";
import { PRODUCTS, SITE, waLink } from "@/data/site";
import { MailIcon, WhatsAppIcon } from "./Icons";
import s from "./ContactForm.module.css";

export default function ContactForm() {
  const [f, setF] = useState({ name: "", phone: "", product: "", message: "" });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const text = () =>
    `Hello RMI Machines International,\n\nName: ${f.name}\nPhone: ${f.phone}\nInterested in: ${f.product || "General enquiry"}\n\n${f.message}`;

  const sendWhatsApp = (e) => {
    e.preventDefault();
    window.open(waLink(text()), "_blank", "noopener,noreferrer");
  };

  const sendEmail = () => {
    window.location.href = `mailto:${SITE.emails[0]}?subject=${encodeURIComponent("Enquiry – RMI Machines")}&body=${encodeURIComponent(text())}`;
  };

  return (
    <form className={s.form} onSubmit={sendWhatsApp}>
      <h3>Send an enquiry</h3>
      <div className={s.row}>
        <label>Your name<input required value={f.name} onChange={set("name")} placeholder="Full name" /></label>
        <label>Phone<input required type="tel" value={f.phone} onChange={set("phone")} placeholder="+91 …" /></label>
      </div>
      <label>Product of interest
        <select value={f.product} onChange={set("product")}>
          <option value="">Select a machine (optional)</option>
          {PRODUCTS.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
          <option value="Spare parts">Spare parts</option>
          <option value="Dealership / Bulk order">Dealership / Bulk order</option>
        </select>
      </label>
      <label>Message<textarea rows="4" value={f.message} onChange={set("message")} placeholder="Quantity, city, requirements…" /></label>
      <div className={s.actions}>
        <button type="submit" className="btn btn-red"><WhatsAppIcon width="18" height="18" /> Send via WhatsApp</button>
        <button type="button" className="btn btn-outline" onClick={sendEmail}><MailIcon width="18" height="18" /> Send via Email</button>
      </div>
    </form>
  );
}
