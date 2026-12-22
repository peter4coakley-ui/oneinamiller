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

export default function WeddingHairMakeupNorthCountryPost() {
  useSeo({
    title: "How to Choose Wedding Hair and Makeup in the North Country",
    description:
      "How North Country couples choose wedding hair and makeup artists, plan the getting-ready schedule, and avoid the timing mistakes that derail a wedding morning.",
    path: "/blog/wedding-hair-makeup-north-country-ny",
    type: "article",
    keywords:
      "wedding hair and makeup North Country, wedding hair and makeup artist Upstate NY, North Country wedding planning, getting ready schedule",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Choose Wedding Hair and Makeup in the North Country",
      description:
        "How North Country couples choose wedding hair and makeup artists, plan the getting-ready schedule, and avoid the timing mistakes that derail a wedding morning.",
      datePublished: "2026-12-17",
      dateModified: "2026-12-17",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      mainEntityOfPage: "https://oneinamillerevents.org/blog/wedding-hair-makeup-north-country-ny",
      url: "https://oneinamillerevents.org/blog/wedding-hair-makeup-north-country-ny",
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
            style={{
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 400,
              color: "#2C2416",
              lineHeight: 1.15,
            }}
          >
            How to Choose Wedding Hair and Makeup in the North Country
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>
              ·
            </span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              December 17, 2026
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
              Choose your wedding hair and makeup artist for how they work on the day, not just for the photos on their
              page — ask how many artists they bring, how many people each one can style, and whether they travel to
              you. Then book a trial <em>before</em> you lock your day-of timeline, because the trial is what tells you
              how long each service actually takes. And build the getting-ready schedule backward from the ceremony or
              first look, not forward from whatever time the morning starts. Getting those three in order is most of
              the difference between a calm morning and a rushed one.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              We plan and coordinate weddings across New York's North Country and other arranged areas of Upstate NY,
              and the getting-ready hours are where we see the most avoidable stress. Here's how we'd approach it.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What to Look For in a Portfolio
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Every hair and makeup artist has a best shoot. Your job is to find out what their ordinary work looks
              like.
            </p>
            <ul className="font-body leading-relaxed space-y-3 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Ask to see real weddings, not styled shoots.</strong> A styled shoot is a controlled set with a
                clean light and no schedule. A real wedding is a person who got dressed at 8am and was still dancing at
                10pm. The second one tells you what you need to know.
              </li>
              <li className="list-disc">
                <strong>Look for work on hair and skin like yours.</strong> Not the same texture as a model on their
                feed — your texture, your hair type, your skin. An artist whose portfolio is a single look repeated is
                showing you one look, not a range.
              </li>
              <li className="list-disc">
                <strong>Check how the work holds up in photos.</strong> Ask for images from later in the day, not just
                the getting-ready set. A style that looks perfect at 9am and flat by the reception is a style problem
                you'd rather discover now.
              </li>
              <li className="list-disc">
                <strong>See the full group, if possible.</strong> If you're having a bridal party, look at how the
                artist handled mothers, bridesmaids with different hair lengths, and groomsmen's grooming. Range
                matters more than a signature look.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Questions to Ask Before You Book
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              These are the questions that determine whether the morning is workable — ask them on the first call, not
              after the deposit.
            </p>
            <ul className="font-body leading-relaxed space-y-3 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>How many artists do you bring for a group our size?</strong> And how many people can each one
                style in an hour? A single artist for eight people is a schedule problem dressed up as a budget
                choice.
              </li>
              <li className="list-disc">
                <strong>Do you travel to us, or do we come to you?</strong> This is the biggest single variable. An
                artist who works from a salon means your whole group travels — and that changes the timeline, not just
                the logistics.
              </li>
              <li className="list-disc">
                <strong>What do you charge for travel, and where does it start?</strong> Distance matters out here. Ask
                them to be specific about their radius rather than assuming your venue counts as local.
              </li>
              <li className="list-disc">
                <strong>Is there a minimum booking?</strong> Some artists won't take a single-service booking, which
                matters if you only want hair. Ask directly instead of finding out at the contract stage.
              </li>
              <li className="list-disc">
                <strong>What's the deposit and cancellation policy?</strong> Get it in writing, and read the weather
                clause if there is one. You're planning a North Country wedding — ask what happens if the roads are bad.
              </li>
              <li className="list-disc">
                <strong>Can a second artist be added later?</strong> Weddings grow. Knowing whether you can add support
                — and how late — is worth asking before you need it.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              We won't quote you a price range here, because it varies too much by group size and travel. What we will
              say is that the cost of a second artist is often smaller than the cost of the schedule failing — the
              morning is the one part of the day with no slack in it.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What the Trial Is Actually For
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Most couples treat the trial as a chance to approve a look. It's more useful than that: the trial is
              where you learn the <em>duration</em> of each service, and duration is what the entire morning gets built
              on. If you finalize your timeline before the trial, you're guessing.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>What to bring:</strong> inspiration photos (a few, not twenty — pick the ones that share a
              direction), your veil, hairpiece or any accessory you're wearing, a photo of your dress neckline, and a
              photo of your venue and its lighting. That last one matters: a look designed for a bright ballroom can
              read as heavy in a dim barn.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>What to test:</strong> how the style holds through a long day, not just for the first hour. Wear
              it for the rest of the afternoon if you can. Take photos in different light — daylight, indoor, and
              flash. And pay attention to comfort: a style that pulls after two hours will be a style you're aware of
              all night.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Note the timing you observed while you were there. Ask the artist how long your service took and how long
              they'd schedule for it on the wedding day (often longer, because of the setting, the interruptions and
              the group). Those two numbers are the foundation of the schedule below.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Building the Getting-Ready Schedule
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Work backward. Start from the moment that can't move — the ceremony start, or a first look if you're
              doing one — and subtract.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>1. Anchor the morning to the ceremony or first look.</strong> If your ceremony is at 4pm and the
              venue is 30 minutes away, everything upstream has to account for the drive, the arrival, the settling, and
              the guests arriving before you do.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>2. Subtract the drive and a buffer.</strong> In the North Country, that drive is not the number
              on the map app. Add time for rural roads, weather, and a group moving in convoy. Then add a real buffer —
              not five minutes.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>3. Decide who gets styled first.</strong> This is a decision, not a default. Usually the person
              whose hair and makeup takes longest, or the person who needs to leave earliest. Don't assume the bride
              goes last — sometimes getting her done in the middle frees her to be present for the rest.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>4. Stagger services rather than stacking them.</strong> If one artist does hair and another does
              makeup, they can work in parallel — which means two people are in chairs at once, and the group finishes
              twice as fast. Ask the artist how they prefer to run it; they'll have a method.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>5. Leave the last block empty.</strong> The final 20 minutes before you leave is for the dress,
              the veil, the last look in the mirror, and the things that always surface. If you've scheduled a service
              into that window, you'll be late out the door.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              And do this with your photographer. A photographer who's planning to shoot getting-ready photos needs to
              know when the last person is finished — otherwise they arrive during the worst part of the morning and
              leave before the good part. Our guide to{" "}
              <Link to="/blog/how-to-choose-wedding-photographer-north-country" style={linkStyle}>
                choosing a wedding photographer in the North Country
              </Link>{" "}
              covers how that conversation should go.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              The Getting-Ready Space
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The room matters more than couples expect. What you want:
            </p>
            <ul className="font-body leading-relaxed space-y-3 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Good light near a mirror.</strong> Artists need to see what they're doing, and photos in the
                getting-ready room are a real part of the day. Dark rooms photograph poorly and slow the work down.
              </li>
              <li className="list-disc">
                <strong>Outlets — several, accessible.</strong> Curling irons, dryers and lights all need power. A room
                with one outlet behind a bed is a genuine problem.
              </li>
              <li className="list-disc">
                <strong>Mirrors and seating.</strong> Enough mirrors for the group, and somewhere for people to wait
                that isn't the floor.
              </li>
              <li className="list-disc">
                <strong>Room for the artists and the group.</strong> If eight people and two artists are in a bedroom
                built for two, the morning gets slower and hotter and nobody has a good time.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              For a North Country winter wedding, add one more: somewhere warm and easy to arrive at. If your
              getting-ready room is up a flight of stairs, in an outbuilding, or a five-minute walk from parking in the
              snow, plan for how the artists get their kit in. This is the same kind of practical thinking as building
              a{" "}
              <Link to="/blog/wedding-day-timeline-north-country-ny" style={linkStyle}>
                full wedding day timeline
              </Link>{" "}
              — the details only bite when nobody has accounted for them.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What Can Go Wrong, and How to Prevent It
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              These are the patterns we see most often. All of them are preventable in advance and nearly impossible to
              fix on the morning.
            </p>
            <ul className="font-body leading-relaxed space-y-3 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Services running long.</strong> Usually because the group was bigger than the artist was told,
                or because someone added a service on the day. Confirm the final headcount — in writing — well before
                the wedding, and ask the artist what their policy is for changes.
              </li>
              <li className="list-disc">
                <strong>People added on the morning.</strong> A mother who decides she wants makeup, a cousin who asks.
                It's a natural thing to happen and it's the fastest way to fall behind. If you're open to it, budget
                the time; if you're not, let the artist be the person who says no.
              </li>
              <li className="list-disc">
                <strong>An artist unfamiliar with the group's hair.</strong> This is why portfolio range and the trial
                matter. A style that works beautifully on straight fine hair doesn't automatically translate to tight
                curls, and an artist should be honest with you about that at the trial rather than on the day.
              </li>
              <li className="list-disc">
                <strong>Photos scheduled before the last person is finished.</strong> The photographer arrives and half
                the group is still in chairs. Fix it by sharing the getting-ready schedule with the photographer and
                agreeing the exact time to start.
              </li>
              <li className="list-disc">
                <strong>No one owns the morning.</strong> The most common root cause. If nobody is watching the clock,
                the clock wins. That's the piece a coordinator takes on — keeping the schedule moving without making
                it feel rushed.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              A Short Checklist to Bring to Consultations
            </h2>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">How many artists for our group, and how many people each?</li>
              <li className="list-disc">Do you travel to us? What's the travel radius and fee?</li>
              <li className="list-disc">Is there a minimum booking?</li>
              <li className="list-disc">Are hair and makeup both offered, or one?</li>
              <li className="list-disc">Can you show us complete real weddings, not one styled shoot?</li>
              <li className="list-disc">How long does our service actually take, based on the trial?</li>
              <li className="list-disc">How do you handle a second artist if we add one later?</li>
              <li className="list-disc">What's the deposit, the cancellation policy, and the weather plan?</li>
              <li className="list-disc">Will you share a written getting-ready schedule with our planner and photographer?</li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Where a Planner Fits In
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Hair and makeup is the vendor decision that quietly sets the timing for everything else, which is why we
              start talking about it early rather than late. Our full-service planning covers vendor selection,
              budget assistance, design direction and timeline development — so the artist, the photographer and the
              venue are all working from the same schedule instead of three separate ones. You can see what that
              involves on our{" "}
              <Link to="/full-service-wedding-planning" style={linkStyle}>
                full-service wedding planning page
              </Link>
              .
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're planning on your own and just want someone to look at the timeline and the decisions you've
              already made, coaching and timeline creation is $100 per session. If you'd rather hand off the final
              weeks, month-of coordination is $1,000. And if you want someone on site holding the morning schedule,
              day-of coordination is $800 and begins two weeks before the wedding — confirming vendor details,
              finalizing the timeline and then managing the day itself. Whether a{" "}
              <Link to="/blog/wedding-planning-timeline" style={linkStyle}>
                full planning timeline
              </Link>{" "}
              is running smoothly or you're further behind than you'd like, that's usually the conversation to have.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you're booking hair and makeup now and want a second set of eyes on how the morning will run, reach
              Chelsea at{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>{" "}
              or{" "}
              <Link to="/#contact" style={linkStyle}>
                send a note through the inquiry form
              </Link>
              . Tell her your date, your venue and roughly how many people are getting ready, and we can talk through
              what the morning should look like. If you're still assembling your vendor team,{" "}
              <Link to="/blog" style={linkStyle}>
                the rest of the journal
              </Link>{" "}
              has guides for the other decisions.
            </p>
          </div>

          {/* FAQ */}
          <div
            className="mt-16 p-8 lg:p-10"
            style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
          >
            <p className="section-label mb-6">A Few Common Questions</p>
            <div className="space-y-8">
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Should I book the trial before or after I finalize the timeline?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Before, whenever you can. The trial is where you find out how long each service actually takes, and
                  the timeline depends on that number. If you build the schedule first, you're working from an estimate
                  that might not hold. Book the trial, note the timing, then build the morning around it.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Do we both need a trial, or just the bride?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It depends on what you're having done and how much certainty you want. Anyone whose look is
                  unfamiliar — a style you've never worn, a service you've never had — benefits from testing it. Anyone
                  getting a straightforward service they've had before may not need one. Ask the artist what they
                  recommend for your specific group rather than assuming it's a bride-only decision.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How many people can one artist realistically style?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It varies by artist and by the services involved, and it's the single most important number to get
                  from them directly. Ask how many people they'd schedule per hour, then compare that against your
                  group size and your available morning. If the math is tight, that's the moment to ask about a second
                  artist — not the week of the wedding.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Want a second set of eyes on the morning?
            </p>
            <Link to="/#contact" className="btn-gold">
              Start a Conversation
            </Link>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}