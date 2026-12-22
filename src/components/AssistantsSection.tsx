/**
 * Assistants Section — One in a Miller Events
 * Design: Team grid with portrait cards, warm cream background
 * Expandable as more assistants are added
 */

import { useEffect, useRef } from "react";

const assistants = [
  {
    name: "Josh",
    role: "Wedding Assistant / Co-Owner",
    image: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/e5c5c1ad-f487-4078-9880-4c6d6e714139_compressed_Screenshot-2026-07-20-at-1.30.45PM.webp",
    bio: "My husband and the push behind starting my business! He is also the guy who has built our arbors and puts them together when rented for the day. He pays close attention to all the details at weddings, which is key!",
  },
  {
    name: "Victoria",
    role: "Wedding Assistant",
    image: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/e38169a3-f3ac-4add-b4f6-ea0d02208481_compressed_Screenshot-2026-07-20-at-1.57.10PM.webp",
    bio: "My great friend and a Venue Coordinator as well! She thinks of all the fine details to help the day run smooth. Her organization and event coordination help so much during our busy wedding weekends.",
  },
  {
    name: "Amber",
    role: "Wedding Assistant",
    image: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/409a01cd-a608-444b-ad7f-e6c7a5b0e9c5_compressed_Screenshot-2026-07-20-at-1.57.57PM.webp",
    bio: "My cousin who is very trendy. She enjoys seeing everything from start to finish and does all the little things you don't even realize during the big day!",
  },
  {
    name: "Katie",
    role: "Wedding Assistant",
    image: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/73bbc132-c8db-4ff3-ac93-23b29f85f13c_compressed_Screenshot-2026-07-20-at-1.59.33PM.webp",
    bio: "My best friend for many years who has a great eye for decor details. She loves weddings and pops of color. She has such a niche for finding and creating a beautiful space.",
  },
  {
    name: "Meredith",
    role: "Wedding Assistant",
    image: "https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/af1ae4a9-5a20-4536-9f01-c1f19124b0fa_compressed_Screenshot-2026-07-20-at-2.00.18PM.webp",
    bio: "She has a degree in event planning with great experience in customer service. Always thinking of the next local vendor to add to our vendor listings. She is eager and always willing to help or problem solve on the big day.",
  },
];

export default function AssistantsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 150);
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
      id="team"
      ref={sectionRef}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: "#FAF6F0" }}
    >
      {/* Subtle decorative accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.25), transparent)" }}
      />
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.25), transparent)" }}
      />

      {/* Watercolor blob */}
      <div
        className="absolute -top-16 right-0 w-80 h-80 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(196, 175, 160, 0.14) 0%, transparent 70%)",
          borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
        }}
      />

      <div className="container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="reveal flex items-center justify-center gap-4 mb-4">
            <span className="sunburst-line" />
            <p className="section-label">Our People</p>
            <span className="sunburst-line" />
          </div>
          <h2
            className="reveal font-display leading-tight mb-4"
            style={{
              fontSize: "clamp(36px, 4vw, 56px)",
              fontWeight: 400,
              color: "#2C2416",
            }}
          >
            The Team Behind{" "}
            <span style={{ fontStyle: "italic", color: "#B8833A" }}>Your Day</span>
          </h2>
          <p
            className="reveal font-body max-w-xl mx-auto leading-relaxed"
            style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
          >
            Meet the passionate people who make One in a Miller Events come to life —
            dedicated to every detail of your celebration.
          </p>
        </div>

        {/* Assistant Cards — grid expands as more are added */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {assistants.map((assistant) => (
            <div
              key={assistant.name}
              className="reveal group"
            >
              <div
                className="h-full bg-white transition-all duration-400 overflow-hidden"
                style={{
                  border: "1px solid rgba(184, 131, 58, 0.15)",
                  boxShadow: "0 2px 20px rgba(44, 36, 22, 0.04)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(-6px)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 48px rgba(44, 36, 22, 0.12)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(184, 131, 58, 0.4)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
                  (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 20px rgba(44, 36, 22, 0.04)";
                  (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(184, 131, 58, 0.15)";
                }}
              >
                {/* Portrait — shows full image, no cropping */}
                <div
                  className="relative overflow-hidden flex items-center justify-center"
                  style={{
                    background: "rgba(196, 175, 160, 0.12)",
                    minHeight: "260px",
                    maxHeight: "420px",
                  }}
                >
                  <img
                    src={assistant.image}
                    alt={`${assistant.name} — ${assistant.role}`}
                    className="w-full h-full object-contain transition-transform duration-700"
                    style={{ transform: "scale(1)" }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = "scale(1.03)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLImageElement).style.transform = "scale(1)";
                    }}
                  />
                </div>

                {/* Info */}
                <div className="p-7 lg:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-8 h-px"
                      style={{ background: "#B8833A" }}
                    />
                    <p
                      className="font-body text-xs tracking-widest uppercase"
                      style={{ color: "#B8833A", letterSpacing: "0.15em" }}
                    >
                      {assistant.role}
                    </p>
                  </div>

                  <h3
                    className="font-display text-2xl font-medium mb-3"
                    style={{ color: "#2C2416" }}
                  >
                    {assistant.name}
                  </h3>

                  <p
                    className="font-body leading-relaxed"
                    style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                  >
                    {assistant.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}