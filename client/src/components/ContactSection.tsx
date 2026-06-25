/**
 * Contact Section — One in a Miller Events
 * Design: Two-column layout — ceremony arch image left, form right
 * Warm cream background, gold accents
 */

import { useEffect, useRef, useState } from "react";
import { Mail, Instagram, Facebook, Send, CheckCircle } from "lucide-react";

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    eventDate: "",
    eventType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 100);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => setSubmitted(true), 500);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 lg:py-36 overflow-hidden"
      style={{ background: "#F2EBE0" }}
    >
      {/* Top rule */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.3), transparent)" }}
      />

      <div className="container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left: Image + Contact Info */}
          <div>
            <div className="reveal mb-10">
              <p className="section-label mb-4">Get in Touch</p>
              <hr className="w-16 mb-6" style={{ border: "none", height: "1px", background: "#B8833A" }} />
              <h2
                className="font-display leading-tight mb-4"
                style={{ fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 400, color: "#2C2416" }}
              >
                Let's Start Planning{" "}
                <span style={{ fontStyle: "italic", color: "#B8833A" }}>Your Day</span>
              </h2>
              <p
                className="font-body leading-relaxed"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                Every extraordinary celebration begins with a conversation. Reach out
                and let's talk about your vision — I'd love to hear your story.
              </p>
            </div>

            {/* Ceremony arch image */}
            <div className="reveal relative mb-10 overflow-hidden" style={{ borderRadius: "2px" }}>
              <img
                src="/manus-storage/ceremony_arch_ad7cb91f.jpg"
                alt="Beautiful ceremony arch with florals"
                className="w-full object-cover"
                style={{ height: "360px", objectPosition: "center top" }}
              />
            </div>

            {/* Contact Details */}
            <div className="reveal space-y-4">
              <a
                href="mailto:Chelsea@oneinamillerevents.com"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 transition-all duration-200 group-hover:bg-gold"
                  style={{ border: "1px solid #B8833A" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "#B8833A";
                    (e.currentTarget as HTMLDivElement).querySelector("svg")!.style.color = "#FAF6F0";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "transparent";
                    (e.currentTarget as HTMLDivElement).querySelector("svg")!.style.color = "#B8833A";
                  }}
                >
                  <Mail size={16} style={{ color: "#B8833A" }} />
                </div>
                <div>
                  <p className="font-body text-xs tracking-widest uppercase" style={{ color: "#B8833A" }}>Email</p>
                  <p className="font-body text-sm" style={{ color: "#2C2416" }}>
                    Chelsea@oneinamillerevents.com
                  </p>
                </div>
              </a>

              <a
                href="https://www.facebook.com/people/One-in-a-Miller-Events/100090509880860"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div
                  className="w-10 h-10 flex items-center justify-center flex-shrink-0 transition-all duration-200"
                  style={{ border: "1px solid #B8833A" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "#B8833A";
                    (e.currentTarget as HTMLDivElement).querySelector("svg")!.style.color = "#FAF6F0";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.background = "transparent";
                    (e.currentTarget as HTMLDivElement).querySelector("svg")!.style.color = "#B8833A";
                  }}
                >
                  <Facebook size={16} style={{ color: "#B8833A" }} />
                </div>
                <div>
                  <p className="font-body text-xs tracking-widest uppercase" style={{ color: "#B8833A" }}>Facebook</p>
                  <p className="font-body text-sm" style={{ color: "#2C2416" }}>One in a Miller Events</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="reveal">
            <div
              className="p-6 sm:p-10 bg-white"
              style={{
                border: "1px solid rgba(184, 131, 58, 0.15)",
                boxShadow: "0 4px 40px rgba(44, 36, 22, 0.06)",
              }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <CheckCircle
                    size={48}
                    style={{ color: "#B8833A", margin: "0 auto 16px" }}
                  />
                  <h3
                    className="font-display text-2xl font-medium mb-3"
                    style={{ color: "#2C2416" }}
                  >
                    Message Received!
                  </h3>
                  <p
                    className="font-body leading-relaxed"
                    style={{ color: "#5C4A30", fontWeight: 300 }}
                  >
                    Thank you for reaching out. Chelsea will be in touch within
                    24–48 hours to begin planning your extraordinary day.
                  </p>
                </div>
              ) : (
                <>
                  <h3
                    className="font-display text-2xl font-medium mb-2"
                    style={{ color: "#2C2416" }}
                  >
                    Tell Me About Your Day
                  </h3>
                  <p
                    className="font-body text-sm mb-8"
                    style={{ color: "#7A6A55", fontWeight: 300 }}
                  >
                    Fill in the details below and I'll be in touch shortly.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          className="font-body text-xs tracking-widest uppercase block mb-2"
                          style={{ color: "#7A6A55" }}
                        >
                          Your Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                          style={{
                            background: "#FAF6F0",
                            border: "1px solid rgba(184, 131, 58, 0.2)",
                            color: "#2C2416",
                          }}
                          onFocus={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor = "#B8833A";
                          }}
                          onBlur={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(184, 131, 58, 0.2)";
                          }}
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label
                          className="font-body text-xs tracking-widest uppercase block mb-2"
                          style={{ color: "#7A6A55" }}
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                          style={{
                            background: "#FAF6F0",
                            border: "1px solid rgba(184, 131, 58, 0.2)",
                            color: "#2C2416",
                          }}
                          onFocus={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor = "#B8833A";
                          }}
                          onBlur={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(184, 131, 58, 0.2)";
                          }}
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          className="font-body text-xs tracking-widest uppercase block mb-2"
                          style={{ color: "#7A6A55" }}
                        >
                          Event Date
                        </label>
                        <input
                          type="date"
                          name="eventDate"
                          value={formData.eventDate}
                          onChange={handleChange}
                          className="w-full px-4 py-3 font-body text-sm outline-none transition-all duration-200"
                          style={{
                            background: "#FAF6F0",
                            border: "1px solid rgba(184, 131, 58, 0.2)",
                            color: "#2C2416",
                          }}
                          onFocus={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor = "#B8833A";
                          }}
                          onBlur={(e) => {
                            (e.currentTarget as HTMLInputElement).style.borderColor = "rgba(184, 131, 58, 0.2)";
                          }}
                        />
                      </div>
                      <div>
                        <label
                          className="font-body text-xs tracking-widest uppercase block mb-2"
                          style={{ color: "#7A6A55" }}
                        >
                          Event Type
                        </label>
                        <select
                          name="eventType"
                          value={formData.eventType}
                          onChange={handleChange}
                          className="w-full px-4 py-3 font-body text-sm outline-none transition-all duration-200 appearance-none"
                          style={{
                            background: "#FAF6F0",
                            border: "1px solid rgba(184, 131, 58, 0.2)",
                            color: formData.eventType ? "#2C2416" : "#9A8A75",
                          }}
                          onFocus={(e) => {
                            (e.currentTarget as HTMLSelectElement).style.borderColor = "#B8833A";
                          }}
                          onBlur={(e) => {
                            (e.currentTarget as HTMLSelectElement).style.borderColor = "rgba(184, 131, 58, 0.2)";
                          }}
                        >
                          <option value="">Select type</option>
                          <option value="wedding">Wedding</option>
                          <option value="engagement">Engagement Party</option>
                          <option value="corporate">Corporate Event</option>
                          <option value="birthday">Birthday Celebration</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        className="font-body text-xs tracking-widest uppercase block mb-2"
                        style={{ color: "#7A6A55" }}
                      >
                        Tell Me Your Vision *
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 font-body text-sm outline-none transition-all duration-200 resize-none"
                        style={{
                          background: "#FAF6F0",
                          border: "1px solid rgba(184, 131, 58, 0.2)",
                          color: "#2C2416",
                        }}
                        onFocus={(e) => {
                          (e.currentTarget as HTMLTextAreaElement).style.borderColor = "#B8833A";
                        }}
                        onBlur={(e) => {
                          (e.currentTarget as HTMLTextAreaElement).style.borderColor = "rgba(184, 131, 58, 0.2)";
                        }}
                        placeholder="Share your dream — the vibe, the venue, the details that matter most to you..."
                      />
                    </div>

                    <button type="submit" className="btn-gold w-full justify-center gap-3">
                      <Send size={14} />
                      Send My Inquiry
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
