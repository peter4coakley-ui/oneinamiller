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

export default function DoYouNeedAWeddingPlannerPost() {
  useSeo({
    title: "Do You Need a Wedding Planner? Day-of vs Month-of vs Full",
    description:
      "Do you need a wedding planner or coordinator? Compare day-of, month-of, and full planning — what each covers and costs, from a North Country, NY planner.",
    path: "/blog/do-you-need-a-wedding-planner",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Do You Need a Wedding Planner? Day-of vs Month-of vs Full Planning",
      description:
        "Do you need a wedding planner or coordinator? Compare day-of, month-of, and full planning — what each covers and costs, from a North Country, NY planner.",
      datePublished: "2026-10-21",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      url: "https://oneinamillerevents.org/blog/do-you-need-a-wedding-planner",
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
            Do You Need a Wedding Planner? Day-of vs Month-of vs Full Planning
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              October 21, 2026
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
              <strong>Short answer: not every couple needs a wedding planner, but almost every couple needs someone
              who owns the wedding day itself.</strong> If you're organized, have the time, and genuinely enjoy the
              planning work, you can build your own wedding and still hand off the final stretch. What most couples
              actually need is not a planner from day one — it's a clear answer to one question: who is responsible when
              the schedule starts slipping? Here in the North Country, we offer three levels that answer that question
              differently, and each one is a real, published package — not a sales pitch.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What a Wedding Planner Actually Does
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A planner works for you. That single sentence is the whole difference between planning and the coordination
              you may already get from your venue. Planning means building the event: the budget structure, the vendor
              shortlist, the design direction, the timeline, the layout, the contingency for rain, and the phone calls
              you don't want to make. Coordination means executing what's already built.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              At One in a Miller Events, that distinction shapes every package. Chelsea Miller is a certified planner
              serving the North Country and Upstate New York, and the team includes Josh (assistant and co-owner),
              Victoria, Amber, Katie, and Meredith — so on the day, there's more than one set of hands and eyes on the
              room.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Three Levels, Explained
            </h2>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Day-of Coordination — "The Big Day" ($800)
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              You've planned the wedding. You hire us to run it. We step in about two weeks out to build and confirm the
              timeline, take over vendor communication, and learn your plan in detail — then we're on site for the day
              itself, managing setup, the ceremony, transitions, and the details that nobody wants to think about during
              dinner. This is the level that suits couples who have the venue, the vendors, and the vision already
              locked in.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Month-of Coordination — "Forever and Always" ($1000)
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The final weeks are where plans either tighten up or fall apart. Month-of means we take the wheel earlier
              in that stretch: confirming vendors, tightening the timeline, chasing the outstanding decisions, and
              handling the logistics that pile up in the last month — plus full coordination on the day. If you've done
              the planning but you're staring at a long list of loose ends and no time to chase them, this is usually the
              honest fit.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Full-Service Planning — "Ever After" ($1500)
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Full-service starts at the beginning — engagement through the wedding weekend. That means budget guidance,
              vendor recommendations and introductions, design direction, contract review, timeline and layout, rehearsal,
              and coordination on the day. It's the right choice when you're planning from a distance, working a demanding
              schedule, or simply want to enjoy being engaged instead of managing a project.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Personalized Guidance Coaching &amp; Timeline Creation ($100 per session)
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Some couples don't want to hand anything over — they want a professional's eyes on the plan. Coaching is
              built for that: you bring the questions, we work through them together, and you leave with a timeline and
              clearer decisions. It's also a good way to test whether you and a planner work well together before booking
              a bigger package.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Decide Which Level Fits
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Rather than starting with budget, start with three questions: How much of the wedding is already decided?
              Who is physically available in the final two weeks? And how complicated is the day itself?
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Day-of is probably enough if…
            </h3>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">Your venue and all major vendors are booked and contracted</li>
              <li className="list-disc">The guest list is settled and your family is genuinely helping, not "helping"</li>
              <li className="list-disc">One person can be reachable and decisive on the day without being pulled in ten directions</li>
              <li className="list-disc">The day is single-location, or the moves between locations are simple</li>
            </ul>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Month-of is usually the honest answer if…
            </h3>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">You've planned well, but the final month is a wall of confirmations and small decisions</li>
              <li className="list-disc">You're coordinating with a venue that requires you to bring vendors in</li>
              <li className="list-disc">You're hosting out-of-town guests and family logistics are becoming a second job</li>
              <li className="list-disc">You want the timeline built by someone who does this weekly, not once</li>
            </ul>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Full-service makes sense when…
            </h3>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">You're planning from outside the North Country and can't tour venues easily</li>
              <li className="list-disc">The design side is the part you feel least confident about</li>
              <li className="list-disc">You have a multi-part day — ceremony, separate reception, after-party</li>
              <li className="list-disc">You want one point of contact from the very first decision</li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A quick note on the numbers: the published prices above are what our packages cost, and they're worth
              weighing against the hours you'd otherwise spend chasing vendors, comparing quotes, and rebuilding a
              timeline. If you want to see the rest of the planning picture, our{" "}
              <Link to="/#services" style={linkStyle}>wedding planning services</Link> page lays out each package, and
              our{" "}
              <Link to="/blog/how-to-create-a-wedding-budget" style={linkStyle}>
                guide to building a wedding budget
              </Link>{" "}
              shows where planning sits inside the overall spend.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              "My Venue Has a Coordinator" — Why That Isn't the Same Thing
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the most common reason couples skip planning, and it's worth being direct about it. A venue
              coordinator works for the venue. Their job is to protect the building, the schedule, and the venue's
              policies — which is a real job, and a good one. What they are not doing is working for you: they generally
              won't manage your other vendors, build your personal timeline, chase your family for photos, or make a call
              that favors your experience over the venue's rules.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On a practical level, that shows up like this: the caterer needs a decision about when to release the
              tables, and the venue coordinator refers them to you. Your photographer wants the couple for sunset photos,
              and the band is due to start. Nobody's wrong — there's just no one whose job is to hold the whole day.
              We work alongside venue coordinators regularly; the difference is simply whose interests we're protecting.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Actually Happens When Nobody Owns the Day
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The failure mode is rarely dramatic. It's quieter than that. It's a guest asking the bride a question about
              seating while she's getting her dress zipped. It's the couple holding a phone at 2pm on their wedding day
              because the rental delivery is late. It's a ceremony starting eighteen minutes behind, which quietly pushes
              dinner, toasts, and the dance floor later and later until the night runs out of time. It's a parent spending
              the reception troubleshooting instead of celebrating.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              None of that means the day is ruined. It means the couple worked through their own wedding. That's the
              trade being made when there's no coordinator — and it's the reason day-of coordination is the package most
              couples end up needing, even the ones who plan everything themselves.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              When You Genuinely Don't Need One
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If your wedding is very small — a backyard gathering, a small ceremony with lunch afterward, no vendor
              choreography to speak of — a full coordination package can be more structure than the day needs. The same
              is true if your venue handles everything in-house and someone you trust is genuinely capable of running the
              schedule without being a guest who misses the ceremony. In those cases, a coaching session to pressure-test
              your timeline is often the more sensible spend. We'll tell you that plainly if it's your situation.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Couples Usually Ask Next
            </h2>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Is day-of coordination actually enough?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              For a couple who has finished the planning and only needs the day executed, yes. It becomes not enough when
              the planning isn't finished — if vendors are still unconfirmed or the timeline doesn't exist yet, month-of
              is the better starting point.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              What does month-of actually include that day-of doesn't?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Time and outreach. Month-of adds earlier involvement in the final weeks — confirming vendors, closing out
              open decisions, and tightening the timeline — rather than picking everything up two weeks before.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Will you work with our venue's coordinator?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Yes, and we'd rather coordinate with them than around them. Most venue coordinators are relieved to have a
              planner on the couple's side handling vendor questions and the personal details.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              How far in advance should we book?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Earlier is better, especially for peak summer and early-fall dates in the North Country. For coordination
              packages, the practical floor is a few months out — enough time to learn the plan properly. For full-service
              planning, the earlier the better, since vendor selection is where the most value sits.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're still deciding, our{" "}
              <Link to="/faq" style={linkStyle}>wedding planning FAQs</Link> cover the questions we hear most, and our{" "}
              <Link to="/#process" style={linkStyle}>planning process</Link> walks through how the work actually unfolds.
              You can also browse more posts on the{" "}
              <Link to="/blog" style={linkStyle}>wedding planning blog</Link>.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're not sure which level fits your wedding, send a note to{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>{" "}
              with your date, venue, and what's already booked. We'll tell you honestly which package makes sense — even
              if the answer is the smallest one.
            </p>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Not sure which level fits your day? Let's talk it through.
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