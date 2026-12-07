import Link from "next/link";
import { FEATURES, PRODUCTS, SITE } from "@/data/site";
import { ArrowIcon, FeatureIcon } from "./Icons";
import Reveal from "./Reveal";
import s from "./AboutSection.module.css";

// Gold laurel branch (left side); right side is mirrored
function Branch() {
  const P = [[30, 86], [2, 56], [26, 6]];
  const at = (t) => {
    const a = (1 - t) ** 2, b = 2 * (1 - t) * t, c = t * t;
    return [a * P[0][0] + b * P[1][0] + c * P[2][0], a * P[0][1] + b * P[1][1] + c * P[2][1]];
  };
  const angle = (t) => {
    const dx = 2 * (1 - t) * (P[1][0] - P[0][0]) + 2 * t * (P[2][0] - P[1][0]);
    const dy = 2 * (1 - t) * (P[1][1] - P[0][1]) + 2 * t * (P[2][1] - P[1][1]);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };
  const leaves = [];
  [0.12, 0.26, 0.4, 0.54, 0.68, 0.82, 0.95].forEach((t, i) => {
    const [x, y] = at(t);
    const a = angle(t);
    const nx = Math.cos(((a + 90) * Math.PI) / 180), ny = Math.sin(((a + 90) * Math.PI) / 180);
    [-1, 1].forEach((side) => {
      const cx = x + nx * 4 * side, cy = y + ny * 4 * side;
      leaves.push(<ellipse key={`${i}-${side}`} cx={cx} cy={cy} rx="2.4" ry="6" transform={`rotate(${a - 90 + side * 28} ${cx} ${cy})`} />);
    });
  });
  return (
    <g fill="#c9a24b">
      <path d={`M${P[0]} Q${P[1]} ${P[2]}`} fill="none" stroke="#c9a24b" strokeWidth="1.4" />
      {leaves}
    </g>
  );
}

function SinceBadge() {
  return (
    <div className={s.badge}>
      <svg viewBox="0 0 160 90" aria-hidden="true">
        <Branch />
        <g transform="translate(160,0) scale(-1,1)"><Branch /></g>
      </svg>
      <div className={s.badgeText}>
        <span>Since</span>
        <strong>{SITE.founded}</strong>
      </div>
    </div>
  );
}

export default function AboutSection({ showButton = true }) {
  return (
    <section className={`section ${s.about}`}>
      <div className={`container ${s.wrap}`}>
        <Reveal className={s.media}>
          <div className={s.card}>
            <img src={PRODUCTS[0].image} alt="RMI sewing machine" />
          </div>
          <SinceBadge />
        </Reveal>

        <Reveal delay={120} className={s.body}>
          <p className={s.label}>Our Story</p>
          <h2>A Legacy Stitched into <em>Every Machine.</em></h2>
          <p className={s.para}>
            <b>RMI Machines International</b> is a trusted manufacturer and exporter of high-quality domestic and industrial sewing machines. Based in
            Ludhiana, India, we have been serving tailors, boutiques, and garment factories for over 35 years with reliable, durable, and
            precision-engineered machines.
          </p>

          <ul className={s.features}>
            {FEATURES.map((f) => (
              <li key={f.label}>
                <FeatureIcon name={f.icon} width="38" height="38" strokeWidth="1.5" />
                <span>{f.label}</span>
              </li>
            ))}
          </ul>

          {showButton && (
            <Link href="/about" className="btn btn-red">Know More About Us <ArrowIcon width="18" height="18" /></Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
