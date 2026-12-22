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

export default function HowToChooseWeddingCatererPost() {
  useSeo({
    title: "How to Choose a Wedding Caterer (North Country, NY)",
    description:
      "How to choose a wedding caterer in the North Country, NY: the questions to ask, how to compare quotes, and when to book.",
    path: "/blog/how-to-choose-a-wedding-caterer",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Choose a Wedding Caterer in the North Country, NY",
      description:
        "How to choose a wedding caterer in the North Country, NY: the questions to ask, how to compare quotes, and when to book.",
      datePublished: "2026-10-13",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.org/blog/how-to-choose-a-wedding-caterer",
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

          <p className="section-label mb-4">Wedding Vendors</p>

          <h1
            className="font-display leading-tight mb-6"
            style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 400, color: "#2C2416", lineHeight: 1.15 }}
          >
            How to Choose a Wedding Caterer in the North Country, NY
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              October 13, 2026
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
              Food is one of the things guests remember most about a wedding — and it's often one of the largest line
              items in your budget. Learning <strong>how to choose a wedding caterer</strong> in the North Country
              means more than picking the tastiest menu. It means finding a team that can handle your venue, your guest
              count, your dietary needs, and the local logistics that come with a rural Upstate NY celebration. Here's
              how to get it right.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Questions to Ask a Caterer Before You Book
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A great caterer will welcome these questions. If any of them make a vendor uncomfortable, that's a red
              flag worth paying attention to.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Tastings and Menu Flexibility
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask whether a tasting is included (and how many people can attend), how far in advance it happens, and how
              flexible the menu is. Can they adapt dishes seasonally or work with a family recipe you love? Find out
              whether the tasting reflects the actual menu you'll be served or a limited showcase selection.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Staffing and Service Style
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Service style shapes both the feel of your reception and the cost. <strong>Plated</strong> dinners feel
              formal and require more staff; <strong>buffet</strong> and <strong>family-style</strong> service are more
              relaxed; <strong>food stations</strong> keep guests mingling and moving. Ask how many servers, bartenders,
              and kitchen staff they'll bring for your guest count, and confirm whether gratuity and service charges are
              already built into the quote.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Dietary Needs and Allergies
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              With so many guests managing gluten-free, vegetarian, vegan, nut-free, or other dietary needs, ask how the
              caterer handles these. Do they offer dedicated options, and do they prevent cross-contamination in the
              kitchen? A thoughtful caterer will have a clear, confident answer.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Rentals, Bar, and Venue Logistics
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Catering is rarely just food. Ask what they provide versus what you'll need to rent — tables, linens,
              china, flatware, glassware, warming equipment, and serving pieces. If you're hosting at a barn, farm,
              backyard, or lakeside venue without a full kitchen, find out how they'll handle cooking, power, and water.
              Also ask about bar service: do they offer an open bar, a hosted or consumption bar, or a dry-hire option
              with a licensed bartender?
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Compare Catering Quotes Like for Like
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Catering quotes can look wildly different even when the food is similar. To compare fairly, break each
              quote into the same categories and line them up side by side:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc"><strong>Per-person food cost</strong> — and exactly what dishes it covers</li>
              <li className="list-disc"><strong>Service charge</strong> — often 18–22% at many caterers, so confirm the number</li>
              <li className="list-disc"><strong>Sales tax</strong> — easy to forget, and it applies to food and service</li>
              <li className="list-disc"><strong>Gratuity</strong> — built in or added on top?</li>
              <li className="list-disc"><strong>Staffing costs</strong> — enough servers for your guest count</li>
              <li className="list-disc"><strong>Rentals</strong> — included or billed separately?</li>
              <li className="list-disc"><strong>Bar service</strong> — packages, corkage, and bartender fees</li>
              <li className="list-disc"><strong>Travel fees</strong> — often charged based on your venue's distance</li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              One quote might look cheaper up front but exclude rentals and taxes, while the more expensive-seeming one
              bundles everything together. Always compare the final all-in number for a realistic guest count before you
              decide. For help building the rest of that budget, see our guide on{" "}
              <Link to="/blog/how-to-create-a-wedding-budget" style={linkStyle}>
                how to create a wedding budget
              </Link>
              .
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              When to Book Your Caterer
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              In the North Country, the best caterers book quickly, especially during peak summer and early-fall dates.
              The general timeline: secure your venue first, then book your caterer within a few weeks of locking in the
              date — typically <strong>nine to twelve months before the wedding</strong> for peak season. Popular
              vendors can fill their calendar a year or more out, while off-season and weekday dates give you a bit more
              breathing room. Don't wait until you've finalized every other vendor; catering and venue are the two
              biggest pieces, and they set the rhythm for everything else.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How a Wedding Planner Helps With Catering
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A planner takes the guesswork out of choosing and managing your caterer. We know which local vendors
              deliver consistently, keep them in mind for your venue and guest count, and translate their quotes so you
              can see exactly what you're paying for. We coordinate the timeline so dinner flows smoothly, manage the
              details on the day, and act as the single point of contact so you're not fielding questions during your
              reception. Explore our{" "}
              <Link to="/#services" style={linkStyle}>wedding planning services</Link> to see what's included, or walk
              through the{" "}
              <Link to="/#process" style={linkStyle}>planning process</Link> we follow with every couple.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Choosing the right caterer comes down to great food, clear pricing, and a team that fits the way you want
              your day to feel. Ask the right questions, compare quotes honestly, book early, and lean on a local planner
              who knows the North Country vendor scene. Have more questions? Browse our{" "}
              <Link to="/faq" style={linkStyle}>wedding planning FAQs</Link> or{" "}
              <Link to="/#contact" style={linkStyle}>reach out to start planning</Link>.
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
                  When should I book a wedding caterer in the North Country?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Once your venue is booked, aim to secure your caterer within a few weeks — generally nine to twelve
                  months before a peak-season wedding. Popular vendors fill their calendars fast, so earlier is always
                  safer.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What should a catering quote include?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  A complete quote should list per-person food cost, service charge, sales tax, gratuity, staffing,
                  rentals, bar service, and any travel fees. Compare the all-in total, not just the per-person food
                  price.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do wedding caterers handle dietary restrictions?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Most reputable caterers offer gluten-free, vegetarian, vegan, and allergy-friendly options. Ask how
                  they prepare these dishes and how they prevent cross-contamination in the kitchen.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do I need a caterer if my venue has an in-house kitchen?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Not always — some venues include catering, while others allow you to bring in an outside caterer for a
                  fee. Check your venue's policy on preferred or required caterers before you start your search.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to find the perfect North Country caterer for your day?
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