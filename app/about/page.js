import PageBanner from "@/components/PageBanner";
import AboutSection from "@/components/AboutSection";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import WhyUs from "@/components/WhyUs";
import CtaStrip from "@/components/CtaStrip";
import { PILLARS } from "@/data/site";
import s from "./about.module.css";

export const metadata = { title: "About Us", description: "The story, team, infrastructure and mission of RMI Machines International, Ludhiana." };

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About RMI" crumb="About Us" bg="/images/about_bg.png" />
      <AboutSection showButton={false} />

      <section className="section">
        <div className="container">
          <SectionHead label="What Drives Us" title="Built on four <em>strong pillars</em>" />
          <div className={s.pillars}>
            {PILLARS.map((p, i) => (
              <Reveal key={p.title} delay={i * 90} className={s.pillar}>
                <span className={s.no}>0{i + 1}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <CtaStrip />
    </>
  );
}
