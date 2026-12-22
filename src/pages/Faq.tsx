import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSeo } from "@/hooks/useSeo";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

type FaqItem = {
  q: string;
  a: string;
};

const faqs: FaqItem[] = [
  {
    q: "How much does a wedding planner cost in New York?",
    a: "Every wedding is different, so my pricing is tailored to the scope of support you actually need — there's no cookie-cutter package. In the North Country and across Upstate NY, full-service planning, month-of coordination, and day-of coordination each sit at a different investment level, and I'll walk you through honest numbers during a free consultation. My goal is always to make professional planning feel accessible for your budget, not to add stress. You can read a fuller breakdown in my wedding planner cost guide on the journal.",
  },
  {
    q: "What does a wedding planner actually do?",
    a: "Think of me as the calm, organized force behind your whole celebration. From the very beginning, I help you set a realistic budget, find and vet venues and vendors, design a cohesive look, and build a timeline that keeps the day flowing beautifully. As your date approaches, I take over the logistics — confirming vendors, managing contracts, running your rehearsal, and directing every detail on the wedding day itself — so you and your family can simply be present and enjoy it. My role is to carry the mental load so you don't have to.",
  },
  {
    q: "Day-of coordination vs full-service planning — which do I need?",
    a: "Day-of coordination is perfect if you've already done the planning and just want a professional to execute it smoothly in the final weeks and on the day itself. Full-service planning is for couples who want a partner from the very start — guidance on budget, design, and vendor selection, plus complete coordination the whole way through. Many couples land somewhere in the middle with month-of coordination, and I love helping you figure out the right fit based on how much time and energy you want to put in.",
  },
  {
    q: "When should I hire a wedding planner?",
    a: "The earlier the better — especially here in the North Country, where the best venues and vendors book up fast during peak season. Ideally we'd start working together nine to twelve months before your date, but I've stepped in with as little as a few months to go and still delivered a beautiful, seamless day. If your wedding is coming up soon and you're feeling stretched, reach out anyway. There's almost always a way I can help.",
  },
  {
    q: "Do you only work in the North Country, NY?",
    a: "My home base and heart are in the North Country, and I know this region — its venues, its seasons, and its wonderfully tight-knit vendor community — better than anyone. That said, I happily serve couples throughout Upstate NY and am glad to coordinate a celebration wherever your story takes you. Local knowledge is one of the biggest advantages of hiring a planner who lives and works where you're getting married.",
  },
  {
    q: "What's the difference between a venue coordinator and a wedding planner?",
    a: "A venue coordinator represents the venue — they make sure the property runs well and their building is cared for. I represent you. I advocate for your vision from every angle, coordinate all your vendors (not just the ones tied to the venue), keep your timeline on track, and handle the hundred little problems that pop up so they never reach you. Having someone whose only job is to look out for your interests changes the entire experience of your day.",
  },
  {
    q: "Can you help us save money on our wedding?",
    a: "Absolutely — smart planning is one of the best ways to protect your budget. I help you prioritize the details that matter most to you, spot the hidden costs before they surprise you, and lean on vendor relationships and off-season or weekday date options that often come with real savings. Investing in planning support frequently pays for itself by preventing expensive mistakes and last-minute scrambling.",
  },
  {
    q: "Do you plan destination weddings and elopements?",
    a: "I do. Whether you're dreaming of an intimate elopement in the Adirondacks, a lakeside celebration, or a destination gathering further afield, I can help you create a day that feels truly yours. The same care, coordination, and calm that come with every One in a Miller Events wedding travel right along with you. Just tell me your vision and we'll build it together.",
  },
  {
    q: "How do we get started working together?",
    a: "It starts with a friendly conversation — no pressure, just an opportunity for us to get to know each other and for you to ask anything on your mind. Reach out to me at Chelsea@oneinamillerevents.com and tell me a little about your celebration and your date. From there, I'll share how I can support you and we'll shape a plan that fits your needs and your budget. I can't wait to hear your story.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useSeo({
    title: "Wedding Planning FAQs | One in a Miller Events",
    description:
      "Answers to the questions North Country and Upstate NY couples ask most — wedding planner cost, what a planner does, day-of vs full-service, and when to hire one.",
    path: "/faq",
  });

  useEffect(() => {
    const existing = document.getElementById("faq-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "faq-jsonld";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById("faq-jsonld");
      if (el) el.remove();
    };
  }, []);

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <div className="min-h-screen" style={{ background: "#FAF6F0" }}>
      <Navigation />

      {/* Header */}
      <section style={{ paddingTop: "140px", paddingBottom: "56px", background: "#FAF6F0" }}>
        <div className="container" style={{ maxWidth: "820px" }}>
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">Good Questions, Answered</p>
              <span className="sunburst-line" />
            </div>
            <h1
              className="font-display leading-tight mb-6"
              style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 400, color: "#2C2416" }}
            >
              Wedding Planning{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>FAQs</span>
            </h1>
            <p
              className="font-body max-w-2xl mx-auto leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}
            >
              The questions couples across the North Country and Upstate NY ask me most — answered honestly,
              in plain language. If yours isn't here, just reach out. I love talking through the details.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ list */}
      <section style={{ background: "#FAF6F0", paddingBottom: "72px" }}>
        <div className="container" style={{ maxWidth: "820px" }}>
          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden transition-all duration-300"
                  style={{
                    background: "#FFFFFF",
                    border: isOpen ? "1px solid rgba(184, 131, 58, 0.4)" : "1px solid rgba(184, 131, 58, 0.15)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggle(index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left p-6 lg:p-7 cursor-pointer"
                  >
                    <h2
                      className="font-display font-medium leading-snug"
                      style={{ fontSize: "clamp(19px, 2.2vw, 24px)", color: "#2C2416" }}
                    >
                      {item.q}
                    </h2>
                    <span
                      className="flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-full transition-transform duration-300"
                      style={{
                        background: "rgba(184, 131, 58, 0.1)",
                        color: "#B8833A",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      <i className="ri-add-line" style={{ fontSize: "18px" }} />
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-in-out"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                    }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="font-body leading-relaxed px-6 lg:px-7 pb-7"
                        style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <div
            className="text-center mt-16 p-10 lg:p-14"
            style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
          >
            <p className="section-label mb-4">Still Curious?</p>
            <p
              className="font-display italic mb-6"
              style={{ fontSize: "clamp(24px, 3vw, 34px)", color: "#2C2416", fontWeight: 400 }}
            >
              Let's start planning your extraordinary day.
            </p>
            <p
              className="font-body leading-relaxed max-w-xl mx-auto mb-8"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Reach out to Chelsea and tell me a little about your celebration — your date, your vision, and
              where you're dreaming of tying the knot. No pressure, just a warm conversation.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:Chelsea@oneinamillerevents.com" className="btn-gold">
                Email Chelsea
              </a>
              <Link to="/#contact" className="btn-outline-gold">
                Visit the Contact Page
              </Link>
            </div>
            <a
              href="mailto:Chelsea@oneinamillerevents.com"
              className="inline-block font-body text-sm mt-6"
              style={{ color: "#B8833A" }}
            >
              Chelsea@oneinamillerevents.com
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}