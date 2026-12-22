/**
 * Testimonials Section — One in a Miller Events
 * Design: Cream background, large quote marks, elegant serif quotes
 * Auto-rotating carousel with manual navigation
 */

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "We recently had the pleasure of working with Chelsea with One in a Miller Events! I messaged her one day in a panic, feeling overwhelmed with all the details of planning a wedding in just 6 months time! She was EXACTLY WHAT I NEEDED! She was like the glue that pulled everything together and made all of our visions come to life! She thought of things that I never would have. She made our day run so flawlessly and took all of the stress off us so we could enjoy every minute of our wedding day! We are forever grateful to have Chelsea be such a huge part of our day!",
    author: "Sarah Martin (Barr)",
    event: "Facebook Review",
    stars: 5,
  },
  {
    quote:
      "Chelsea was fantastic. As mother of the bride she was just as helpful to me as she was to the bride and groom. She was super helpful getting us access to the venue ahead of time, as this was on location and we brought stuff that needed to be dropped off. She was so calm, organized, relaxed and professional. It made all of us able to enjoy the festivities. She and Josh work hand in hand and we all were grateful for all they did.",
    author: "Jay Emanuelli",
    event: "Mother of the Bride, Facebook Review",
    stars: 5,
  },
  {
    quote:
      "Chelsea provided us with month-of coordination for our wedding and she was such a huge help! Her meetings got us thinking about things we'd never even considered, and she helped us with making a timeline, music list, and rehearsal diagram. She ran the rehearsal perfectly and made sure people understood what was happening. Day-of, she and Josh were everywhere and handled EVERYTHING. It was amazing. Her emergency kit was a life-saver too! Chelsea has the perfect personality to make sure a wedding is a great time while also handling anything that may come up.",
    author: "Jessica Emanuelli",
    event: "Bride, Facebook Review",
    stars: 5,
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [animating, setAnimating] = useState(false);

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
    const interval = setInterval(() => {
      goNext();
    }, 6000);
    return () => clearInterval(interval);
  }, [activeIndex]);

  const goNext = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex((i) => (i + 1) % testimonials.length);
      setAnimating(false);
    }, 300);
  };

  const goPrev = () => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActiveIndex((i) => (i - 1 + testimonials.length) % testimonials.length);
      setAnimating(false);
    }, 300);
  };

  const current = testimonials[activeIndex];

  return (
    <section
      ref={sectionRef}
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: "#FAF6F0" }}
    >
      {/* Decorative large quote mark */}
      <div
        className="absolute top-16 left-1/2 -translate-x-1/2 font-display text-[200px] leading-none pointer-events-none select-none"
        style={{ color: "rgba(184, 131, 58, 0.06)", fontWeight: 400 }}
      >
        "
      </div>

      {/* Watercolor blob */}
      <div
        className="absolute bottom-0 left-0 w-72 h-72 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(196, 175, 160, 0.15) 0%, transparent 70%)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-4 mb-4">
            <span className="sunburst-line" />
            <p className="section-label">Kind Words</p>
            <span className="sunburst-line" />
          </div>
          <h2
            className="reveal font-display leading-tight"
            style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "#2C2416" }}
          >
            What Our Couples{" "}
            <span style={{ fontStyle: "italic", color: "#B8833A" }}>Say</span>
          </h2>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-3xl mx-auto text-center">
          {/* Stars */}
          <div
            className="reveal flex justify-center gap-1 mb-8"
            style={{ opacity: animating ? 0 : 1, transition: "opacity 0.3s ease" }}
          >
            {Array.from({ length: current.stars }).map((_, i) => (
              <Star key={i} size={16} fill="#B8833A" stroke="none" />
            ))}
          </div>

          {/* Quote */}
          <blockquote
            className="reveal font-display text-xl lg:text-2xl leading-relaxed mb-8 italic"
            style={{
              color: "#2C2416",
              fontWeight: 300,
              opacity: animating ? 0 : 1,
              transform: animating ? "translateY(10px)" : "translateY(0)",
              transition: "all 0.3s ease",
            }}
          >
            "{current.quote}"
          </blockquote>

          {/* Author */}
          <div
            className="reveal"
            style={{
              opacity: animating ? 0 : 1,
              transition: "opacity 0.3s ease",
            }}
          >
            <div
              className="w-10 h-px mx-auto mb-4"
              style={{ background: "#B8833A" }}
            />
            <p
              className="font-body font-medium text-sm tracking-wide"
              style={{ color: "#2C2416" }}
            >
              {current.author}
            </p>
            <p
              className="font-body text-xs mt-1"
              style={{ color: "#B8833A", letterSpacing: "0.1em" }}
            >
              {current.event}
            </p>
          </div>

          {/* Navigation */}
          <div className="reveal flex items-center justify-center gap-6 mt-12">
            <button
              onClick={goPrev}
              className="w-10 h-10 flex items-center justify-center border transition-all duration-200 hover:bg-gold hover:border-gold hover:text-white"
              style={{ borderColor: "#B8833A", color: "#B8833A" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "#B8833A";
                (e.currentTarget as HTMLButtonElement).style.color = "#FAF6F0";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#B8833A";
              }}
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className="transition-all duration-300"
                  style={{
                    width: i === activeIndex ? "24px" : "6px",
                    height: "6px",
                    borderRadius: "3px",
                    background: i === activeIndex ? "#B8833A" : "rgba(184, 131, 58, 0.3)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={goNext}
              className="w-10 h-10 flex items-center justify-center border transition-all duration-200"
              style={{ borderColor: "#B8833A", color: "#B8833A" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "#B8833A";
                (e.currentTarget as HTMLButtonElement).style.color = "#FAF6F0";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                (e.currentTarget as HTMLButtonElement).style.color = "#B8833A";
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
