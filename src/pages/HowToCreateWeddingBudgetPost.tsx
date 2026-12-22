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

export default function HowToCreateWeddingBudgetPost() {
  useSeo({
    title: "How to Create a Wedding Budget That Actually Works",
    description:
      "A realistic, step-by-step guide to building a wedding budget for Upstate NY couples — how to prioritize, where costs hide, and how to stay on track.",
    path: "/blog/how-to-create-a-wedding-budget",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Create a Wedding Budget You Can Actually Stick To",
      description:
        "A realistic, step-by-step guide to building a wedding budget for Upstate NY couples — how to prioritize, where costs hide, and how to stay on track.",
      datePublished: "2026-09-22",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.com/blog/how-to-create-a-wedding-budget",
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
            How to Create a Wedding Budget You Can Actually Stick To
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              September 22, 2026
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
              If you've ever stared at a spreadsheet full of wedding quotes and felt your stomach drop, you're not
              alone. Learning <strong>how to create a wedding budget</strong> isn't about pinching every penny — it's
              about deciding, on purpose, where your money goes so you can spend joyfully on the things you actually
              care about. Here's the honest, practical approach I walk every North Country and Upstate NY couple
              through, step by step.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Start With Your Real Total Number
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Before you look at a single venue or dress, sit down and write down one number: the total you have to
              spend. This isn't the number you wish you had — it's the real one. Include every contribution you know
              about, whether it's from you, your partner, or family members who have offered to help. Have an honest
              conversation early about who is contributing and what, if anything, they'd like a say in. Naming your
              real ceiling up front prevents the slow, painful creep where each "small" upgrade quietly adds up to a
              number you never agreed to.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Then give yourself a buffer — I recommend holding back about five to ten percent of your total for the
              things you can't predict. Every wedding has a few surprises, and a buffer turns a crisis into a minor
              blip.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Allocate the Big-Ticket Items First
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Once you know your total, divide it across categories before you start booking anything. As a rough
              starting point, most couples spend roughly 40–50 percent on the venue and catering, 10–12 percent on
              photography and videography, and the rest on florals, attire, music, rentals, stationery, and the
              planner. These aren't rules — they're a skeleton you can stretch and squeeze to match your priorities.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "23px" }}>
              Venue and Catering
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is almost always the largest line item, and your guest count drives it more than anything else. In
              the North Country, barn venues, lakeside lodges, and historic estates each carry different pricing, so
              touring a few before you commit helps you understand what your number actually buys.
            </p>
            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "23px" }}>
              Photography
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The cake gets eaten and the flowers fade, but your photos last a lifetime. This is one category where I'd
              encourage couples not to cut corners — and the best regional photographers book early, which is why
              budgeting for them up front matters.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Hidden Costs Couples Forget
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is where budgets quietly fall apart. The numbers on your vendor contracts are rarely the final
              numbers, so build a line for each of these from the very start:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">Sales tax, which applies to most wedding services and rentals</li>
              <li className="list-disc">Service charges and admin fees, often 18–22 percent on top of catering</li>
              <li className="list-disc">Gratuities for your vendors and venue staff</li>
              <li className="list-disc">Alterations and steaming for your dress, plus suit tailoring</li>
              <li className="list-disc">Your marriage license, and any officiant fees</li>
              <li className="list-disc">Delivery, setup, and breakdown fees for rentals and florals</li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              When you add these up, they can easily account for another ten to fifteen percent above your quotes. If
              you forget about them, you'll feel it later. If you plan for them now, they're simply part of the plan.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Simple Ways to Trim Without Sacrificing the Day
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Trimming a budget isn't about making your wedding feel smaller — it's about being deliberate. Start by
              naming your top three priorities, the things you'd regret missing. Protect those completely, and be
              willing to flex everywhere else. An off-season or weekday date can meaningfully lower venue and vendor
              pricing, and a slightly smaller guest list reduces cost across nearly every category at once. Rethinking
              one or two high-cost details — a smaller statement centerpiece, a curated playlist instead of a full
              band — frees real money without anyone noticing the difference.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              When a Planner or Coaching Session Pays for Itself
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Here's the thing nobody tells you: a good planner often saves you more than they cost. We know what things
              actually should cost in this region, which vendors are worth their rates, and where couples routinely
              overspend without realizing it. Catching a single over-priced contract, or steering you away from a
              too-big "small" upgrade, can offset a planning fee entirely. If a full{" "}
              <Link to="/#services" style={linkStyle}>wedding planning package</Link> feels like more than you need, a
              focused{" "}
              <Link to="/#services" style={linkStyle}>coaching and timeline session</Link> gives you expert eyes on your
              budget and plan without the full commitment. Either way, the goal is the same: spend with confidence, and
              never wonder later whether you got it wrong.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Whatever your budget looks like, it should feel like yours — and it absolutely can. If you'd like help
              building a plan that matches your numbers and your priorities, we'd love to walk through it with you.
              We proudly{" "}
              <Link to="/#contact" style={linkStyle}>plan weddings for couples across the North Country and Upstate NY</Link>,
              and it all starts with a simple conversation.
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
                  Pricing depends on the level of service. Full-service planning, month-of coordination, and day-of
                  coordination all fall at different price points, so there's usually an option that fits most budgets.
                  For specific package rates, reach out and we'll share current pricing for your date.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is a planner worth it on a tight budget?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Often, yes. Even a single coaching session can help you avoid costly mistakes, negotiate with vendors,
                  and spot hidden fees before you sign. A planner's local knowledge frequently saves more than the fee
                  itself, especially when you're working with a smaller total.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What percentage of a wedding budget goes to the venue and catering?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Most couples allocate roughly 40–50 percent of their total to the venue and catering combined. Your
                  guest count is the biggest driver, so trimming the list is one of the fastest ways to free up budget
                  elsewhere.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What should I budget for hidden costs?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Plan on roughly ten to fifteen percent above your quoted vendor totals to cover taxes, service fees,
                  gratuities, alterations, and delivery charges. Keeping a small buffer on top of that means surprises
                  never derail your day.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Ready to build a budget you feel good about?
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