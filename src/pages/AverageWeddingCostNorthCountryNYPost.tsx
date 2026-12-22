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

export default function AverageWeddingCostNorthCountryNYPost() {
  useSeo({
    title: "Average Wedding Cost in North Country, NY | 2026 Guide",
    description:
      "How much does a wedding cost in North Country, NY in 2026? One in a Miller Events breaks down the average budget for venues, catering, flowers, and planning.",
    path: "/blog/average-wedding-cost-north-country-ny",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Average Wedding Cost in North Country, NY: A 2026 Budget Breakdown",
      description:
        "How much does a wedding cost in North Country, NY in 2026? One in a Miller Events breaks down the average budget for venues, catering, flowers, and planning.",
      datePublished: "2026-08-29",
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

          <p className="section-label mb-4">Wedding Budgets</p>

          <h1
            className="font-display leading-tight mb-6"
            style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, color: "#2C2416", lineHeight: 1.15 }}
          >
            Average Wedding Cost in North Country, NY: A 2026 Budget Breakdown
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By Chelsea Miller
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              August 29, 2026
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
              If you're planning a wedding in New York's North Country, the question that keeps most couples up at night
              isn't the guest list — it's the budget. What does a wedding actually cost here? The honest answer is that
              the <strong>average wedding cost North Country NY</strong> varies depending on your guest count, venue, and
              the level of support you choose. Here's a clear, realistic breakdown of what to expect in 2026 so you can
              plan with confidence.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Average Total Wedding Cost in North Country, NY
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Weddings in the North Country tend to land below the national average, and that's genuinely good news.
              Because the region spans scenic rural settings — from Lake Placid to the Adirondacks to St. Lawrence
              County — couples often find more flexible pricing and less big-city markups. In 2026, a mid-sized North
              Country wedding commonly falls in the low five figures, with more intimate celebrations coming in
              meaningfully lower and grand multi-day affairs reaching higher.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The key takeaway: your total number is shaped far more by your choices than by the region itself. The
              same couple can plan the same wedding at two very different price points depending on how they prioritize.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Budget Breakdown by Category
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Here's how a typical North Country budget tends to split, so you can see where your dollars actually go.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Venue and rentals
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Your venue is usually the single biggest line item. North Country barns, lakeside lodges, and mountain
              resorts each carry their own pricing and inclusion models — some bundle tables, chairs, and linens, while
              others are bring-your-own-everything. Always ask what's included before comparing numbers.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Catering and beverages
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Food and drink typically follow close behind the venue. Per-guest pricing means your headcount directly
              drives this cost. Choosing a regional caterer who sources locally can often stretch your budget further
              while supporting the community.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Photography and videography
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is one area couples rarely regret investing in. Your photos are what you'll keep forever. North
              Country photographers offer a range of packages, and booking early during peak season is essential.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Flowers and décor
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              From ceremony arch to centerpieces, florals can scale dramatically. Local growers and seasonal blooms are
              a beautiful way to stay on budget without sacrificing that romantic, garden-fresh feel.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Wedding planner
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A certified planner is an investment that often pays for itself. Beyond reducing stress, planners bring
              vendor connections and budget expertise that can save you more than their fee. Learn more about our{" "}
              <Link to="/#services" style={linkStyle}>planning services</Link>.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px" }}>
              Attire and music
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Wedding attire, hair and makeup, and entertainment round out the core budget. Whether you book a live band
              or a DJ, securing your favorites early locks in both your date and your price.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Factors That Raise or Lower Cost
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A few decisions move the needle more than any other. Your guest count is the biggest lever — every
              additional guest adds food, rentals, and space. Your date matters too: peak-season weekends and holiday
              dates command premium pricing. Finally, your venue's location relative to vendors can add travel costs,
              especially in a spread-out region like the North Country.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On the flip side, an off-peak date, a smaller guest list, or an all-inclusive venue can meaningfully lower
              your total. It all comes back to knowing your priorities and letting them guide your spending.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Money-Saving Tips for North Country Couples
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Want to keep your budget in check without cutting the magic? Start by choosing a venue that includes
              tables, chairs, and linens to avoid rental surprises. Lean into the region's natural beauty — lakeside
              views and mountain backdrops mean you need less décor to make a stunning impression. Consider seasonal,
              locally grown florals, and be honest about your guest list from day one.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Finally, get organized early. A clear plan prevents last-minute, budget-busting decisions. Our{" "}
              <Link to="/blog/wedding-planning-checklist-north-country-ny" style={linkStyle}>
                12-month wedding planning checklist
              </Link>{" "}
              is a great place to start.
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
                  How much does the average North Country wedding cost?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A mid-sized North Country wedding in 2026 commonly falls in the low five figures, though your total
                  depends heavily on guest count, venue, and the level of planning support you choose. Intimate
                  gatherings cost less, while grand multi-day celebrations run higher.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What's the biggest expense in a wedding budget?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Typically the venue and catering, which together account for the largest share of most budgets. Your
                  guest count drives both, so it's the first place to look when trimming costs.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  When should we start planning our budget?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  As soon as you're engaged. Setting a realistic budget and guest list early gives every other decision
                  a clear foundation, and it's much easier to adjust at the start than halfway through planning.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is hiring a wedding planner worth it for budget reasons?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Yes — a certified planner brings vendor connections and negotiation power that frequently saves
                  couples more than the planning fee, all while preventing costly last-minute mistakes.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How can I learn more about planning costs in the area?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A great next step is to read our guide on{" "}
                  <Link to="/blog/wedding-planner-cost-upstate-ny" style={linkStyle}>
                    wedding planner costs in Upstate NY
                  </Link>{" "}
                  for a deeper look at what professional support costs.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to build your North Country wedding budget?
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