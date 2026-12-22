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

export default function WeddingDayTimelinePost() {
  useSeo({
    title: "Wedding Day Timeline North Country, NY | Planner Guide",
    description:
      "What should your wedding day timeline look like in North Country, NY? One in a Miller Events shares a complete planner guide to timing, vendor coordination, and local logistics.",
    path: "/blog/wedding-day-timeline-north-country-ny",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Wedding Day Timeline North Country, NY | Planner Guide",
      description:
        "What should your wedding day timeline look like in North Country, NY? One in a Miller Events shares a complete planner guide to timing, vendor coordination, and local logistics.",
      datePublished: "2026-08-30",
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
            Wedding Day Timeline for North Country, NY: A Complete Planner's Guide
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              August 30, 2026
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
              Your wedding day will pass in a beautiful blur — which is exactly why the timeline matters so much. When
              every hour is thoughtfully mapped out, you get to be fully present for the moments that matter instead of
              worrying about what happens next. Here's a transparent, planner-built look at how a North Country wedding
              day actually flows, and how we shape it around you.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Why a Wedding Day Timeline Matters for Your North Country Wedding
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              In the North Country, logistics can be a little different than a big-city wedding. Venues are often spread
              out across scenic rural roads, vendors may be traveling between Lake Placid, the Adirondacks, and St.
              Lawrence County, and the weather can shift quickly in the mountains. A detailed timeline accounts for all
              of that — drive times, setup windows, golden-hour light, and buffer space for the unexpected.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              More than just a schedule, your timeline is the shared source of truth for every vendor, from your
              photographer to your caterer to your DJ. When everyone is working off the same plan, the day feels
              effortless — even behind the scenes.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              A Typical North Country Wedding Day Timeline
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Every wedding is unique, but here's a sample flow for a Saturday celebration with a late-afternoon
              ceremony — the most common rhythm we see across Upstate NY.
            </p>

            <div
              className="space-y-4 p-8"
              style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
            >
              {[
                { time: "9:00 AM", event: "Hair & makeup begins for the wedding party" },
                { time: "11:30 AM", event: "Photographer arrives for getting-ready details" },
                { time: "1:00 PM", event: "First look & couple portraits" },
                { time: "3:00 PM", event: "Guests begin arriving; pre-ceremony music" },
                { time: "3:30 PM", event: "Ceremony" },
                { time: "4:00 PM", event: "Cocktail hour & family photos" },
                { time: "5:00 PM", event: "Reception introductions & dinner" },
                { time: "6:30 PM", event: "Toasts, first dance & parent dances" },
                { time: "8:00 PM", event: "Cake cutting & open dancing" },
                { time: "10:00 PM", event: "Last dance & grand send-off" },
              ].map((item, i) => (
                <div
                  key={item.time}
                  className="flex flex-col sm:flex-row gap-1 sm:items-center sm:justify-between pb-4"
                  style={{ borderBottom: i === 9 ? "none" : "1px solid rgba(184, 131, 58, 0.12)" }}
                >
                  <p className="font-body font-medium" style={{ color: "#B8833A", fontSize: "15px" }}>
                    {item.time}
                  </p>
                  <p className="font-body" style={{ color: "#2C2416", fontSize: "16px" }}>
                    {item.event}
                  </p>
                </div>
              ))}
            </div>

            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Notice the built-in breathing room between each phase. That buffer is what keeps a day from feeling
              rushed — and it gives your photographer time to capture those quiet, candid moments that become your
              favorite memories.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Coordinate with Local Vendors and Venues
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The secret to a smooth timeline is communication. We share your timeline with every vendor at least a
              week in advance, then confirm arrival times, setup windows, and load-in details with your venue directly.
              That way your photographer knows when golden hour hits, your caterer knows when dinner should go out, and
              your DJ knows exactly when to cue the first dance.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              For rural North Country venues, we also build in realistic drive times and double-check vendor access
              points, parking, and any restrictions your site may have. A little pre-planning here prevents a lot of
              last-minute scrambling.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Seasonal Timing Considerations for Upstate NY
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The time of year changes everything about your timeline. In summer, you have long, glorious evenings —
              perfect for a later ceremony and golden-hour portraits. In fall, the earlier sunset means we flip the
              schedule so portraits happen in warm afternoon light and your ceremony wraps before dusk settles in.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Winter weddings in the North Country are magical, but daylight is precious. We compress the timeline,
              move key photos to the brightest part of the day, and build in weather contingencies for snow and ice.
              Whatever the season, the goal is the same: make the light, the weather, and the schedule all work in your
              favor.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Common Timeline Mistakes and How to Avoid Them
            </h2>
            <ul className="space-y-2 pl-5 list-disc">
              <li className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong>Underestimating setup time</strong> — rentals, florals, and decor need real hours. We build in
                dedicated setup windows so nothing feels squeezed.
              </li>
              <li className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong>No buffer between events</strong> — a 10-minute cushion between phases absorbs the tiny delays
                that always happen.
              </li>
              <li className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong>Overlooking travel time</strong> — rural venues spread things out, so we map every drive in
                advance.
              </li>
              <li className="font-body" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
                <strong>Skipping the weather backup</strong> — outdoor North Country weddings need a clear rain or cold
                plan ready to go.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How One in a Miller Events Builds Your Custom Timeline
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              No two couples — and no two weddings — are alike, so we never hand over a one-size-fits-all template.
              Founder Chelsea Miller, a certified wedding planner, sits down with you to understand your priorities,
              your venue, and the moments you care about most. From there, we craft a timeline that's as unique as your
              love story.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ready to get organized? Start with our{" "}
              <Link to="/blog/wedding-planning-checklist-north-country-ny" style={linkStyle}>
                wedding planning checklist
              </Link>{" "}
              for a month-by-month roadmap, explore our{" "}
              <Link to="/#services" style={linkStyle}>
                planning services
              </Link>{" "}
              to see how we can help, or head back to{" "}
              <Link to="/" style={linkStyle}>
                our home page
              </Link>{" "}
              to learn more about the One in a Miller experience.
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
                  How long should a wedding day timeline be?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Most North Country weddings run from getting-ready in the morning through a 10:00–11:00 PM send-off.
                  We map the full day, typically 10 to 12 hours, so every vendor and every moment has a clear home.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  When should we do our first look?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A first look usually happens 2 to 3 hours before the ceremony, giving you private time together and
                  freeing up the cocktail hour for family photos — a real gift later in the day.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do you handle the timeline on the wedding day itself?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Yes — with day-of coordination, we execute the timeline from start to finish, managing vendors,
                  transitions, and any surprises so you can simply enjoy the celebration.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What if the weather changes our outdoor plans?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  We build a weather backup into every timeline with a clear decision point earlier in the day, so a
                  shift to plan B feels calm and seamless rather than rushed.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to map out your perfect day?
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