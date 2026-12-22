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

export default function HowToChooseWeddingCakePost() {
  useSeo({
    title: "How to Choose a Wedding Cake in the North Country, NY",
    description:
      "A North Country wedding planner's guide to choosing a cake or dessert table: flavors, servings, design, tastings, delivery and the questions to ask before you book.",
    path: "/blog/how-to-choose-wedding-cake-north-country",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Choose a Wedding Cake in the North Country, NY",
      description:
        "A North Country wedding planner's guide to choosing a cake or dessert table: flavors, servings, design, tastings, delivery and the questions to ask before you book.",
      datePublished: "2026-12-03",
      dateModified: "2026-12-03",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      mainEntityOfPage:
        "https://oneinamillerevents.org/blog/how-to-choose-wedding-cake-north-country",
      url: "https://oneinamillerevents.org/blog/how-to-choose-wedding-cake-north-country",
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
            How to Choose a Wedding Cake in the North Country, NY
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              December 3, 2026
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
              Choosing a wedding cake starts with two numbers and one decision. The numbers are your guest count and
              how many of those guests will actually eat dessert. The decision is what role dessert plays at your
              reception — a single tiered cake as the centerpiece, cake plus cupcakes, or a full dessert table. Settle
              those first, then book a tasting and put delivery, setup and timing in writing. Everything else — the
              design, the flavors, the size of the tiers — follows from those three things, and getting them out of
              order is why so many couples come home from a tasting with a beautiful cake that's the wrong size for
              their room.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              We don't bake, and we don't sell cakes. What we do is stand in the venue at 2pm on a Saturday and notice
              that the cake table is in direct sun, or that nobody confirmed who's cutting it, or that the dessert
              table is in a hallway nobody walks through. Here's what we've learned to help couples sort out before
              they sign.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Decide the Role of Dessert Before You Talk Design
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              There are four common shapes this takes, and each one changes the design decisions, the serving math and
              the logistics in a completely different direction.
            </p>
            <ul className="font-body leading-relaxed space-y-3 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>A single tiered cake.</strong> The classic. It's the centerpiece, it's in every photo, and it
                carries the design. Fewer servings per dollar than a sheet cake, but you're paying for the look as
                much as the portion — and that's a legitimate thing to pay for.
              </li>
              <li className="list-disc">
                <strong>Cake plus cupcakes.</strong> A smaller tiered cake for the cutting photo and to feed the head
                table, with cupcakes covering the guest count. Very practical for a large list, and cupcakes hold up
                better in a warm room than a sliced cake. It does make the dessert table the visual focus rather than
                the cake itself.
              </li>
              <li className="list-disc">
                <strong>A dessert table.</strong> Pies, cookies, bars, donuts, brownies, mini pastries — whatever fits
                your story. This is where a North Country wedding can feel genuinely local and personal. It also means
                you're managing multiple items, multiple allergens, and a much bigger footprint in the room.
              </li>
              <li className="list-disc">
                <strong>A mix.</strong> A small cutting cake plus a dessert table is the most common answer we see, and
                usually the right one: one beautiful moment for the photo, and enough dessert to actually feed everyone
                without paying tiered-cake prices for 180 portions.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The honest trade-off nobody says out loud: a tiered cake is a display piece that happens to be edible. A
              dessert table is food that happens to be beautiful. Decide which one you want, and the rest of this gets
              much easier. If you're already working through your caterer's menu, our guide to{" "}
              <Link to="/blog/how-to-choose-a-wedding-caterer" style={linkStyle}>
                choosing a wedding caterer in the North Country
              </Link>{" "}
              covers how dessert usually sits alongside the rest of the food plan.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Servings and Size: The Math That Actually Matters
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The most common mistake is ordering one serving per guest. In practice, not everyone eats cake — some
              guests are watching what they eat, some are full from dinner, some leave early, and some had two
              cocktails and forgot. Plenty of couples find that a meaningful percentage of the cake goes home in
              boxes or doesn't go home at all.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The workaround most bakers will suggest for a large guest list is to use a tiered cake as the display and
              the photo, then keep a sheet cake in the back and cut from that. Nobody at the table knows or cares which
              cake the slice came from, and you've paid tiered-cake prices for a much smaller number of portions. It
              sounds unromantic. It is also the single most effective way to protect your budget without anyone
              noticing anything except that the cake was beautiful.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Two other things affect the real count. First, cutting and plating takes hands and time — a cake for 150
              doesn't serve itself, and if the caterer is plating dessert while also running the bar and clearing
              dinner, that's a conversation to have early. Second, dessert that arrives already portioned (cupcakes,
              mini tarts, cookies) is easier to serve and easier to keep moving than a cake that has to be sliced
              mid-reception. Treat all of this as practical starting points, not rules — your baker will have a sense
              of what their cakes actually yield, and that's the number to trust.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Flavor and Dietary Needs
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On flavor, the only advice worth giving is to order what you'll actually want to eat at 8pm after a
              full meal. Couples often pick something elaborate at the tasting and then wish they'd chosen the
              simpler, better-executed version. Ask the baker what they'd choose for their own wedding — the answer
              tells you what they're confident in.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Texture matters as much as flavor, and it's the thing tastings are for. A very light sponge with a
              delicate buttercream is lovely in a cool room and can feel fragile on a warm evening. Richer cakes hold
              up better on a long day. Frosting choices change both the taste and how the cake behaves in heat — more
              on that below.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              For gluten-free, dairy-free, vegan or nut allergies, talk to the baker directly rather than assuming.
              Ask specifically whether they bake those items in a separate space or on shared equipment, and whether
              they can guarantee anything about cross-contamination. Some bakeries are set up well for it; some will
              simply tell you they can't. Both answers are useful, and neither is something to guess at. For guests
              with a serious allergy, confirm the ingredients and the kitchen practices with the baker yourself, and
              consult a medical professional where it matters.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Design That Fits the Venue
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A cake that looks perfect in a bright, minimal ballroom can look lost in a barn and vice versa. The room
              sets the scale. High ceilings and exposed beams want height and presence; a small, intimate space wants
              something lower and more delicate. A lakeside lodge with a lot of wood and stone wants texture and
              warmth; a white tent wants clean lines and a strong color.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Then there's the heat question, and in the North Country it's not hypothetical — a July afternoon can be
              genuinely warm, and a tent holds that warmth. Buttercream softens. Fondant holds its shape better but
              can sweat in humidity and, in the wrong conditions, go shiny. Neither is "better"; they behave
              differently, and your baker should be able to tell you which one they'd recommend for your date, your
              venue and your timeline. If they can't, that's a signal.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Placement is the part couples almost always leave to the venue, and it's where things go wrong. Direct
              sun is the enemy — a cake table in a window or under a skylight will be warm and unflattering in photos
              by the time dinner ends. Put it out of direct sun, away from the kitchen doors and the bar crush, and
              somewhere a guest walking past will actually see it. If your venue is a barn, a lakeside lodge or a tent,
              our guide to{" "}
              <Link to="/blog/how-to-choose-wedding-venue-north-country" style={linkStyle}>
                choosing a wedding venue in the North Country
              </Link>{" "}
              walks through the space questions worth asking before you plan the layout.
            </p>

            <div className="my-10">
              <div className="w-full overflow-hidden" style={{ height: "360px" }}>
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/bdd37e2a-d06f-423f-8265-f9f6dd1309a2_compressed_IMG_9342.webp"
                  alt="Rustic wedding dessert table with an assortment of cupcakes arranged on a wooden table"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-body text-xs mt-3" style={{ color: "#7A6A55" }}>
                A dessert table covers a guest list far more easily than tiers. Photo: Julia Kia Photography
              </p>
            </div>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Tasting and Booking
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Bring three things to a tasting: your venue photos, your date and time of day, and your real guest count.
              Those three answers change what the baker recommends more than anything on your mood board. Bring a photo
              of the dress and the palette too if you have them — the cake reads as part of the room, not on its own.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask how many people the cake serves and how they arrive at that number, whether they've worked your
              venue before, and what their delivery window looks like on a Saturday in your season. Ask what happens
              if something goes wrong — a heat wave, a road closure, an oven failure — because the answer tells you how
              they operate.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              What belongs in the contract: the design as agreed, the number of servings, the flavors and fillings, the
              delivery time and address, who sets up and who takes the table down, the deposit and payment schedule,
              and the cancellation terms. If a cake stand or display table is a rental, get that named. If they're
              supplying fresh flowers on the cake, make sure that's the baker's job or the florist's — not a gap
              between the two.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On timing: popular summer and fall Saturdays fill early, and in the North Country the good dates go
              first because the season is short. Once your venue and date are locked, that's the right moment to start
              the conversation — not because there's a rule, but because the best bakers are booked by couples who
              started early.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Delivery, Setup and Weather
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A cake is one of the few wedding purchases that can be ruined by a ten-minute delay. That's why delivery
              and setup deserve their own conversation rather than a line on an invoice.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask who delivers and who sets up — the same person or two different teams. Ask about venue access:
              stairs, gravel paths, a long walk from parking, a service entrance that's easier than the front door. A
              rural North Country venue often means a longer carry than the baker expects, and a tiered cake carried
              up a flight of stairs is a different job than one set on a table by the door.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Then think about the day itself. If the cake is being delivered hours before the ceremony in warm
              weather, where does it sit? Refrigeration is ideal and often unavailable at a barn or in a tent; shade
              and a cool interior are the next best thing. Wind is the other one — an outdoor cake table needs
              weight and a stable surface, not a linen cloth that lifts. And if your baker is coming from a distance,
              ask what their backup plan is for a warm day and a long drive. None of this is exotic; it's just the
              list of things that are much easier to solve in March than on a Saturday in July.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The timing piece connects to everything else in the day. Cake cutting usually lands after dinner and
              before the dance floor fills, and if the cake is late or the table isn't ready, that slot moves — and
              then the first dance moves, and the photographer's exit shot moves with it. Our guide to building a{" "}
              <Link to="/blog/wedding-day-timeline-north-country-ny" style={linkStyle}>
                North Country wedding day timeline
              </Link>{" "}
              shows where dessert sits in the flow.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Questions to Ask a Cake Vendor
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Take this list to consultations. Every question on it has a practical answer, and the answers are what
              you're actually comparing — not the portfolio.
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">How many servings does this design actually yield, and how do you calculate it?</li>
              <li className="list-disc">Do you deliver, set up and take the table down, or is each of those separate?</li>
              <li className="list-disc">What time will you arrive, and does that work with our photo timeline?</li>
              <li className="list-disc">Have you worked our venue before? What was the access like?</li>
              <li className="list-disc">How do you handle heat, humidity and a long outdoor setup?</li>
              <li className="list-disc">Can you do gluten-free, dairy-free, vegan or nut-free, and how do you manage cross-contamination?</li>
              <li className="list-disc">What's your backup plan if the cake is damaged in transit?</li>
              <li className="list-disc">Do you provide the stand and the display table, or do we rent those?</li>
              <li className="list-disc">What's the deposit, the payment schedule and the cancellation policy?</li>
              <li className="list-disc">Who cuts and plates the cake, and is that included?</li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              That last one surprises couples more than any other. Cake cutting is frequently not the baker's job and
              not obviously the caterer's either, so it lands in the gap. Someone needs to own it, and it's better to
              know who before the reception starts.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How a Planner Helps With Dessert
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Dessert is one of those areas where the work is almost entirely coordination, not creativity. The cake
              itself is the baker's craft; everything around it is logistics. That's where we come in.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              We coordinate the baker with the venue and the caterer — confirming the delivery window against the
              room's setup time, making sure the cake table is where it should be and out of the sun, and checking
              that the caterer knows who's cutting and when. We put the delivery and setup on the timeline so it
              isn't competing with photos or the ceremony. And on the day, someone from our team is watching the cake
              table: that it's shaded, that it's stable, that the right person has the knife at the right moment.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Our coordination packages exist at different levels depending on how much you want handled. Month-of
              coordination is for couples who already have the venue and key vendors and want someone in the final
              weeks reviewing details, finalizing the timeline and communicating with those vendors. Day-of
              coordination begins two weeks before, finalizing the timeline and confirming vendor details before
              managing the moving parts on the day. Full-service planning covers vendor selection, budget assistance,
              design direction, timeline development and wedding-day execution from engagement onward. And if you just
              want a professional to review a proposal or build a timeline, coaching and timeline creation covers that
              in sessions. All of it starts with a discovery call and a personalized proposal, so you can see exactly
              what you'd be getting before you commit to anything.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              To be clear about the boundary: we don't bake, we don't supply cakes, and we don't have a baker on
              staff. What we do is make sure the dessert plan you've chosen is the one that happens — and that nobody
              is hunting for a knife at 8:40pm.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              One Last Thing
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Nearly every couple we work with spends more time on cake design than on any other single detail, and
              almost none of them regret it — it's in the photos, it's the moment guests crowd around, it's the thing
              your grandmother will comment on. Just decide the role first, get the serving math right, and put
              delivery and setup in writing. Then you can go back to enjoying the tasting.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you'd like help thinking through your dessert plan — or any of the vendor decisions around it —
              you can reach Chelsea at{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>{" "}
              or{" "}
              <Link to="/#contact" style={linkStyle}>
                send a note through the inquiry form
              </Link>
              . We plan and coordinate weddings across New York's North Country and other arranged areas of Upstate
              NY, and a discovery call is just a relaxed conversation about what you're imagining. If you'd rather
              start with the basics, our{" "}
              <Link to="/faq" style={linkStyle}>
                wedding planning FAQs
              </Link>{" "}
              or{" "}
              <Link to="/blog" style={linkStyle}>
                the full journal
              </Link>{" "}
              are good places to begin.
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
                  How far in advance should we book a wedding cake?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Earlier than most couples expect, mostly because the North Country season is short and the good
                  Saturdays are claimed first. Once your venue and date are set, that's the right time to start
                  talking to bakers. Starting early also gives you room to adjust servings and design as your guest
                  count settles, rather than making those decisions under pressure at the end.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Can a wedding cake sit outdoors in summer?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  It can, with a plan. Shade is essential, direct sun is not negotiable, and the surface needs to be
                  stable against wind. Ask your baker how their particular frosting behaves in heat — buttercream and
                  fondant respond very differently — and whether the cake should be set out shortly before it's
                  needed rather than hours ahead. If the forecast is genuinely hot, moving the cake table indoors and
                  photographing it there is usually the better call.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Should we get a separate cutting cake?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  If your guest list is large, it's often the smartest money you'll spend. A small tiered cutting cake
                  gives you the moment, the photo and the design, while a sheet cake in the back covers the actual
                  servings at a much lower cost per person. Guests receive a slice, not a tier, and no one at the
                  table will ever know where it came from.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  How do we handle guests with dietary restrictions?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Ask the baker directly, in specifics: what's in the recipe, and whether those items are baked in a
                  separate space or on shared equipment. Some bakeries are well set up for gluten-free or vegan work;
                  others will tell you honestly that they can't guarantee anything about cross-contamination. Both
                  answers are useful. For a guest with a serious allergy, confirm the ingredients and kitchen
                  practices with the baker yourself, and consult a medical professional where it matters.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Want help sorting out your dessert plan?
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