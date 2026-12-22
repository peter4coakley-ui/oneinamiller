/**
 * About Section — One in a Miller Events
 * Design: Asymmetric layout — portrait left, text right
 * Mobile: stacked, full-width, generous spacing
 * Headshot: placeholder block until real photo provided
 */

import { useEffect, useRef } from "react";
import { CheckCircle } from "lucide-react";

const highlights = [
  "Owner & Lead Wedding Planner",
  "Full-service & day-of coordination",
  "Serving Upstate NY & beyond",
  "Passionate about personal details",
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => {
                el.classList.add("visible");
              }, i * 120);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden py-20 lg:py-36"
      style={{ background: "#FAF6F0" }}
    >
      {/* Watercolor blob decorations */}
      <div
        className="absolute -top-20 -left-20 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(196, 175, 160, 0.18) 0%, transparent 70%)",
          transform: "rotate(-15deg)",
        }}
      />
      <div
        className="absolute -bottom-10 right-0 w-80 h-80 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(184, 131, 58, 0.08) 0%, transparent 70%)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
        }}
      />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: Headshot + Certification */}
          <div className="reveal relative order-2 lg:order-1 lg:sticky lg:top-32">
            <div
              className="relative overflow-hidden"
              style={{ borderRadius: "2px" }}
            >
              {/* Actual headshot image */}
              <div
                className="w-full overflow-hidden flex items-center justify-center"
                style={{
                  background: "rgba(196, 175, 160, 0.12)",
                  minHeight: "320px",
                  maxHeight: "520px",
                }}
              >
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/592da53a-f8f0-4916-9ba9-b345e64db572_compressed_751516552_1419597079989123_8365958029090040900_n.webp"
                  alt="Chelsea Miller — Lead Wedding Planner, One in a Miller Events"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Gold frame accent */}
              <div
                className="absolute -bottom-3 -right-3 w-full h-full border pointer-events-none hidden sm:block"
                style={{ borderColor: "rgba(184, 131, 58, 0.25)" }}
              />
            </div>

            {/* Floating credential badge */}
            <div
              className="absolute -bottom-5 left-4 sm:left-8 bg-white py-3 px-5 shadow-lg"
              style={{ borderLeft: "3px solid #B8833A" }}
            >
              <p className="font-body text-xs tracking-widest uppercase text-gold mb-0.5">
                Certified
              </p>
              <p className="font-display text-lg font-medium" style={{ color: "#2C2416" }}>
                Wedding Planner
              </p>
              <p className="font-body text-xs text-gray-500 mt-0.5">North Country, NY</p>
            </div>
          </div>

          {/* Right: Text Content */}
          <div className="order-1 lg:order-2 lg:pl-4 pt-2 lg:pt-0">
            <div className="reveal">
              <p className="section-label mb-4">Meet Your Planner</p>
              <hr
                className="w-16 mb-8"
                style={{ marginLeft: 0, background: "#B8833A", height: "1px", border: "none" }}
              />
            </div>

            <h2
              className="reveal font-display leading-tight mb-6"
              style={{
                fontSize: "clamp(32px, 5vw, 52px)",
                fontWeight: 400,
                color: "#2C2416",
                lineHeight: 1.15,
              }}
            >
              Hi, I'm <em style={{ fontStyle: "italic", color: "#B8833A" }}>Chelsea!</em>
            </h2>

            <div className="reveal space-y-5 mb-8">
              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                I'm the Owner and Wedding Planner behind One in a Miller Events, and
                I truly believe that every love story deserves a wedding day that feels
                uniquely and authentically you.
              </p>

              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                My journey into wedding planning began in 2023 while I was planning my
                own wedding. I fell in love with every part of the process — from dreaming
                up the details to watching everything come together — and I quickly realized
                that I wanted to help other couples experience that same excitement and joy.
                What started with planning my own special day turned into a passion for
                helping couples bring their wedding day dreams to life.
              </p>

              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                One of my favorite parts of being a wedding planner is getting to know
                my couples for exactly who they are. I love hearing your story, learning
                about your relationship, and discovering all the little details and desires
                you have for your big day. The more I get to know you, the better I can
                put everything into perspective and offer ideas, inspiration, and thoughtful
                touches that I think you'll truly love.
              </p>

              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                My favorite moment of a wedding day is the bridal entrance. There's
                something almost calming about standing back, taking in the moment, and
                creating that awe-inspiring feeling as the doors open and the bride begins
                her walk down the aisle toward the person she loves. It's such a beautiful,
                emotional moment — and being able to help create that experience is something
                I will never take for granted.
              </p>

              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                I'm here to help make your wedding day feel effortless, meaningful, and
                completely you. From the big picture to the smallest details, I'm honored to
                be part of your love story and can't wait to learn all about the day you've
                been dreaming of!
              </p>

              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                When I'm not planning beautiful celebrations, you can usually find me
                spending time with my wonderful husband and our beautiful little girl.
                Family and friends mean the world to me, and I love making memories with
                the people I love most. I'm a big fan of summer and fall, enjoy going for
                walks, and appreciate all the little moments that make life special.
              </p>
            </div>

            <p
              className="reveal font-body leading-relaxed mb-8 italic"
              style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
            >
              From full-service planning to day-of coordination, One in a Miller Events
              provides services and support to our clients throughout Upstate NY and
              other arranged areas of NY.
            </p>

            {/* Highlights */}
            <ul className="reveal space-y-3 mb-10">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle
                    size={16}
                    style={{ color: "#B8833A", flexShrink: 0 }}
                  />
                  <span
                    className="font-body text-sm"
                    style={{ color: "#2C2416", letterSpacing: "0.02em" }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <div className="reveal">
              <button
                onClick={() => {
                  const el = document.querySelector("#contact");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="btn-gold"
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}