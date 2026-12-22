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

export default function MicroWeddingPlanningPost() {
  useSeo({
    title: "Micro Wedding Planning in the North Country, NY",
    description:
      "What really changes when your North Country guest list shrinks — budget, venues, vendor minimums, timeline and the planning help you still need.",
    path: "/blog/micro-wedding-planning-north-country-ny",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "Micro Wedding Planning in the North Country, NY",
      description:
        "What really changes when your North Country guest list shrinks — budget, venues, vendor minimums, timeline and the planning help you still need.",
      datePublished: "2026-11-11",
      dateModified: "2026-11-11",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      mainEntityOfPage:
        "https://oneinamillerevents.org/blog/micro-wedding-planning-north-country-ny",
      url: "https://oneinamillerevents.org/blog/micro-wedding-planning-north-country-ny",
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
            Micro Wedding Planning in the North Country, NY
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              November 11, 2026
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
              A micro wedding is a deliberately small celebration — there's no official cutoff, but most couples mean a
              few dozen guests or fewer, sometimes far fewer. Here's the part that surprises people: catering and
              rentals scale down, but the planning work doesn't disappear. You still have venue minimums to weigh,
              vendors to coordinate, a timeline to build and guests to look after. What changes is the shape of the
              planning, not the need for it. A smaller guest list gives you more room to be selective, and it's usually
              the couples who assume "small means simple" who end up doing the most scrambling in the final month.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Counts as a Micro Wedding — and How It Differs From an Elopement
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              There's no rulebook, which is exactly why the term gets used loosely. In practice, a micro wedding is a
              full wedding day — ceremony, some kind of reception, food, music, photos — with a guest list trimmed to
              the people who genuinely matter. Thirty guests at a tented reception is a micro wedding. So is sixty.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              An elopement is a different animal. It's usually just the two of you, or the two of you plus a handful of
              people, often with no reception at all. The distinction matters because it changes what you're planning.
              An elopement is largely about the ceremony and the photos. A micro wedding still has a guest experience to
              design: seating, a meal, a bar, a schedule, someone hosting.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're torn between the two, ask yourself whether you'd regret not having your people in the room. That
              answer usually settles it faster than any guest-count formula.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Where the Budget Actually Changes — and Where It Doesn't
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Shrinking the guest list saves money in predictable places and almost nowhere else. The per-person line
              items — catering, place settings, chairs, favors, invitations — drop roughly in proportion to headcount.
              That's real, and it's usually the biggest reason couples choose this route.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              What doesn't shrink: the photographer, the officiant, the DJ or musicians, the florist's design time, the
              venue fee in many cases, and your own hours of planning. A photographer who covers a full day charges
              close to the same for thirty guests as for a hundred and fifty, because the day is the same length.
              Vendors who travel to a rural North Country venue charge travel regardless of how many people are waiting.
              And plenty of venues have a food-and-beverage minimum rather than a per-head price — a smaller guest list
              can mean you're paying the minimum for fewer people, which quietly eats the savings you thought you'd
              banked.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              So before you count on a smaller total, ask each venue and each caterer the same question in writing: is
              this a per-person quote or a minimum? If you're building the numbers from scratch, our guide to{" "}
              <Link to="/blog/how-to-create-a-wedding-budget" style={linkStyle}>
                creating a wedding budget you can actually stick to
              </Link>{" "}
              walks through allocating the big-ticket items first and the hidden costs — service charges, gratuities,
              taxes, delivery — that don't shrink with the guest list.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Why a Small Guest List Is Not Less Planning
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the thing we see most often. A couple decides to invite forty people instead of a hundred and
              fifty, assumes the workload drops by the same ratio, and then discovers they still need every single piece
              of the day to work.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The venue still has to be opened, set, decorated and closed. Vendors still need arrival times, load-in
              instructions and a point of contact. The ceremony still needs a sequence, a processional order and someone
              to cue the music. Dinner still needs a plan for when it lands and who's releasing tables. Somebody still
              has to be the person the caterer asks "where do you want the cake?" at 4:12pm.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              What a smaller wedding does is reduce the number of variables, not the number of tasks. Fewer guests means
              fewer seating problems and a shorter dinner service. It doesn't mean the day runs itself — someone still
              has to own it. And in a small wedding, that "someone" is very often the couple, because there's an
              assumption that it's casual enough not to need help. That's how you end up doing logistics during your
              own cocktail hour.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What a Small Wedding Makes Possible in the North Country
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the good part, and it's genuinely specific to this region.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Venues that don't take large parties open up.</strong> A lot of the most beautiful spaces up here —
              a barn with a long table, a lakeside property, a tent in a meadow — simply can't hold a hundred and fifty
              people comfortably. At forty guests, they become options instead of compromises.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Your money goes into the details.</strong> Fewer place settings means you can afford the florals
              you actually wanted, a longer table with real linens, a dessert display instead of a giant cake. We've
              worked weddings with rustic dessert tables and long tented receptions with greenery runners and gold
              candlesticks — the kind of styling that reads as intentional rather than scaled-down.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>You can be outside, properly.</strong> A lakeside ceremony arch or a sparkler send-off outside a
              barn works beautifully with a smaller group. If that's the plan, read our guide to{" "}
              <Link to="/blog/outdoor-wedding-north-country-ny" style={linkStyle}>
                planning an outdoor wedding in the North Country
              </Link>{" "}
              first — the short season and fast-moving weather are the two things that catch couples out, and neither
              gets easier with fewer guests.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Arbor logistics get simpler.</strong> Josh builds and assembles the arbors we rent for the day, so
              an outdoor ceremony setup is something we handle rather than hand off. With a smaller group, the ceremony
              space can be set exactly where the light is best.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Which Level of Planning Help Fits a Micro Wedding
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Our packages aren't graded by guest count — they're graded by how much of the work you want to hand over.
              That's actually convenient here, because a micro wedding can land anywhere on the scale.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Coaching &amp; Timeline Creation, $100 per session.</strong> For couples who have the venue and the
              vendors and mostly want a professional eye — a sanity check on the plan, help sequencing the day, or a
              detailed wedding-day timeline built properly. This is a legitimate way to plan, not a downgrade. If your
              wedding is genuinely simple and you have the time, this is often the honest recommendation.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Day-of Coordination, "The Big Day," from $800.</strong> Work begins two weeks out: we finalize the
              timeline, confirm vendor details, coordinate logistics and prepare, then manage the wedding day itself.
              For a small wedding where everything is booked but nobody wants to be the one holding the clipboard, this
              is usually the right fit.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Month-of Coordination, "Forever and Always," from $1,000.</strong> For couples with the venue and
              key vendors secured who want more than the final two weeks — detail review, timelines and vendor
              communication across the closing weeks.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Full-Service Planning, "Ever After," from $1,500.</strong> Vendor selection, budget assistance,
              design direction, timeline development and wedding-day execution. Worth it if you're starting from
              nothing, if you're planning from out of town, or if the design is the part you care most about. For a
              micro wedding, this is where the styling gets deliberate — mood boards, a color palette, the right handful
              of vendors instead of a long list.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              And an honest note: if you're having twelve people at a backyard gathering with a restaurant dinner
              afterward, you may not need any of it. We'll tell you that. If you want to think through where you land,
              our post on{" "}
              <Link to="/blog/do-you-need-a-wedding-planner" style={linkStyle}>
                whether you need a wedding planner at all
              </Link>{" "}
              breaks down day-of versus month-of versus full planning without the sales pitch.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              A Realistic Timeline for a Smaller Celebration
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A smaller wedding can absolutely be planned in less time than a large one — but the vendors who can only
              do one event a day still book out, and in the North Country the good summer and early-fall weekends go
              first. A realistic compressed timeline looks like this:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Eight to ten months out:</strong> set the total budget, decide the guest list, book the venue and
                date, then immediately book the photographer, caterer and officiant.
              </li>
              <li className="list-disc">
                <strong>Six months out:</strong> florist, music, attire, and a working sense of the design. If you're
                using a tent, that conversation happens now, not later.
              </li>
              <li className="list-disc">
                <strong>Three months out:</strong> invitations or a digital equivalent, menu decisions, rentals,
                transportation if guests are traveling.
              </li>
              <li className="list-disc">
                <strong>Two months out:</strong> final headcount, seating or a deliberate decision not to have assigned
                seats, and the first full draft of the timeline.
              </li>
              <li className="list-disc">
                <strong>Two to four weeks out:</strong> vendor confirmations, a walk-through at the venue, final
                payments, and the day-of schedule locked with arrival times.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're building the schedule itself, our planner's guide to the{" "}
              <Link to="/blog/wedding-day-timeline-north-country-ny" style={linkStyle}>
                wedding day timeline in North Country, NY
              </Link>{" "}
              includes a full sample from getting-ready through send-off, plus the seasonal timing differences that
              matter here.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Mistakes Couples Make When They Shrink the Guest List
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              These come up repeatedly, and most of them are avoidable with one conversation.
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Assuming the budget halves.</strong> It doesn't. Per-person costs drop; fixed costs don't.
              </li>
              <li className="list-disc">
                <strong>Forgetting venue minimums.</strong> A smaller guest list plus a food-and-beverage minimum can
                cost more than a larger wedding at a different venue. Ask before you fall in love.
              </li>
              <li className="list-disc">
                <strong>Cutting the coordinator.</strong> The day still needs an owner, and the smaller the wedding, the
                easier it is for that owner to accidentally become the bride or groom.
              </li>
              <li className="list-disc">
                <strong>Under-planning the guest experience.</strong> With forty people, everyone notices if there's no
                plan for the gap between ceremony and dinner.
              </li>
              <li className="list-disc">
                <strong>Inviting "just a few more."</strong> The list creeps, and by the final month you've got a
                medium wedding with a micro-wedding plan.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How to Decide If a Micro Wedding Is Right for You
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Three questions usually do it.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              First: whose absence would you feel? If the honest list of people you'd genuinely miss comes out around
              thirty or forty, a micro wedding is probably your natural shape — and inviting the rest out of obligation
              is a lot of money spent on people you won't remember being there.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Second: what do you want to spend on instead? A smaller guest list buys you a better venue, better food,
              better photography, or simply a smaller number at the end. Couples who have a clear answer to this are
              usually happier with the result than couples who shrink the list without redirecting the money.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Third: do you want a party or an intimate dinner? Both are good weddings. They're just different days, and
              the styling, the venue and the timeline follow from that choice.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're weighing it, we're glad to talk it through — no pressure either way. Our process starts with a
              discovery call about your vision and your story, then a personalized proposal outlining services,
              investment and a preliminary direction, then design and curation with mood boards, color palettes, vendor
              recommendations and a detailed timeline. On the day, we're there from first light to last dance.{" "}
              <Link to="/#contact" style={linkStyle}>Send us a note through our inquiry form</Link> or email Chelsea at{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>
              . We plan weddings across New York's North Country and Upstate NY, and the form just asks for your name,
              email, event date, event type and a description of what you're imagining.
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
                  Do we still need a seating chart for a small wedding?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Not necessarily — but you do need a seating decision. Long tables with open seating work well at this
                  size, as long as you reserve places for parents, grandparents and anyone who needs to be near an exit.
                  What you can't skip is knowing where people will sit before the day, or you'll be the one directing
                  traffic during cocktail hour.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Can we have a smaller wedding and still use a venue that hosts large ones?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Yes, but check how it's priced. Some venues charge a flat fee and don't care about headcount; others
                  have a food-and-beverage minimum that applies regardless. Ask for the number in writing and compare it
                  against what you'd actually spend per guest. A larger venue with a minimum can sometimes cost more
                  than a smaller space with none.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Is a micro wedding cheaper than an elopement?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Usually not, because you're adding a reception — a meal, a bar, seating, music, a venue for longer
                  hours. An elopement can be lean in ways a wedding with guests can't. What a micro wedding buys you is
                  a full wedding day with the people you'd actually miss, at a cost closer to a small event than a large
                  one.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Thinking smaller for your celebration?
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