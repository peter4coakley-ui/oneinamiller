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

export default function DayOfVsFullServicePost() {
  useSeo({
    title: "Day-of Coordinator vs Full-Service Planner: Which Is Right?",
    description:
      "Not sure whether to hire a day-of coordinator or full-service planner? We break down the differences, costs, and which one fits your North Country wedding.",
    path: "/blog/day-of-coordinator-vs-full-service-planner",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline:
        "Day-of Wedding Coordinator vs Full-Service Planner: Which Is Right for You?",
      description:
        "Not sure whether to hire a day-of coordinator or full-service planner? We break down the differences, costs, and which one fits your North Country wedding.",
      datePublished: "2026-08-14",
      author: {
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
            Day-of Wedding Coordinator vs Full-Service Planner: Which Is Right for You?
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              August 14, 2026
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
              One of the most common questions couples ask early in the planning process is whether they should hire a
              day-of coordinator or a full-service planner. Both bring real value to your wedding, but they serve very
              different needs — and understanding the distinction between a day of coordinator vs full service planner
              will help you invest in the right level of support. Here's a clear, honest breakdown to help you decide
              what's best for your North Country celebration.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Does a Day-of Coordinator Do?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A day-of coordinator is the calm, organized professional who steps in close to your wedding to make sure
              everything you've already planned comes together seamlessly. Despite the name, their work rarely begins on
              the wedding morning. Most coordinators start two to four weeks out, reviewing your contracts, confirming
              vendors, and building a detailed timeline.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On the day itself, they manage the schedule, direct the setup, cue the processional, and troubleshoot
              anything unexpected — so you and your family can simply be present. You've done the heavy lifting of
              planning; your coordinator makes sure it all unfolds without a hitch.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Does a Full-Service Planner Do?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A full-service planner is with you from the very beginning — often from the moment you say "yes." They help
              shape your vision, recommend and book vendors, build and track your budget, and guide your design direction
              from the first inspiration board to the final table setting.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Think of a full-service planner as your partner throughout the entire journey. They take the details off
              your plate, saving you countless hours of research and back-and-forth. This option is ideal for busy
              couples, those planning from a distance, or anyone who simply wants an experienced professional leading the
              way.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Key Differences Between the Two
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The core difference comes down to timing and scope. A day-of coordinator protects the execution of a plan
              you've already made, while a full-service planner builds the plan with you from scratch.
            </p>
            <ul className="space-y-4 pl-1">
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>Timeline:</strong> A coordinator joins in the final
                weeks; a planner is involved for months, sometimes a year or more.
              </li>
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>Vendor sourcing:</strong> A planner actively
                recommends and books vendors; a coordinator confirms and coordinates the vendors you've already chosen.
              </li>
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>Design:</strong> A planner drives your aesthetic
                direction; a coordinator executes the design you've settled on.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Decide Which One You Need
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask yourself a few honest questions. Do you enjoy the planning process, or does it overwhelm you? Have you
              already booked your venue and key vendors, or are you starting from square one? Are you local to the North
              Country, or planning from out of state?
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you've done the legwork and just want professional reassurance in the home stretch, a day-of coordinator
              is likely your perfect fit. If the thought of managing dozens of moving pieces feels daunting, a full-service
              planner will bring you the most peace of mind. Either way, exploring our{" "}
              <Link to="/#services" style={linkStyle}>services</Link> and understanding our{" "}
              <Link to="/#process" style={linkStyle}>planning process</Link> can help clarify what each level of support
              actually looks like.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Typical Pricing for Each in North Country, NY
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Pricing varies by experience and guest count, but here's a general sense of what couples can expect in the
              North Country region:
            </p>
            <ul className="space-y-3 pl-1">
              <li className="flex gap-3">
                <span style={{ color: "#B8833A" }}>•</span>
                <span className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                  <strong style={{ color: "#2C2416", fontWeight: 500 }}>Day-of coordination:</strong> roughly $800–$1,500
                </span>
              </li>
              <li className="flex gap-3">
                <span style={{ color: "#B8833A" }}>•</span>
                <span className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                  <strong style={{ color: "#2C2416", fontWeight: 500 }}>Full-service planning:</strong> typically $1,500–$5,000 and up
                </span>
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              These figures are starting points, not hard rules — your investment depends on the complexity of your day.
              Whatever you choose, a planner is a safeguard for both your budget and your sanity. If you'd like a more
              personalized idea of pricing,{" "}
              <Link to="/#contact" style={linkStyle}>reach out</Link> and we'll talk it through.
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
                  Do I need a coordinator if my venue has a coordinator?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Venue coordinators focus on the venue itself — the space, catering, and site logistics. A personal
                  coordinator advocates for you across every vendor and detail, which is a very different role. Many
                  couples find both work beautifully together.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How far in advance should I book a planner?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For full-service planning, aim for 9–12 months out. For day-of coordination, 2–3 months is often enough,
                  but popular North Country dates book quickly, so earlier is always safer.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is a full-service planner worth the extra cost?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  If your time and peace of mind matter, absolutely. A full-service planner often saves couples money
                  through vendor relationships and prevents costly last-minute mistakes, all while removing months of stress.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Can I upgrade from day-of to full-service later?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  In many cases, yes. It's easiest to start a conversation early so your planner can reserve the time and
                  plan accordingly. Just ask — we're happy to adapt to your needs as your wedding takes shape.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Not sure which path fits your day?
            </p>
            <Link to="/#contact" className="btn-gold">
              Let's Talk It Through
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}