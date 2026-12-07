import Reveal from "./Reveal";
import s from "./SectionHead.module.css";

export default function SectionHead({ label, title, text, center = true }) {
  return (
    <Reveal className={`${s.head} ${center ? s.center : ""}`}>
      {label && <p className={s.label}>{label}</p>}
      <h2 dangerouslySetInnerHTML={{ __html: title }} />
      {text && <p className={s.text}>{text}</p>}
    </Reveal>
  );
}
