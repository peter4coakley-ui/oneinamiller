import { useEffect } from "react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { useSeo } from "@/hooks/useSeo";

const linkStyle = {
  color: "#B8833A",
  textDecoration: "underline",
  textUnderlineOffset: "3px",
};

export default function WeddingPlannerCostUpstateNYPost() {
  useSeo({
    title: "Wedding Planner Cost in Upstate NY: 2026 Pricing Guide",
    description:
      "How much does a wedding planner cost in Upstate NY? Certified planner Chelsea Miller breaks down 2026 pricing for full-service and day-of coordination.",
    path: "/blog/wedding-planner-cost-upstate-ny",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How Much Does a Wedding Planner Cost in Upstate NY in 2026?",
      description:
        "How much does a wedding planner cost in Upstate NY? Certified planner Chelsea Miller breaks down 2026 pricing for full-service and day-of coordination.",
      datePublished: "2026-08-15",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
    };

    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "blogposting-jsonld";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);

    return () => {
      const el = document.getElementById("blogposting-jsonld");
      if (el) el.remove();
    };
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "#FAF6F0" }}>
      <Navigation />

      {/* Article header */}
      <section style={{ paddingTop: "140px", paddingBottom: "48px", background: "#FAF6F0" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <div className="flex items-center gap-3 mb-5">
            <Link
              to="/blog"
              className="font-body text-xs tracking-widest uppercase"
              style={{ color: "#B8833A" }}
            >
              ← Back to Blog
            </Link>
          </div>

          <p className="section-label mb-4">Wedding Planning Tips</p>

          <h1
            className="font-display leading-tight mb-6"
            style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, color: "#2C2416", lineHeight: 1.15 }}
          >
            How Much Does a Wedding Planner Cost in Upstate NY in 2026?
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              August 15, 2026
            </p>
          </div>

          <div className="w-16 h-px mt-6 mb-2" style={{ background: "#B8833A" }} />
        </div>
      </section>

      {/* Article body */}
      <article style={{ background: "#FAF6F0", paddingBottom: "72px" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <div className="space-y-6">
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're planning a wedding in Upstate New York, one question probably keeps circling your mind: how much
              does a wedding planner actually cost? It's a fair question — and an important one for your budget. The
              honest answer is that <strong>wedding planner cost Upstate NY</strong> varies based on the level of support
              you want, the size of your celebration, and how far your venue is from home base. Here's a clear, no-fluff
              breakdown of what to expect in 2026.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Does a Wedding Planner Actually Do?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A wedding planner is far more than a day-of helper. Depending on the package you choose, your planner
              handles everything from vendor research and budget building to design direction, timeline creation, and
              on-the-ground coordination. Think of them as your project manager, creative guide, and problem-solver —
              all rolled into one calm, organized professional.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The goal is simple: take the overwhelming logistics off your plate so you can actually enjoy being engaged.
              Instead of juggling a dozen vendor contracts and a growing to-do list, you get to focus on what matters —
              your partner, your family, and the celebration you've been dreaming of.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Full-Service Planning vs Day-of Coordination
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Before you can price things out, it helps to understand the two most common levels of support.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Full-service planning
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is end-to-end guidance — from the moment you say "yes" through the final send-off. A full-service
              planner helps you select and manage vendors, build and track your budget, shape your design vision, and
              run the entire wedding weekend. It's the best fit for couples who want a true partner handling the heavy
              lifting.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Day-of coordination
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              For couples who love planning but want an expert to execute the day, day-of coordination steps in during
              the final weeks to finalize timelines, confirm vendors, and manage every moving part on the wedding day
              itself. You've done the planning; we make sure it unfolds seamlessly.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Typical Price Ranges in Upstate NY and the North Country
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Across Upstate New York — including the North Country — wedding planning services generally fall into a
              few broad ranges. Day-of coordination often starts in the low hundreds, while full-service planning runs
              significantly higher because it spans months of dedicated support. Many planners offer mid-tier, partial,
              or month-of options that bridge the gap.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Rather than fixate on a single number, think about the value: a planner's vendor connections, negotiation
              power, and day-of expertise frequently save couples both money and stress. Our own packages are designed
              to give you clear, upfront pricing so there are no surprises — take a look at our{" "}
              <Link to="/#services" style={linkStyle}>services</Link> for the specifics.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Factors Affect the Cost?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A handful of factors move the price up or down. Understanding them will help you plan realistically.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Guest count
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              More guests usually means more vendors, more moving parts, and more logistics to coordinate. A 250-person
              celebration simply demands more hands than an intimate 60-guest gathering.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Venue distance
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Travel can be a real factor, especially in a region as spread out as Upstate NY. A venue close to your
              planner's base is simpler to manage than one hours away. Most planners account for travel in their
              proposal so you always know the full picture up front.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Complexity
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A multi-day wedding weekend with a rehearsal dinner, welcome party, and farewell brunch is more involved
              than a single ceremony and reception. The more events and details, the more planning effort is required.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Why Hiring a Certified Wedding Planner Matters
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Not all planners are created equal. A certified planner has invested in formal training and adheres to
              professional standards — which translates directly to a smoother experience for you. At One in a Miller
              Events, founder Chelsea Miller is a proud member of the Wedding Planner Society, the world's largest
              certified membership for wedding planners.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              That certification means you're working with someone committed to ongoing education, ethical practices,
              and genuine expertise. It's peace of mind that your biggest day is in capable, trustworthy hands. You can
              learn more about Chelsea and our team on our{" "}
              <Link to="/#about" style={linkStyle}>About page</Link>.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Book a Consultation
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The best way to get an accurate quote for your specific wedding is to simply reach out. Every couple's day
              is unique, and we'd rather give you a tailored answer than a generic number. We'll learn about your
              vision, your venue, and your priorities — then walk you through the package that fits best.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Curious about how we work before you commit? See our{" "}
              <Link to="/#process" style={linkStyle}>planning process</Link> to understand what working together looks
              like, or{" "}
              <Link to="/#contact" style={linkStyle}>get in touch</Link> to start the conversation. We'd love to help
              bring your North Country wedding to life.
            </p>
          </div>

          {/* FAQ */}
          <div
            className="mt-16 p-8 lg:p-10"
            style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
          >
            <p className="section-label mb-6">Frequently Asked Questions</p>
            <div className="space-y-8">
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is hiring a wedding planner worth it?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For most couples, yes. A planner saves you time, reduces stress, and often recoups their fee through
                  vendor connections and budget expertise. You get to enjoy your engagement instead of drowning in
                  logistics.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  When should we book our planner?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For full-service planning, the earlier the better — ideally right after you're engaged or once you've
                  set a date. For day-of coordination, booking 6 to 12 months ahead is wise to secure your date during
                  peak season.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What areas do you serve?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  We serve couples throughout Upstate NY, with a special focus on the North Country. If your venue is
                  outside our immediate area, just ask — we're happy to discuss travel arrangements and arranged areas.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do you offer partial or month-of planning?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Yes! Beyond full-service and day-of coordination, we offer coaching and timeline creation sessions for
                  couples who want flexible, personalized guidance. Reach out and we'll match you with the right level
                  of support.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to plan your Upstate NY wedding?
            </p>
            <Link to="/#contact" className="btn-gold">
              Book a Consultation
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}