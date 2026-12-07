import PageBanner from "@/components/PageBanner";
import ProductGrid from "@/components/ProductGrid";
import CtaStrip from "@/components/CtaStrip";
import { waLink } from "@/data/site";
import { WhatsAppIcon } from "@/components/Icons";
import s from "./products.module.css";

export const metadata = {
  title: "The Collection",
  description: "Domestic, tailor and industrial sewing machines by RMI: Tailor Super, Super Deluxe, Dezire, TA-1103 K, Zig-Zag 130 K, Bag Closer.",
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner title="The Collection" bg="/images/collection_bg.png" />
      <section className="section">
        <div className="container">
          <ProductGrid />
          <div className={s.help}>
            <div>
              <h3>Can’t find the model you need?</h3>
              <p>We also supply overlock, umbrella-stitching machines, spare parts, tables and hand tools. Tell us what you need.</p>
            </div>
            <a className="btn btn-red" href={waLink("Hello RMI, I am looking for a machine / part that I could not find on the website.")} target="_blank" rel="noopener noreferrer">
              <WhatsAppIcon width="18" height="18" /> Ask on WhatsApp
            </a>
          </div>
        </div>
      </section>
      <CtaStrip />
    </>
  );
}
