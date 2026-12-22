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

export default function WeddingPlanningChecklistPost() {
  useSeo({
    title: "Wedding Planning Checklist for North Country, NY",
    description:
      "Planning a wedding in New York's North Country? Download this 12-month wedding planning checklist from One in a Miller Events to stay organized and stress-free.",
    path: "/blog/wedding-planning-checklist-north-country-ny",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Wedding Planning Checklist for North Country Brides: A 12-Month Guide",
      description:
        "Planning a wedding in New York's North Country? Download this 12-month wedding planning checklist from One in a Miller Events to stay organized and stress-free.",
      datePublished: "2026-08-22",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.com/blog/wedding-planning-checklist-north-country-ny",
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
            Wedding Planning Checklist for North Country Brides: A 12-Month Guide
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              August 22, 2026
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
              There's something magical about planning a wedding in New York's North Country. From the sparkling shores
              of Lake Placid to the rugged peaks of the Adirondacks, this region offers backdrops most couples only
              dream of. But with that beauty comes a few unique realities — limited vendor availability, seasonal
              timing, and dates that book up fast. That's exactly why I put together this <strong>wedding planning
              checklist North Country NY</strong> couples can follow, month by month, to stay organized and stress-free.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              12 Months Before: Set the Foundation
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is your "dream big" phase. Start by setting a realistic budget that reflects your priorities, then
              draft an initial guest list — your headcount shapes almost every decision that follows. Next, choose a
              season that suits the experience you're after, whether that's a golden autumn ceremony or a lakeside summer
              celebration. Most importantly, book a wedding planner early. North Country vendors fill their calendars
              well in advance, and securing your planner first means you'll have a trusted guide for every step after.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              9 Months Before: Secure Your Venue and Vendors
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Now the real booking begins. Tour venues across the North Country and lock in the one that feels like
              home. The region is rich with options — rustic barns, cozy lakeside lodges, and elegant mountain resorts —
              so give yourself time to visit a few. Once your venue is set, move quickly to book the vendors who book
              up fastest: your photographer, caterer, and florist. Locking these in early means you'll have your pick of
              the best talent, not just whoever's left.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              6 Months Before: Design and Details
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is where your wedding starts to feel real. Choose a color palette and overall aesthetic that reflects
              you as a couple. Order your invitations and save-the-dates, keeping delivery timelines in mind. If your
              guests are traveling to the Adirondacks, book transportation and reserve room blocks so everyone has a
              place to stay. And don't forget the fun part — plan your attire and schedule fittings with plenty of
              buffer before the big day.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              3 Months Before: Finalize the Flow
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The details come into focus now. Schedule your catering and cake tastings, confirm every vendor contract
              and its fine print, and begin building a detailed day-of timeline. Plan the rehearsal dinner — where it
              is, who's invited, and how it flows into the wedding weekend. This is also the moment to check in on any
              rentals, decor, and signage you've been dreaming up.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              1 Month Before: The Home Stretch
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Now we're getting close. Finalize your headcount, build the seating chart, and double-check every last
              detail. Make sure you've secured your marriage license — couples in St. Lawrence County or Essex County
              should confirm local requirements and timing well in advance. Schedule a walk-through with your venue and
              vendors so everyone is on the same page about setup, timing, and responsibilities.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              1 Week Before: Relax and Rehearse
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Your job this week is to breathe. Delegate remaining tasks to trusted friends, family, or your planner so
              nothing falls on your shoulders. Pack an emergency kit with the essentials — safety pins, stain remover,
              touch-up makeup, and a phone charger. For outdoor North Country weddings, confirm your weather backup
              plan so you're ready for anything Mother Nature sends your way. Then attend your rehearsal and soak it all
              in.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Day Of: Enjoy Every Moment
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the day you've been waiting for. Let your planner handle the logistics while you stay fully
              present. Soak in the scenery — the mountains, the water, the people you love gathered in one place — and
              celebrate every single moment. You've done the work; now it's time to simply be married.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Why Hire a Certified Wedding Planner in the North Country?
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Planning a wedding here is genuinely different from planning one in a big city. A local planner brings
              knowledge of the region's venues, seasons, and quirks — plus relationships with the best vendors in the
              North Country. That combination of local expertise and day-of coordination is what turns a stressful to-do
              list into a calm, joyful experience. If you'd like a partner to help you navigate it all, we'd be honored
              to help.{" "}
              <Link to="/#contact" style={linkStyle}>Reach out to One in a Miller Events</Link> and let's start the
              conversation.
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
                  When should I book a North Country wedding venue?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Aim to book your venue 12 to 18 months ahead, especially for peak summer and autumn dates. Popular
                  lakeside and mountain venues in the North Country fill up quickly.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What is the best season for an Adirondack wedding?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It depends on your vision. Fall offers stunning foliage, summer brings warm lakeside evenings, and
                  winter creates a cozy, snowy backdrop. Each season has its own charm and considerations.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do I need a day-of coordinator?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  While not strictly required, a day-of coordinator is one of the best investments you can make. They
                  manage the timeline, vendors, and unexpected moments so you can actually be present on your wedding
                  day.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How far in advance should I hire a planner?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For full-service planning, book as soon as you're engaged or once you've set a date. For day-of
                  coordination, 6 to 12 months ahead is wise to secure your date during the busy season.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to start checking things off your list?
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