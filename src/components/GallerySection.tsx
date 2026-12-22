/**
 * Gallery Section — One in a Miller Events
 * Design: Clean responsive grid — 1 col mobile, 2 col tablet, 3 col desktop
 * Lightbox on click, hover zoom effect, photographer attribution
 */

import { useEffect, useRef, useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

const galleryImages = [
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/b9c96d79-ebae-496f-bb25-8bcee8224708_compressed_752229923_2203957590459444_1731859063930493016_n.webp",
    alt: "Indoor wedding ceremony with guests in a beautiful barn venue",
    photographer: "Christina Fenner Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/c86560c8-3e73-4d37-ba3e-a46bd841eac5_compressed_752550935_2287225302095620_4729298973690200189_n.webp",
    alt: "Bride and groom sharing a kiss by the lakeside ceremony arch",
    photographer: "Christina Fenner Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/2e10e594-7ba5-403c-905a-e3f43708522f_compressed_749981273_1556605466262678_4991256400506743138_n.webp",
    alt: "Sparkler send-off celebration outside a charming barn venue",
    photographer: "Christina Fenner Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/ee83b4d4-b5cf-4f96-891d-ad0a16713ea8_compressed_749143077_895571266431268_8598881989085208727_n.webp",
    alt: "Bride and groom kissing in front of a grand historic building",
    photographer: "Dori Fitzpatrick Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/879fdfcb-63c7-44be-bdce-5d7555a83b18_compressed_752507971_1031976415886680_583851618405233785_n.webp",
    alt: "Candid bridal party portrait with artistic motion blur effect",
    photographer: "Dori Fitzpatrick Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/b0d06eba-ebb1-4016-8df0-6e928f4a9e1f_compressed_Screenshot-2026-07-21-at-6.10.55PM.webp",
    alt: "Groom dipping bride during their romantic first dance on a sparkling dance floor",
    photographer: "Jason Hupe Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/cb33088e-d4d7-4736-b4ed-e604afa683e4_compressed_752150678_834939759702473_771650176988854589_n.webp",
    alt: "Bride and groom cutting their wedding cake surrounded by beautifully arranged cupcakes",
    photographer: "Emily Murphy Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/919ccffb-63b4-4ab1-aa94-344e670c7ee5_compressed_753772707_1580556363422859_8461420719807804307_n.webp",
    alt: "Bride in lace wedding gown seated on a vintage velvet couch with groom standing behind in a forest setting",
    photographer: "Julia Kia Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/bdd37e2a-d06f-423f-8265-f9f6dd1309a2_compressed_IMG_9342.webp",
    alt: "Rustic cupcake dessert display with assorted flavors arranged on a wooden table at a wedding reception",
    photographer: "Julia Kia Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/f54149d8-2b3c-4832-8900-a72cd56eb363_compressed_IMG_9343.webp",
    alt: "Elegant tent wedding reception with long table settings, green runner, gold candlesticks, and white chairs",
    photographer: "Julia Kia Photography",
  },
  {
    src: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/da7f69f0-9449-4d1c-b051-866bd2e83335_compressed_750550387_2792692514445830_5264774640035691480_n.webp",
    alt: "Bride and groom sharing a kiss on a wooden dock beside a rustic lakeside lodge with mountain backdrop",
    photographer: "Ernst & Co Photography",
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
              setTimeout(() => el.classList.add("visible"), i * 120);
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
      if (e.key === "ArrowRight")
        setLightboxIndex((i) => (i! + 1) % galleryImages.length);
      if (e.key === "ArrowLeft")
        setLightboxIndex(
          (i) => (i! - 1 + galleryImages.length) % galleryImages.length
        );
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  return (
    <>
      <section
        id="gallery"
        ref={sectionRef}
        className="relative py-20 lg:py-36 overflow-hidden"
        style={{ background: "#FAF6F0" }}
      >
        <div className="container">
          {/* Section Header */}
          <div className="text-center mb-12 lg:mb-16">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">Our Portfolio</p>
              <span className="sunburst-line" />
            </div>
            <h2
              className="reveal font-display leading-tight mb-4"
              style={{
                fontSize: "clamp(32px, 4vw, 56px)",
                fontWeight: 400,
                color: "#2C2416",
              }}
            >
              Moments We{"'"}ve{" "}
              <em style={{ fontStyle: "italic", color: "#B8833A" }}>
                Had the Honor to Create
              </em>
            </h2>
            <p
              className="reveal font-body max-w-lg mx-auto leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Each celebration is a reflection of the couple — their love story,
              their aesthetic, their joy. Here{"'"}s a glimpse of the magic we{"'"}ve
              been trusted to create.
            </p>
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {galleryImages.map((image, index) => (
              <div
                key={index}
                className="reveal gallery-item cursor-pointer"
                onClick={() => setLightboxIndex(index)}
              >
                {/* Image */}
                <div className="w-full h-[280px] sm:h-[320px] lg:h-[360px] overflow-hidden relative group">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle hover overlay */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(44,36,22,0.5) 0%, transparent 60%)",
                    }}
                  >
                    <p
                      className="font-body text-white text-sm leading-snug"
                      style={{ fontWeight: 300 }}
                    >
                      {image.alt}
                    </p>
                  </div>
                </div>

                {/* Photographer Attribution */}
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-5 h-5 flex items-center justify-center">
                    <Camera size={14} style={{ color: "#B8833A" }} />
                  </div>
                  <span
                    className="font-body text-xs"
                    style={{ color: "#7A6A55" }}
                  >
                    {image.photographer}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="reveal text-center mt-12 lg:mt-16">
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
          style={{ background: "rgba(44, 36, 22, 0.96)" }}
          onClick={() => setLightboxIndex(null)}
        >
          <button
            className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors p-2"
            onClick={() => setLightboxIndex(null)}
          >
            <X size={26} />
          </button>
          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (i) =>
                  (i! - 1 + galleryImages.length) % galleryImages.length
              );
            }}
          >
            <ChevronLeft size={30} />
          </button>
          <img
            src={galleryImages[lightboxIndex].src}
            alt={galleryImages[lightboxIndex].alt}
            className="max-w-[92vw] max-h-[78vh] object-contain"
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: "0 24px 80px rgba(0,0,0,0.5)" }}
          />
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 hover:text-white transition-colors p-2"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex(
                (i) => (i! + 1) % galleryImages.length
              );
            }}
          >
            <ChevronRight size={30} />
          </button>

          {/* Lightbox Caption with Attribution */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-center max-w-md px-4">
            <p className="font-body text-white/70 text-sm mb-1">
              {galleryImages[lightboxIndex].alt}
            </p>
            <div className="flex items-center justify-center gap-2">
              <Camera size={12} style={{ color: "#B8833A" }} />
              <span
                className="font-body text-xs"
                style={{ color: "rgba(184, 131, 58, 0.8)" }}
              >
                {galleryImages[lightboxIndex].photographer}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}