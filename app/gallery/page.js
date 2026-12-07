import PageBanner from "@/components/PageBanner";
import GalleryGrid from "@/components/GalleryGrid";
import CtaStrip from "@/components/CtaStrip";

export const metadata = { title: "Gallery", description: "Photo gallery of RMI domestic and industrial sewing machines." };

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" bg="/images/gallery_bg.png" />
      <section className="section">
        <div className="container"><GalleryGrid /></div>
      </section>
      <CtaStrip />
    </>
  );
}
