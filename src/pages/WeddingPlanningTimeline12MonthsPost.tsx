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

export default function WeddingPlanningTimeline12MonthsPost() {
  useSeo({
    title: "Wedding Planning Timeline 12 Months | One in a Miller Events",
    description:
      "One in a Miller Events shares the ultimate wedding planning timeline 12 months out. Follow month-by-month tasks to stay stress-free and organized for your big day.",
    path: "/blog/wedding-planning-timeline-12-months",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "The Ultimate Wedding Planning Timeline: 12 Months to Your Big Day",
      description:
        "One in a Miller Events shares the ultimate wedding planning timeline 12 months out. Follow month-by-month tasks to stay stress-free and organized for your big day.",
      datePublished: "2026-08-31",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.com/blog/wedding-planning-timeline-12-months",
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
            The Ultimate Wedding Planning Timeline: 12 Months to Your Big Day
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
              The moment you get engaged, the countdown begins — and twelve months can fly by faster than you'd
              believe. The secret to a calm, joyful engagement isn't doing everything at once; it's knowing what to
              tackle and when. That's why I put together this <strong>wedding planning timeline 12 months</strong> out,
              so you always know exactly what comes next. Follow it month by month, and you'll arrive at your big day
              feeling organized, present, and genuinely excited — not overwhelmed.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              12–9 Months Out: Budget, Venue, and Guest List
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              These early months set the foundation for everything that follows. Start with an honest conversation
              about your budget — how much you're comfortable spending overall, and which pieces matter most to you.
              From there, draft your guest list, because your headcount will shape nearly every decision you make.
              Finally, begin touring venues. In the North Country, the most sought-after barns, lakeside lodges, and
              mountain resorts book up well in advance, so lock in your date and location as early as you can.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              8–6 Months Out: Vendors, Attire, and Registry
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Now it's time to assemble your dream team. Book the vendors who fill their calendars fastest — your
              photographer, caterer, and florist — so you have your pick of the region's best talent. This is also the
              window to start shopping for attire; wedding dresses and formalwear often need months for ordering and
              alterations. While you're at it, set up your registry so early shoppers and shower hosts know exactly
              where to go.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              5–3 Months Out: Invitations, Menu, and Music
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Your wedding is starting to feel real now. Order and send your invitations — aim to get them in the mail
              about eight to ten weeks before the day, with RSVPs due roughly a month out. Finalize your menu through
              tastings with your caterer, and lock in your music, whether that's a band, a DJ, or a carefully curated
              playlist. Any decor, signage, and rental details should come together in this window too.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              2–1 Months Out: Final Details, Tastings, and Walkthrough
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The home stretch is all about refining. Confirm final counts with your caterer, schedule your hair and
              makeup trials, and complete any remaining fittings. Schedule a walkthrough with your venue and key
              vendors so everyone is aligned on setup, timing, and responsibilities. This is also when you'll want to
              pull together your full vendor contact list and finalize your day-of timeline.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              2 Weeks Out: Seating, Payments, and Rehearsal
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Two weeks out, the finish line is in sight. Finalize your seating chart once RSVPs are in, and confirm all
              final payments and vendor balances are scheduled. Distribute the day-of timeline to everyone involved, and
              confirm the rehearsal time and location with your bridal party and officiant. This is your chance to tie
              up loose ends so nothing is left to the last minute.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Day-Of Coordination Tips
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On the day itself, your only job should be to soak it all in. Hand the logistics to a trusted point person —
              ideally a professional coordinator — so vendor questions, timing hiccups, and last-minute surprises never
              land on you. Pack a small emergency kit with safety pins, stain remover, and touch-up essentials, and
              build a little buffer into your schedule so the day can breathe. Most of all, stay present. You've planned
              for twelve months; now it's time to simply celebrate. If you'd like a partner to guide you through every
              step of this <Link to="/#services" style={linkStyle}>wedding planning journey</Link>, we'd be honored to help.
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
                  When should I start planning my wedding?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A 12-month timeline is the sweet spot for most couples, giving you time to secure top venues and
                  vendors without feeling rushed. If your date is flexible or during the off-season, you may be able to
                  compress it a bit.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What's the most important thing to book first?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Your venue and your date go hand in hand — book those first, since they anchor everything else.
                  Immediately after, secure your photographer and caterer, as the best ones book out far in advance.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do I really need a wedding planner?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  While not required, a planner can save you enormous time and stress — especially a certified local
                  planner who knows the North Country's venues and vendors. Even day-of coordination is a worthwhile
                  investment so you can truly enjoy your celebration.{" "}
                  <Link to="/#contact" style={linkStyle}>Reach out to us</Link> to learn more.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to map out your twelve months together?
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