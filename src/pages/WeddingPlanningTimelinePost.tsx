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

export default function WeddingPlanningTimelinePost() {
  useSeo({
    title: "Wedding Planning Timeline: What to Book & When",
    description:
      "A 12-month wedding planning timeline for North Country couples — what to book first, when to hire a planner, and the milestones you should not skip.",
    path: "/blog/wedding-planning-timeline",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Your Wedding Planning Timeline: What to Book and When",
      description:
        "A 12-month wedding planning timeline for North Country couples — what to book first, when to hire a planner, and the milestones you should not skip.",
      datePublished: "2026-09-14",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.com/blog/wedding-planning-timeline",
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
            Your Wedding Planning Timeline: What to Book and When
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              September 14, 2026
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
              A wedding is one of the most beautiful days of your life — and one of the most detailed projects you'll
              ever plan. The good news? With a clear <strong>wedding planning timeline</strong>, the whole thing becomes
              manageable, even joyful. Instead of staring at a mountain of to-dos, you simply work through one phase at
              a time. Here's exactly what to book and when, so nothing important slips through the cracks as your North
              Country celebration comes together.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              12–9 Months Out: Venue, Budget, Guest List, and Planner
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the foundation phase, and the decisions you make here shape everything after. Start with your
              budget — an honest number you feel good about — then draft your guest list, because your headcount drives
              venue size, catering costs, and even your floral budget. Next, tour venues. In the North Country, the most
              beloved barns, lakeside lodges, and mountain resorts book out twelve to eighteen months in advance, so
              secure your date early. This is also the ideal moment to{" "}
              <Link to="/#services" style={linkStyle}>hire your wedding planner</Link>, so you have expert guidance from
              the very first decision rather than scrambling to course-correct later.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              8–6 Months Out: Vendors, Dress, and Save-the-Dates
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              With your date and venue locked in, turn your attention to the people who bring the day to life. Book the
              vendors whose calendars fill fastest — your photographer, caterer, and florist — so you can secure the
              region's best talent before they're gone. This window is also when you should start shopping for your
              dress; ordering and alterations can easily take six months or more. And don't forget save-the-dates, which
              should go out around this time so out-of-town guests can plan travel well ahead.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              5–3 Months Out: Invitations, Catering, and Rentals
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Now the details start to sparkle. Order and send your invitations — plan to mail them eight to ten weeks
              before the wedding, with RSVPs due about a month out. Finalize your menu through tastings with your
              caterer, and nail down rental details like linens, tableware, chairs, and any tenting or lighting you'll
              need. If you're leaning on a{" "}
              <Link to="/#process" style={linkStyle}>coordinated planning process</Link>, this is when your timeline and
              checklists really start paying off — every vendor, contract, and detail lives in one organized place.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Final 2 Months and Wedding Week
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The final two months are all about confirmation and polish. Confirm final guest counts with your caterer,
              complete dress and suit fittings, and schedule a walkthrough with your venue and key vendors so everyone
              is aligned on setup and timing. As the week arrives, finalize your seating chart, confirm all payments,
              and distribute the day-of timeline to your bridal party and vendors. Pack an emergency kit with safety
              pins, stain remover, and a few touch-up essentials — and then trust the plan you've built.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              When to Hire a Planner or Coordinator
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If there's one piece of advice I'd give every couple, it's this: don't wait until you feel overwhelmed to
              bring in help. A full-service planner is most valuable when hired early — ideally right after you're
              engaged — so they can guide your venue search, budget, and vendor selection from the start. If you've
              already done much of the planning yourself, a month-of or day-of coordinator still makes a world of
              difference, stepping in to execute your vision so you can actually enjoy it. Whichever route you choose,
              the goal is the same: nothing slips through the cracks, and you stay present for the moments that matter.
              When you're ready,{" "}
              <Link to="/#contact" style={linkStyle}>reach out to us</Link> and we'll map out a plan tailored to your day.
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
                  How far in advance should I start planning?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Ideally twelve months out. That gives you time to secure the venues and vendors you love without
                  feeling rushed. If your date is flexible or during the off-season, you may be able to compress the
                  timeline a bit.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How much does wedding planning cost?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Planning costs vary based on the level of service. Full-service planning, month-of coordination, and
                  day-of coordination each have their own price point, so there's typically an option to fit most
                  budgets. A certified planner can also help you avoid costly mistakes that more than offset the
                  investment.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What should I book first?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Your venue and date come first, since they anchor everything else. Right after, secure your
                  photographer and caterer — the best ones book out well in advance, especially in the North Country.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to build your timeline together?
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