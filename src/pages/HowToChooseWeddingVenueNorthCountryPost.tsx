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

export default function HowToChooseWeddingVenueNorthCountryPost() {
  useSeo({
    title: "How to Choose a Wedding Venue | North Country NY",
    description:
      "Choosing a North Country wedding venue? Use this planner's checklist for budget, guest count, season, and logistics before you book.",
    path: "/blog/how-to-choose-wedding-venue-north-country",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Choose a Wedding Venue in the North Country, NY",
      description:
        "Choosing a North Country wedding venue? Use this planner's checklist for budget, guest count, season, and logistics before you book.",
      datePublished: "2026-09-29",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.org/blog/how-to-choose-wedding-venue-north-country",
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

          <p className="section-label mb-4">Wedding Venues</p>

          <h1
            className="font-display leading-tight mb-6"
            style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, color: "#2C2416", lineHeight: 1.15 }}
          >
            How to Choose a Wedding Venue in the North Country, NY
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              September 29, 2026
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
              Your venue sets the tone for everything else — the photos, the flow of the day, and how your guests
              experience your celebration. Learning <strong>how to choose a wedding venue in North Country, NY</strong>{" "}
              means balancing the romance of the setting with the practical realities of winter weather, guest travel,
              and logistics that are unique to this region. Here's the checklist I walk every couple through before they
              sign a contract.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Set Your Budget and Guest Count First
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Before touring a single venue, know two numbers: your total budget and your approximate guest count.
              These two facts drive almost every venue decision. A room that comfortably seats 150 will feel sparse and
              awkward with 60 guests, and one that holds 80 simply can't host 200. Your venue and catering will likely
              be your largest line item — often 40–50 percent of the total — so anchoring your search to a realistic
              budget and an honest headcount keeps you from falling in love with a space that doesn't actually fit your
              plan. If you'd like help shaping those numbers, our{" "}
              <Link to="/#services" style={linkStyle}>wedding planning services</Link> start exactly here.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Match the Venue to Your Season
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              North Country seasons are dramatic, and they should shape your venue choice. A lakeside lodge in July is
              pure magic — but that same property under three feet of snow tells a very different story. If you're
              planning an outdoor ceremony, always confirm how the venue handles weather: do they offer a genuine indoor
              backup, or a tent large enough for your full guest list? For winter weddings, check heating, plowed
              access, and whether guests can safely park and walk. Summer and fall dates book fastest here, while
              late-fall and winter dates often come with lower pricing and more availability if you're flexible.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Popular venue styles across the region each have a distinct feel: rustic barns and farm estates, historic
              inns and mansions, lakeside and waterfront settings, and mountain-view properties with room for tenting.
              Touring a few types helps you understand what your budget actually buys.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Questions to Ask Every Venue Before Signing
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A beautiful space can still be the wrong fit once you read the fine print. Bring this list to every
              tour and get answers in writing:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">What is the exact capacity for a seated dinner and for dancing?</li>
              <li className="list-disc">Is there a required vendor list, or can we bring our own caterer and bar?</li>
              <li className="list-disc">What is the rain plan, and is the backup space included or an add-on?</li>
              <li className="list-disc">How many hours does the rental cover, and what's the overtime rate?</li>
              <li className="list-disc">What's included — tables, chairs, linens, lighting, and parking?</li>
              <li className="list-disc">Is there a service charge, and what's the deposit and cancellation policy?</li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Hidden Costs and Logistics to Plan For
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The number on the contract is rarely the final number. Budget for sales tax, an 18–22 percent service
              charge on catering, gratuities, and delivery and setup fees across your rentals and florals. In rural
              North Country settings, logistics matter too: does the venue have adequate power for a band, lighting, or
              a mobile bar? Are restrooms sufficient for your guest count? Is there a clean, well-lit space for the
              couple to get ready? If the property is remote, will guests need shuttles or lodging nearby? Answering
              these early prevents rushed, expensive fixes later — and a coordinated{" "}
              <Link to="/#process" style={linkStyle}>planning process</Link> keeps every one of them organized in one
              place.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How a Local Planner Helps You Secure the Right Venue
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A local planner brings something a search engine can't: firsthand knowledge of how each North Country
              venue actually functions on a wedding day. We know which properties handle weather gracefully, which
              vendor teams work seamlessly with which spaces, and where the hidden fees tend to hide. We've also built
              relationships with venue coordinators across the region, which means smoother communication, better
              availability insights, and often a stronger negotiating position when it's time to book. From site visits
              to contract review to coordinating every vendor on the day itself, having someone in your corner turns an
              overwhelming search into a confident decision.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Choosing your venue should feel exciting, not exhausting. If you'd like a partner to help you find and
              secure the perfect North Country setting,{" "}
              <Link to="/#contact" style={linkStyle}>we'd love to help you start planning</Link> — or explore more
              guidance in our{" "}
              <Link to="/blog" style={linkStyle}>wedding planning journal</Link>.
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
                  How far in advance should I book a venue?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For popular North Country venues and peak summer or fall dates, plan to book twelve to eighteen months
                  ahead. If your date is flexible or during the off-season, you may find more availability with a
                  shorter lead time.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What is a rain plan?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A rain plan is your backup for weather — typically an indoor space or a full-size tent that can host
                  your entire guest list. Always confirm that the backup option is included in your rental rather than
                  an expensive last-minute add-on.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do venues include tables and chairs?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It varies widely. Some venues include tables, chairs, and linens, while others are a blank canvas and
                  require you to rent everything. Ask for a written inclusions list so you can budget accurately for any
                  rentals you'll need to bring in.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Can I use my own caterer or vendors?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Some venues have a required vendor list, while others allow outside vendors with a permit or fee. If
                  using your own caterer or photographer is important to you, confirm it before signing so there are no
                  surprises.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to find your perfect North Country venue?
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