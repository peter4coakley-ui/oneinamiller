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

export default function HowToChooseWeddingFloristPost() {
  useSeo({
    title: "How to Choose a Wedding Florist in the North Country, NY",
    description:
      "The five questions that separate a florist from a flower order, what to bring to the consultation, and how to get set-up, breakdown and a reuse plan in writing.",
    path: "/blog/how-to-choose-wedding-florist-north-country",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Choose a Wedding Florist in the North Country, NY",
      description:
        "The five questions that separate a florist from a flower order, what to bring to the consultation, and how to get set-up, breakdown and a reuse plan in writing.",
      datePublished: "2026-11-26",
      dateModified: "2026-11-26",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      mainEntityOfPage:
        "https://oneinamillerevents.org/blog/how-to-choose-wedding-florist-north-country",
      url: "https://oneinamillerevents.org/blog/how-to-choose-wedding-florist-north-country",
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
            How to Choose a Wedding Florist in the North Country, NY
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              November 26, 2026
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
              Choose a wedding florist the way you choose any other vendor — by the questions you ask, not the
              pictures on their website. Ask who actually designs your pieces versus who delivers them, what time they
              arrive, whether set-up and breakdown are included, how substitutions are handled, and whether the flowers
              can be moved from the ceremony to the reception. Then get the whole proposal in writing, item by item,
              before you pay a deposit. Every florist you meet will have a beautiful grid of photos. Only one of them
              will give you clear answers to those five things.
            </p>

            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              We don't do floral design, so this isn't a pitch. We do sit in the room while flowers get planned,
              delivered and moved around, and we're usually the ones holding the timeline when a florist is running
              behind. Here's what actually separates a florist from a flower order.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Start With the Venue and the Season, Not a Mood Board
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Most couples start with Pinterest and work backwards. The better starting point is the space you've
              already booked, because what the venue provides changes what you need to buy.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If your venue already has a wooden arbor, you may only need flowers for the top of it rather than a
              full freestanding arch. If you're at long farm tables, you need low arrangements or a runner, not tall
              centerpieces that block the conversation across the table. If the room has built-in greenery or exposed
              beams and warm lighting, you can spend far less on decoration and it will still look full. And if the
              space is bright, white and empty, you'll need more to make it feel intentional. None of that is a
              florist's problem to guess at — it's a conversation you can only have if you've walked the space and can
              describe it.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Season matters just as much, and in the North Country it cuts both ways. Some things become easier and
              less expensive when they're growing nearby; others have to be brought in from somewhere else. Rather than
              guessing, ask your florist directly what's local and in season on your date, and how choosing that
              changes both the look and the price. A florist who can answer that specifically is working from real
              sourcing, not a catalog.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're still deciding on a venue, our guide to{" "}
              <Link to="/blog/how-to-choose-wedding-venue-north-country" style={linkStyle}>
                choosing a wedding venue in the North Country
              </Link>{" "}
              covers the space questions worth answering before you start talking flowers.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Five Questions That Separate a Florist From a Flower Order
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A "flower order" is when you pick arrangements from photos and someone drops them off. A florist designs
              your day. These five questions tell you which one you're talking to.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              1. Who designs the pieces, and is it the person you're meeting?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              At some shops, the person across the table is a salesperson and the designing happens in a workroom by
              someone you'll never speak to. That can work fine — but you should know, because your taste needs to
              reach the person actually holding the stems. If it's not the person you're meeting, ask how your
              preferences get communicated and who signs off on the design.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              2. Are delivery, set-up and breakdown included, or extra?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is the single most common gap between two quotes that look comparable. Delivery is a line item.
              Set-up is a line item. Coming back at the end of the night to collect vases and stands is a third line
              item. A quote that covers design only isn't wrong — it's just incomplete, and the difference shows up
              later. Get all three named in writing.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              3. What time do you arrive, and does that fit your photo timeline?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Flowers have to be in place before the first photograph that includes them. If your photographer is
              shooting the bridal party at 1:30 and the personal flowers arrive at 1:45, you have a problem that no
              one is going to solve gracefully. Ask for the arrival window, then check it against your day. Personal
              flowers for a large bridal party take real time to hand out and pin.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              4. What's the substitution policy if a stem is unavailable?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Any florist who has done this a while has had a shipment fail or a grower come up short. What matters is
              what happens next. A good policy keeps the palette, the shape and the general feel, tells you if the
              change is significant, and doesn't hand you something that clashes with everything else. A vague "we'll
              use something similar" is not a policy. Ask them to describe a time it happened.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              5. Can ceremony pieces move and be reused at the reception, and who moves them?
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              This is where a wedding gets more flowers for the same money — or where it falls apart, because nobody
              was assigned the job. Two arrangements from the ceremony arch, carried inside and set on the bar, read
              as a deliberate second look. Two arrangements sitting outside all night read as money spent. The
              difference is whether the move is written into the plan and someone owns it.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What to Bring to the Consultation
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A florist can only quote what you list. Walk in with photos of the venue space — including the parts you
              think are ugly, because those are the parts that need solving — and any photos you already have from a
              venue walkthrough. Bring a picture of the dress and the palette, since both change how the flowers should
              read. Bring a realistic budget range for flowers rather than a single number, because a range lets them
              tell you honestly what it buys.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Then bring a written list of every piece you need. Not a mood board — a list:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Personal flowers</strong> — bouquet, bridesmaids, boutonnières, corsages, flower girl, hair
                pieces.
              </li>
              <li className="list-disc">
                <strong>Ceremony</strong> — arch or arbor, aisle pieces, two large statement arrangements, welcome
                table.
              </li>
              <li className="list-disc">
                <strong>Reception tables</strong> — centerpieces by table type, plus the head table and any cocktail
                tables.
              </li>
              <li className="list-disc">
                <strong>Extras</strong> — cake flowers, bar arrangement, bathroom flowers, signage, petals.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Those extras are where quotes quietly diverge, and where a couple discovers three weeks out that the
              bathroom arrangements they assumed were included cost extra. If it's on the list, it's in the quote.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Where the Flower Budget Actually Goes
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Rank your pieces by how much they appear in photographs. That's the honest way to decide where money
              should go.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Personal flowers and the ceremony backdrop carry the day. You'll see the bouquet in every portrait, in
              every getting-ready shot, in the details your photographer spends an hour on. The ceremony backdrop is in
              every single guest photo and every wide shot, and it's also what's behind you in your vows. Those two
              things are on camera constantly, in good light, at close range.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Reception centerpieces, by contrast, are seen in low light at a distance. They matter enormously to how
              the room feels — but the camera sees less of them, and your guests are looking across them, not at them.
              That's not an argument against centerpieces. It's an argument for deciding how many tables get the
              statement version and how many get something simpler.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              And plainly: spreading a small budget across every table is how flowers end up looking sparse. Four
              generous arrangements on four tables photograph better than twelve thin ones on twelve. If the budget is
              tight, the answer is usually fewer, fuller pieces plus a lot of candlelight — which is also the honest
              thing to say out loud to your florist on day one. For a fuller picture of how flowers sit next to every
              other line item, our{" "}
              <Link to="/blog/average-wedding-cost-north-country-ny" style={linkStyle}>
                breakdown of average wedding costs in the North Country
              </Link>{" "}
              puts them in context.
            </p>

            <div className="my-10">
              <div className="w-full overflow-hidden" style={{ height: "360px" }}>
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/f54149d8-2b3c-4832-8900-a72cd56eb363_compressed_IMG_9343.webp"
                  alt="Elegant tent wedding reception with long tables, green runner, gold candlesticks and floral centerpieces"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-body text-xs mt-3" style={{ color: "#7A6A55" }}>
                Long tables, low arrangements, candlelight. Photo: Julia Kia Photography
              </p>
            </div>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Season and Sourcing in the North Country
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Our growing season is short and our weather is honest about it. That doesn't mean you can't have the
              flowers you want — it means the conversation about sourcing is worth having early, because the answer
              shapes both the look and the price.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask what's local and in season on your date, and then ask what happens if you want something that isn't.
              Anything can usually be brought in, but it's ordered further ahead, shipped in from elsewhere, and priced
              accordingly. A florist working with local growers can often build a full palette from what's actually
              available, and the result usually looks more of a piece than a list of specific stems imported one by
              one. That's a design judgment, not a compromise.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The other seasonal question is heat. A midday outdoor ceremony in high summer is hard on cut flowers
              anywhere, and it's worth asking your florist how they'd handle a bouquet that has to survive being
              carried around for hours before the ceremony even starts. Some builds are more forgiving than others.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Build a Reuse Plan, Not Just a Flower List
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Reuse is the highest-value thing on this page. Ceremony arrangements to the reception, centerpieces that
              also work as aisle pieces, flowers pulled off an arbor and moved to the head table or the bar — all of it
              adds up to a room that looks twice as decorated for the same flower budget.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              What it also takes is time and hands. Moving an arrangement means someone physically lifts it, walks it
              inside, and sets it where it belongs — during the window between the ceremony and the reception, when
              everyone is also doing photos, cocktail hour and last-minute setup. That's a ten-minute task that
              absolutely will not happen unless it's assigned.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              So put it in the day-of timeline with a name next to it. Either the florist's team stays long enough to
              do it, or a venue coordinator handles it, or it's a job your planner owns. "Someone will move them" is
              how flowers end up sitting outside in the dark. Our guide to building a{" "}
              <Link to="/blog/wedding-day-timeline-north-country-ny" style={linkStyle}>
                North Country wedding day timeline
              </Link>{" "}
              shows where a move like that fits.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What to Get in Writing
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask for an itemised proposal rather than a lump sum. A single number with "flowers" written above it
              can't be checked, adjusted or compared. An itemised one shows you what each piece costs, which is how you
              decide where to add and where to cut.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Then confirm, in the document: delivery and set-up windows; who breaks down at the end of the night and
              by when; the substitution policy; whether vases, stands, arbors and candles are rental items that go back
              or are yours to keep; and what happens to the flowers after the wedding. Some florists collect
              everything, some let you keep it, and some donate it — but you shouldn't be guessing at 11pm.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Also check the deposit and cancellation terms, and whether travel to your venue is included. A rural
              North Country venue can carry a travel charge, and it's much easier to see it on page one than on a final
              invoice.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How a Planner Changes This Conversation
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Flowers are one of the areas where the gap between what couples expect and what the proposal says is
              widest, and it's usually a communication problem rather than a vendor problem. Depending on how much help
              you want, here's where we sit in it:
            </p>
            <ul className="font-body leading-relaxed space-y-3 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Coaching &amp; Timeline Creation — $100 per session.</strong> For couples planning on their
                own who want a professional to read a vendor proposal and tell them what's missing, and to build a
                working timeline around arrival windows and photo plans.
              </li>
              <li className="list-disc">
                <strong>Month-of Coordination "Forever and Always" — $1,000.</strong> For couples who already have the
                venue and key vendors. In the final weeks we review the details, finalize the timeline and communicate
                with vendors, so the arrival windows and the reuse plan are confirmed with the florist rather than
                assumed.
              </li>
              <li className="list-disc">
                <strong>Day-of Coordination "The Big Day" — $800.</strong> Work begins two weeks before the wedding.
                We finalize the timeline, confirm vendor details and coordinate logistics, then manage the moving parts
                on the day — including who carries the ceremony pieces inside.
              </li>
              <li className="list-disc">
                <strong>Full-Service Planning "Ever After" — $1,500.</strong> Engagement through the wedding weekend,
                covering vendor selection, budget assistance, design direction, timeline development and wedding-day
                execution.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              To be clear about the boundary: we don't design or supply flowers. We help you choose a florist well,
              read the proposal closely, and then make sure the plan on paper is the plan that happens. If you'd like a
              second set of eyes on a proposal you've already received, that's a very normal thing to bring to a
              coaching session — and if you're early in the process, our{" "}
              <Link to="/blog/wedding-planning-timeline" style={linkStyle}>
                wedding planning timeline
              </Link>{" "}
              shows where flowers land relative to everything else.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              A Closing Word
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Of all the vendors you'll hire, the florist is the one whose work shows up in the most photographs and
              the least of the logistics. That's exactly why the questions matter more than the portfolio. Get the
              five answers, get the itemised proposal, get the reuse plan written into the timeline — and then the
              flowers are one thing you don't have to think about again.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you want help reviewing proposals or building a timeline that holds all of it together, you can reach
              Chelsea at{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>{" "}
              or{" "}
              <Link to="/#contact" style={linkStyle}>
                send a note through the inquiry form
              </Link>
              . We plan and coordinate weddings across New York's North Country and other arranged areas of Upstate NY,
              and it just asks for your name, email, date, event type and what you're imagining. If you'd rather start
              with the basics, our{" "}
              <Link to="/faq" style={linkStyle}>
                wedding planning FAQs
              </Link>{" "}
              cover the questions couples ask most.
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
                  Do florists deliver, set up and break down?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It varies by florist. Some quote design only and treat delivery, set-up and breakdown as separate
                  line items; others bundle all of it into one price. Neither approach is wrong, but you can't tell
                  from the headline number, so ask directly and make sure the answer is in the written proposal before
                  you compare it to anyone else.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Should we reuse ceremony flowers at the reception?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Often yes — it's one of the easiest ways to get more out of the same flower budget, and a couple of
                  large arrangements moved from the ceremony space to the bar or head table read as a deliberate second
                  look. The catch is that the move has to be planned into the timeline and someone has to be
                  responsible for carrying it out. Assume nothing gets moved unless a person is named.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How early should we book a florist?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Your date drives it more than any rule of thumb. Popular-season Saturdays get claimed first, so once
                  the venue and date are set, that's the right moment to start the conversation — especially if you
                  want a specific look, a large installation or a lot of local product. Booking early also gives you
                  more room to adjust the proposal as your guest count settles.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Want a second set of eyes on your vendor proposals?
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