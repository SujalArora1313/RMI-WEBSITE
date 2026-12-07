import Link from "next/link";
import { RANGE, waLink } from "@/data/site";
import AboutSection from "@/components/AboutSection";
import ProductGrid from "@/components/ProductGrid";
import GalleryGrid from "@/components/GalleryGrid";
import WhyUs from "@/components/WhyUs";
import CtaStrip from "@/components/CtaStrip";
import SectionHead from "@/components/SectionHead";
import Reveal from "@/components/Reveal";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";
import s from "./home.module.css";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className={s.hero}>
        <div className={`container ${s.heroInner}`}>
          <div className={s.heroText}>
            <p className={s.eyebrow}>Est. 1988 · Ludhiana, India</p>
            <h1>Sewing machines <em>crafted</em> for perfection.</h1>
            <p className={s.lead}>
              Trusted domestic and industrial sewing machines for tailors, boutiques, factories and export partners across India and global markets.
            </p>
            <div className={s.actions}>
              <Link href="/products" className="btn btn-red">Explore Collection <ArrowIcon width="18" height="18" /></Link>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-outline"><WhatsAppIcon width="20" height="20" /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <AboutSection />

      {/* PRODUCT RANGE */}
      <section className="section">
        <div className="container">
          <SectionHead label="Product Range" title="Machines for <em>every need</em>"
            text="From refined domestic models to industrial workhorses and genuine spares — explore the RMI range." />
          <div className={s.range}>
            {RANGE.map((r, i) => (
              <Reveal key={r.title} delay={i * 100}>
                <Link href="/products" className={s.rangeCard}>
                  <div className={s.rangeImg}>
                    <img src={r.image} alt={r.title} loading="lazy" />
                  </div>
                  <h3>{r.title}</h3>
                  <p>{r.text}</p>
                  <span className={s.rangeLink}>Explore <ArrowIcon width="16" height="16" /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="section section-soft">
        <div className="container">
          <SectionHead label="Featured Machines" title="Our <em>best-loved</em> models"
            text="Tap any machine to see details and enquire instantly on WhatsApp." />
          <ProductGrid limit={6} showFilters={false} />
          <div className="center"><Link href="/products" className="btn btn-red">View Full Collection <ArrowIcon width="18" height="18" /></Link></div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section">
        <div className="container">
          <SectionHead label="Gallery" title="A closer <em>look</em>" text="Explore the machines built for domestic and industrial stitching." />
          <GalleryGrid limit={6} />
          <div className="center"><Link href="/gallery" className="btn btn-outline">Open Full Gallery <ArrowIcon width="18" height="18" /></Link></div>
        </div>
      </section>

      <WhyUs />
      <CtaStrip />
    </>
  );
}
