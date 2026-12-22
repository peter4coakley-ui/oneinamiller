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

export default function WeddingSeatingChartGuidePost() {
  useSeo({
    title: "How to Build a Wedding Seating Chart That Works",
    description:
      "A wedding planner's practical guide to building a seating chart: when to start, how to group guests, tricky family situations, and final checks.",
    path: "/blog/wedding-seating-chart-guide",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Build a Wedding Seating Chart That Works",
      description:
        "A wedding planner's practical guide to building a seating chart: when to start, how to group guests, tricky family situations, and final checks.",
      datePublished: "2026-10-28",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      mainEntityOfPage:
        "https://oneinamillerevents.org/blog/wedding-seating-chart-guide",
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
            How to Build a Wedding Seating Chart That Works
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              October 28, 2026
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
              Don't build the seating chart until your RSVPs are in. Guessing at the number of guests almost always
              means redoing the whole thing — different table count, different room layout, different groupings. Wait
              for real replies, then start with the venue's floor plan and actual table sizes, group guests by the
              circles they already belong to, keep couples and plus-ones together, and leave a little breathing room at
              each table instead of squeezing it to capacity.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              When to Start, and Why Waiting for RSVPs Matters
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Most couples want to start seating the day save-the-dates go out. Resist that. Before the RSVP deadline,
              the best thing you can do is build a rough <strong>guest list</strong> — not a chart. Group everyone into
              loose columns: "definitely coming," "probably coming," "invited out of obligation," and "kids." That list
              helps you sanity-check your table count with the venue, nothing more.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Once your reply date passes, give yourself about a week of grace for stragglers, then chase the ones you
              actually need answers from — usually the people whose seat affects a whole table. Late replies get placed
              at the end, in your buffer seats, and that's fine. If a no-show surprises you on the day, your venue can
              almost always pull a chair. What they can't fix is a chart you rebuilt four times in one week.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Two Things You Need First
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              You cannot seat a room you haven't measured. Ask your venue for their real floor plan — not a brochure
              sketch — plus the exact table sizes and capacities they use, usually 8s, 10s, or rounds of 12. Then ask
              where the fixed points are: the dance floor, the bar, the head table, the buffet or serving stations, the
              exits, and the restrooms.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Those fixed points decide more than you'd think. A table next to the dance floor is the fun table for some
              guests and a nightmare for grandparents. A table beside the bar gets constant foot traffic. A table near
              the doors catches every draft. In a tent, the walls and any heaters matter too. Sketch the room once with
              everything in place and you'll place tables in ten minutes instead of two hours.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Group Guests by Circles, Not by Perfect Logic
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Every guest belongs to a circle: family, college friends, work friends, the group from the gym, the
              neighbors who watched you grow up. Seat people inside their circle first. It's not about finding the
              theoretically perfect combination — it's about making sure nobody spends dinner making small talk with
              strangers.
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Keep couples and plus-ones together.</strong> Always. Splitting a couple to make the numbers
                work is the fastest way to have a miserable guest.
              </li>
              <li className="list-disc">
                <strong>Give the person who knows no one a job.</strong> Seat them next to someone warm and talkative,
                or better, seat two "knows no one" guests beside each other — that pairing almost always works.
              </li>
              <li className="list-disc">
                <strong>Mix where it helps, not where it risks.</strong> Two circles that already overlap socially can
                share a table. Two circles that have never met probably shouldn't, unless there's a natural introducer
                at the table.
              </li>
              <li className="list-disc">
                <strong>Don't build a "leftovers" table.</strong> If one table is just the names nobody knew where to
                put, rebuild it. Guests can tell.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Place the VIP Tables First
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Start with the head table, then parents, then grandparents and any guests with mobility needs, then build
              the rest of the room around them. Most North Country venues handle the head table one of three ways: a
              long table for the couple and wedding party, a sweetheart table for the two of you with the party at a
              nearby table, or a mix. A sweetheart table is the easiest to place and gives you a few minutes alone
              together. A long head table needs to be positioned so the wedding party can actually get out — check the
              walkway to the buffet and the dance floor before you commit.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              For parents and grandparents: sightlines first. They should be able to see the head table, the toasts, and
              the first dance without turning around. Keep them away from the speakers — a table near a stack of
              speakers is rough on anyone with hearing aids — and away from doors and windows where the temperature
              swings. If a grandparent uses a walker or wheelchair, give them a clear route to an exit and don't tuck
              them into a corner the caterer needs to reach.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Handle the Situations That Stall Most Charts
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is where seating charts sit unfinished for weeks. A few practical answers:
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Divorced or estranged parents.</strong> Seat them at separate tables with their own sides of the
              family, ideally with the dance floor or a walkway between them. Tell your photographer and your caterer
              the plan ahead of time so nobody accidentally walks one parent into the other during photos or service.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Feuds.</strong> Don't try to broker peace at your wedding. Put distance between them, don't put
              them on the same side of the room, and don't seat a mutual friend between them as a buffer unless that
              friend has volunteered. You don't owe anyone an explanation for where they sat.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Late RSVPs.</strong> Hold two or three buffer seats spread across different tables rather than one
              empty table. Late guests then slot in without a rebuild.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Children.</strong> Most couples seat kids with their parents, and that's usually right — it keeps
              parents relaxed. If you're hosting a lot of children, a separate kids' table near the parents (not in
              another room) works well. Decide before you build, because a kids' table changes the count at every
              surrounding table.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Vendor meals.</strong> Ask your caterer whether vendor meals are included and where your
              photographer, DJ, and planner will eat. They need a spot, usually out of the main room. If you're not
              sure, put it on the question list for your caterer.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Mobility needs.</strong> Ask directly rather than assuming. A guest who uses a wheelchair needs a
              seat with a clear path, not one wedged between two chairs. This is one of the few seating questions worth
              asking a guest about in advance.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Build It in Versions and Check It Twice
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Build the chart digitally first — a plain spreadsheet or a free seating tool is plenty. Work in versions
              labeled by date so you can go back when a change breaks something else. Once it feels right, lock it:
              stop moving people unless something real changes. Then share the final version with your venue and your
              caterer so their setup crew is working from the same numbers you are.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Place cards come last. Once the chart is locked, print cards by table, not alphabetically, then bundle
              them by table so setup is a matter of laying out stacks instead of hunting for names. Our{" "}
              <Link to="/blog/wedding-planning-checklist-north-country-ny" style={linkStyle}>
                wedding planning checklist for North Country brides
              </Link>{" "}
              puts this at the one-month mark, which is about right.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Final Walk-Through Checks
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Walk the room one more time with the finished chart in hand. Check that table numbers run in a sensible
              order from the entrance — guests shouldn't have to cross the whole room to find table 2. Check the route
              from the entrance to the farthest table. Check the accessibility path to the buffet, the bar, and the
              restrooms. Confirm the head table placement still matches what your venue has on file. And decide who
              physically holds the final chart on the wedding day — usually your planner or coordinator, with a copy
              for the venue and the caterer. For the timing side of that day, our{" "}
              <Link to="/blog/wedding-day-timeline-north-country-ny" style={linkStyle}>
                wedding day timeline guide
              </Link>{" "}
              walks through how dinner service, toasts, and dancing line up.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Where a Planner Fits In
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Seating is one of those details a planner can quietly take off your plate — and it's also one plenty of
              couples handle themselves. Here's honestly where each of our packages touches it.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Month-of Coordination</strong> reviews your details, finalizes timelines, and communicates with
              vendors through the final weeks. If your chart is mostly built but the tricky table won't resolve, that
              review is where it gets sorted. <strong>Day-of Coordination</strong> starts two weeks before the wedding —
              finalizing the timeline, confirming vendors, coordinating logistics, and managing the day itself. By then
              the chart exists; what we do is make sure the venue sets it correctly and that place cards, escort cards,
              and vendor meals all land where they should. <strong>Full-Service Planning</strong> covers vendor
              selection, budget assistance, design direction, timeline development, and wedding-day execution from
              engagement onward — so seating gets built alongside the floor plan, the rentals, and the design rather
              than at the end as a scramble.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              And if you only want help with the chart itself, our{" "}
              <Link to="/#services" style={linkStyle}>Coaching &amp; Timeline Creation</Link> sessions are $100 each —
              a good fit for a couple who has the plan mostly in hand. Not sure which level makes sense? Our{" "}
              <Link to="/blog/day-of-coordinator-vs-full-service-planner" style={linkStyle}>
                comparison of day-of coordination and full-service planning
              </Link>{" "}
              lays out the difference.
            </p>

            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A seating chart is never perfect, and it doesn't need to be. It needs to be done, checked against the real
              room, and handed to someone who'll run it on the day. If you'd like a second set of eyes on yours — or
              help building it from scratch —{" "}
              <Link to="/#contact" style={linkStyle}>get in touch through our contact page</Link> or email Chelsea
              directly at{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>
              . We plan weddings across New York's North Country and Upstate NY.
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
                  Do couples have to be seated together?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Yes — seat people who came together next to each other. The exception is a wedding party member seated
                  at the head table while their partner sits at a nearby table; if you go that route, put the partner
                  with people they know and tell them the plan ahead of time.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What if a guest RSVPs late?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Keep two or three buffer seats spread across different tables so a late reply slots in without
                  rebuilding. Confirm the addition with your caterer as soon as you know — the meal count usually has a
                  cutoff, and that cutoff is earlier than you'd expect.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Should children sit with their parents?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Usually yes. A separate kids' table works if it's near the parents rather than in another room, and if
                  you're comfortable with a little chaos at that table. Decide before you build the chart, since a kids'
                  table changes the count at every surrounding table.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  When should the seating chart be final?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Aim for two to three weeks before the wedding — early enough that place cards can be printed and the
                  venue and caterer can work from final numbers, late enough that most replies are in. After that, only
                  change it if something real changes.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Want a hand with your seating chart and the rest of the day?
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