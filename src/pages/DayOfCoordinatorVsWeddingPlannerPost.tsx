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

export default function DayOfCoordinatorVsWeddingPlannerPost() {
  useSeo({
    title: "Day-of Coordinator vs Wedding Planner: North Country Guide",
    description:
      "Not sure if you need a full wedding planner or just a day-of coordinator? Learn what each does, the key differences, and which fits your North Country wedding.",
    path: "/blog/day-of-coordinator-vs-wedding-planner",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Day-of Coordinator vs Full Wedding Planner: Which Does Your Wedding Need?",
      description:
        "Not sure if you need a full wedding planner or just a day-of coordinator? Learn what each does, the key differences, and which fits your North Country wedding.",
      datePublished: "2026-09-07",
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
            Day-of Coordinator vs Full Wedding Planner: Which Does Your Wedding Need?
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              September 7, 2026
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
              As you begin planning your wedding, you'll quickly hear two terms that sound similar but mean very
              different things: <em>day-of coordinator</em> and <em>wedding planner</em>. Understanding the difference
              between a day of coordinator vs wedding planner is one of the first — and most important — decisions
              you'll make. Both roles exist to keep your day running beautifully, but they support you at completely
              different stages of the journey. Here's a warm, honest look at what each one does so you can choose the
              right partner for your North Country celebration.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What a Full Wedding Planner Does
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A full wedding planner is your partner from the very start — often from the moment you get engaged. They
              help you shape the overall vision for your day, build and track a realistic budget, and guide you through
              vendor selection, from your photographer and florist to your caterer and band.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Beyond logistics, a full planner provides design direction — translating your taste into a cohesive look,
              from the color palette to the smallest table detail. They're involved through full-month coordination,
              confirming every vendor, finalizing timelines, and managing the day itself so you can simply enjoy the
              experience. For couples who feel overwhelmed by the scope of it all, or who are planning from a distance,
              a full planner takes the weight off entirely.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What a Day-of Coordinator Does
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A day-of coordinator steps in closer to your date to execute a plan you've already built. Despite the
              name, they don't show up only on the wedding morning — most begin two to four weeks out, reviewing your
              contracts, confirming vendors, and creating a detailed schedule.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On the big day, they manage the flow, direct setup, cue the ceremony, and troubleshoot anything unexpected.
              You've handled the planning; your coordinator makes sure every piece falls into place so you and your
              family can stay fully present. It's the perfect fit for couples who enjoy the planning process but want
              a calm professional at the helm when it matters most.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              A Clear Comparison
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The core difference between a day of coordinator vs wedding planner comes down to scope, timing, and the
              level of decision-making support you receive.
            </p>
            <ul className="space-y-4 pl-1">
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>Scope:</strong> A planner builds the plan with you;
                a coordinator protects and executes the plan you've already made.
              </li>
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>When they get involved:</strong> A planner is with
                you for months (sometimes a year or more); a coordinator joins in the final few weeks.
              </li>
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>Decision-making support:</strong> A planner actively
                recommends and helps you choose vendors and design direction; a coordinator coordinates the choices
                you've already finalized.
              </li>
              <li className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong style={{ color: "#2C2416", fontWeight: 500 }}>Value:</strong> A planner saves you time and stress
                across the entire engagement; a coordinator delivers peace of mind exactly when the pressure peaks.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Who Each One Is Best For
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A <strong style={{ color: "#2C2416", fontWeight: 500 }}>full wedding planner</strong> is ideal for couples
              who are busy, planning from out of town, or simply want an experienced guide handling every detail from
              day one. If the idea of juggling dozens of vendors feels daunting, a planner is your greatest asset.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A <strong style={{ color: "#2C2416", fontWeight: 500 }}>day-of coordinator</strong> suits couples who love
              the planning process, have already secured their venue and key vendors, and just want a professional to
              tie it all together in the home stretch. Both are valuable — the right choice simply depends on how much
              support you genuinely want along the way.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Decide for a North Country NY Wedding
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Start with a few honest questions. Do you enjoy the planning process, or does it overwhelm you? Have you
              already booked your venue and vendors, or are you starting from scratch? Are you planning locally, or
              coordinating everything from another state?
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you've done the legwork and just want reassurance at the finish line, a day-of coordinator is likely
              your perfect match. If you want a true partner for the entire journey, a full planner will bring you the
              most confidence. Either way, exploring our{" "}
              <Link to="/#services" style={linkStyle}>services</Link> can help clarify what each level of support looks
              like in practice — and when you're ready to talk it through, simply{" "}
              <Link to="/#contact" style={linkStyle}>reach out</Link>. We'd love to learn about the day you've been
              dreaming of and help you choose the support that fits best.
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
                  What does a day-of coordinator actually do?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A day-of coordinator steps in a few weeks before your wedding to review contracts, confirm vendors,
                  and build your timeline. On the day itself, they manage the schedule, direct setup, cue key moments,
                  and solve problems behind the scenes so you can stay present and enjoy every moment.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is a wedding planner worth the money?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For most couples, yes. A planner not only saves you hundreds of hours of research and coordination, but
                  also helps you avoid costly last-minute mistakes through vendor relationships and careful planning.
                  Many couples find the peace of mind alone is worth the investment.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  When should I book my planner?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For full-service planning, aim for 9–12 months before your wedding. For day-of coordination, 2–3 months
                  is often enough — but popular North Country dates book quickly, so reaching out early is always the
                  safest bet.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Can I start with one and switch later?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Often, yes. It's easiest to start the conversation early so your planner can reserve the time and plan
                  accordingly. Just ask — we're happy to adapt as your wedding takes shape and your needs become clearer.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Not sure which level of support fits your day?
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