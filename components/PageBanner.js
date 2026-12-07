import Link from "next/link";
import s from "./PageBanner.module.css";

export default function PageBanner({ title, crumb, bg }) {
  return (
    <section className={s.banner} style={{ backgroundImage: `url(${bg})` }}>
      <div className={`container ${s.content}`}>
        <p className={s.crumbs}>
          <Link href="/">Home</Link> <span>/</span> <b>{crumb || title}</b>
        </p>
        <h1>{title}</h1>
        <span className={s.bar} />
      </div>
    </section>
  );
}
