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

export default function WeddingPlannerCostNorthCountryNYPost() {
  useSeo({
    title: "Wedding Planner Cost North Country NY | 2026 Guide",
    description:
      "Discover current wedding planner costs in North Country, NY. Learn what affects pricing, typical packages, and why a certified planner is worth it.",
    path: "/blog/wedding-planner-cost-north-country-ny",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Wedding Planner Cost North Country NY: What Couples Should Expect in 2026",
      description:
        "Discover current wedding planner costs in North Country, NY. Learn what affects pricing, typical packages, and why a certified planner is worth it.",
      datePublished: "2026-08-31",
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
            Wedding Planner Cost North Country NY: What Couples Should Expect in 2026
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              August 31, 2026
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
              Planning a wedding in the North Country of New York is a joy — but between the venues, the vendors, and
              the ever-growing to-do list, it can also feel overwhelming. That's exactly why so many couples ask us the
              same question right away: <strong>what does a wedding planner cost in North Country NY?</strong> The
              honest answer is that it depends on a few key things. Here's a clear, transparent look at what affects
              pricing, what typical packages cost, and why investing in a certified planner is one of the smartest
              decisions you'll make for your big day.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Factors Affect Wedding Planner Cost?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              No two weddings are the same, so no two planning quotes should be either. Here are the main factors that
              influence <strong>wedding planner cost North Country NY</strong> couples should know about.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Guest count
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A 200-guest celebration means more vendors, more tables, and more moving parts than an intimate 60-guest
              gathering. More guests generally means more coordination — and more time from your planner.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Venue complexity
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A single-room barn is simpler to manage than a sprawling estate with multiple ceremony and reception
              spaces, a separate cocktail area, and vendor load-in logistics. The more complex the layout, the more
              planning muscle it takes.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Services included
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the biggest driver. Day-of coordination is far lighter than full-service planning, which spans
              months of vendor management, design, and execution.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Season
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Peak-season Saturdays in the North Country book out fast, and demand can influence pricing and
              availability. Off-season and weekday weddings often open up more flexibility.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Typical Price Ranges for Wedding Planning Packages
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              While every planner sets their own rates, here's a realistic sense of what couples across the North
              Country can expect in 2026:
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
                  <strong style={{ color: "#2C2416", fontWeight: 500 }}>Month-of coordination:</strong> around $1,000–$2,500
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
              Remember, these are starting points — not ceilings. What matters most is the value you receive. You can
              see our exact package pricing and what's included on our{" "}
              <Link to="/#services" style={linkStyle}>services page</Link>.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Full Planning vs Day-of Coordination: What's Included?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Understanding the difference between these two is the fastest way to figure out which package fits your
              needs — and your budget.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Full-service planning
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Your planner is by your side from "yes" to "I do" — helping with vendor selection, budget building, design
              direction, timeline creation, and day-of execution. It's the ideal fit for couples who want a true
              partner handling the heavy lifting from the very beginning.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Day-of coordination
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              You've done the planning — now you want a professional to execute it flawlessly. Your coordinator steps in
              about two weeks before the wedding to finalize timelines, confirm vendors, and manage every moving part on
              the day itself, so you can simply be present and soak it all in.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Why a Certified Wedding Planner Saves Money and Reduces Stress
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              It might feel counterintuitive, but hiring a planner often pays for itself. A certified planner brings
              vendor relationships, negotiation know-how, and budget expertise that can catch costly mistakes before
              they happen. Instead of paying full price for every vendor, you benefit from trusted referrals and honest
              guidance on where to splurge — and where to save.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Certification matters too. At One in a Miller Events, founder Chelsea Miller is a proud member of the
              Wedding Planner Society, which means you're working with someone committed to ongoing education and
              professional standards. That's peace of mind you simply can't put a price on.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Choose the Right Wedding Planner for Your Style and Budget
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Finding the right planner is about fit, not just price. Here's how to narrow it down:
            </p>
            <ol className="space-y-3 pl-1" style={{ listStyle: "none" }}>
              {[
                "Read real couple reviews and look at past weddings they've planned.",
                "Interview two or three planners to compare personalities and approaches.",
                "Ask about experience with your specific venue type — barn, lakeside, or historic estate.",
                "Request a sample timeline to see how organized and detail-oriented they are.",
                "Trust your gut — you'll be working closely with this person for months.",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <span className="font-display" style={{ color: "#B8833A", fontWeight: 500 }}>{i + 1}.</span>
                  <span className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ol>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Money-Saving Tips Without Sacrificing Your Dream Wedding
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              You don't have to break the bank to have a beautiful North Country celebration. A few smart strategies can
              stretch your budget further:
            </p>
            <ul className="space-y-3 pl-1">
              {[
                "Choose a Friday or Sunday date for significant venue and vendor savings.",
                "Embrace the North Country's natural beauty — lakeside and mountain backdrops need less decor.",
                "Prioritize your top three must-haves and let the rest be flexible.",
                "Consider a month-of or day-of package if you enjoy planning but want expert execution.",
                "Book early to lock in your planner and vendors before peak-season demand rises.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span style={{ color: "#B8833A" }}>•</span>
                  <span className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Your wedding day deserves to feel effortless and entirely you — and the right planner makes that happen.
              If you're ready to explore your options, we'd love to hear your story.{" "}
              <Link to="/#contact" style={linkStyle}>Reach out</Link> today, or head back to our{" "}
              <Link to="/" style={linkStyle}>home page</Link> to learn more about how we help North Country couples
              celebrate in style.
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
                  How much does a wedding planner cost in the North Country?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Day-of coordination typically runs $800–$1,500, month-of coordination $1,000–$2,500, and full-service
                  planning $1,500–$5,000 and up, depending on guest count and complexity.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What's included in wedding planning services?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It depends on the package. Full-service typically includes vendor sourcing, budget tracking, design,
                  timeline creation, and day-of execution. Day-of coordination focuses on the final weeks and the
                  wedding day itself.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  When should we book our wedding planner?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For full-service planning, aim to book 9–12 months out. For day-of or month-of coordination, 2–6
                  months is usually enough — but popular dates fill quickly, so earlier is always safer.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is hiring a wedding planner worth the investment?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For most couples, absolutely. A certified planner saves time, reduces stress, and often recoups their
                  fee through vendor connections and budget expertise — letting you truly enjoy your engagement.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to plan your North Country wedding?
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