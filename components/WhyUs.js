import { WHY } from "@/data/site";
import Reveal from "./Reveal";
import SectionHead from "./SectionHead";
import s from "./WhyUs.module.css";

export default function WhyUs() {
  return (
    <section className={`section section-soft ${s.why}`}>
      <div className="container">
        <SectionHead label="Why Choose Us" title="Built on trust. <em>Finished to perfection.</em>"
          text="RMI contributes to modernising domestic and industrial stitching — one dependable machine at a time." />
        <div className={s.grid}>
          {WHY.map(([t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 90} className={s.item}>
              <span className={s.no}>{String(i + 1).padStart(2, "0")}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
