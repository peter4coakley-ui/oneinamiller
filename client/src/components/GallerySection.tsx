/**
 * Gallery Section — One in a Miller Events
 * Design: Asymmetric masonry-style grid using real event photos + generated images
 * Hover zoom effect, lightbox-style overlay on click
 */

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

const galleryImages = [
  {
    src: "/manus-storage/hero_bg_2037f04d.jpg",
    alt: "Elegant tented wedding reception with golden hour light",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/manus-storage/table_setting_549f0bf4.png",
    alt: "Table setting with frosted acrylic number and floral centerpiece",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/manus-storage/floral_detail_db00a04e.jpg",
    alt: "Lush floral centerpiece with dahlias and ranunculus",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/manus-storage/banquet_table_30ed934c.png",
    alt: "Long farm table with sage green runners and gold candlesticks",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/manus-storage/ceremony_arch_ad7cb91f.jpg",
    alt: "Floral ceremony arch with couple in North Country landscape",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/manus-storage/dessert_table_612716aa.png",
    alt: "Rustic dessert table with cupcake display",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/manus-storage/details_flatlay_c4f185ec.jpg",
    alt: "Luxury wedding stationery flatlay with gold foil details",
    span: "col-span-1 row-span-1",
  },
];

export default function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 80);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") setLightboxIndex((i) => (i! + 1) % galleryImages.length);
      if (e.key === "ArrowLeft") setLightboxIndex((i) => (i! - 1 + galleryImages.length) % galleryImages.length);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative py-28 lg:py-36 overflow-hidden"
        style={{ background: "#FAF6F0" }}
      >
        <div className="container">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">Our Portfolio</p>
              <span className="sunburst-line" />
            </div>
            <h2
              className="reveal font-display leading-tight mb-4"
              style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "#2C2416" }}
            >
              Moments We've{" "}
              <em style={{ fontStyle: "italic", color: "#B8833A" }}>Had the Honor to Create</em>
            </h2>
            <p
              className="reveal font-body max-w-lg mx-auto leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Each celebration is a reflection of the couple — their love story, their
              aesthetic, their joy. Here's a glimpse of the magic we've been trusted to create.
            </p>
          </div>

          {/* Gallery Grid */}
          <div
            className="grid grid-cols-3 gap-3 md:gap-4"
            style={{ gridAutoRows: "220px" }}
          >
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className={`reveal gallery-item ${image.span} cursor-pointer`}
                onClick={() => setLightboxIndex(index)}
              >
                <div className="w-full h-full overflow-hidden relative group">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700"
                  />
                  {/* Hover overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                    style={{ background: "linear-gradient(to top, rgba(44,36,22,0.6) 0%, transparent 60%)" }}
                  >
                    <p
                      className="font-body text-white text-sm leading-snug"
                      style={{ fontWeight: 300, letterSpacing: "0.02em" }}
                    >
                      {image.alt}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="reveal text-center mt-16">
            <a
              href="https://www.facebook.com/people/One-in-a-Miller-Events/100090509880860"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold"
            >
              See More on Facebook
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "rgba(44, 36, 22, 0.95)" }}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            onClick={() => setLightboxIndex(null)}
          >
            <X size={28} />
          </button>
          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i! - 1 + galleryImages.length) % galleryImages.length);
            }}
          >
            <ChevronLeft size={32} />
          </button>
          <img
            src={galleryImages[lightboxIndex].src}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-[90vw] max-h-[85vh] object-contain"
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.5)" }}
          />
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((i) => (i! + 1) % galleryImages.length);
            }}
          >
            <ChevronRight size={32} />
          </button>
          <p
            className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 font-body text-sm text-center max-w-md"
          >
            {galleryImages[lightboxIndex].alt}
          </p>
        </div>
      )}
    </>
  );
}
