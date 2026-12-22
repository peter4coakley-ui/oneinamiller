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

export default function HowToChooseWeddingPhotographerPost() {
  useSeo({
    title: "How to Choose a Wedding Photographer in the North Country",
    description:
      "What to look for in a North Country wedding photographer — portfolio, contract, weather backup and timeline — plus how One in a Miller Events helps.",
    path: "/blog/how-to-choose-wedding-photographer-north-country",
    type: "article",
  });

  useEffect(() => {
    const existing = document.getElementById("blogposting-jsonld");
    if (existing) existing.remove();

    const schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: "How to Choose a Wedding Photographer in the North Country",
      description:
        "What to look for in a North Country wedding photographer — portfolio, contract, weather backup and timeline — plus how One in a Miller Events helps.",
      datePublished: "2026-11-04",
      dateModified: "2026-11-04",
      author: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      publisher: {
        "@type": "Organization",
        name: "One in a Miller Events",
      },
      mainEntityOfPage:
        "https://oneinamillerevents.org/blog/how-to-choose-wedding-photographer-north-country",
      url: "https://oneinamillerevents.org/blog/how-to-choose-wedding-photographer-north-country",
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
            How to Choose a Wedding Photographer in the North Country
          </h1>

          <div className="flex items-center gap-4 mb-2">
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              By One in a Miller Events
            </p>
            <span className="font-body text-sm" style={{ color: "#B8833A" }}>·</span>
            <p className="font-body text-sm" style={{ color: "#5C4A30", fontWeight: 300 }}>
              November 4, 2026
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
              Judge a photographer on four things: two or three complete wedding galleries rather than a highlight
              reel, evidence they've shot the kind of venue and weather you're planning, a contract that spells out the
              backup plan and who owns the images, and whether you actually like being around them — because they're
              with you from getting ready to the last dance. Then book early. A good North Country wedding photographer
              is one of the few vendors who can only shoot one wedding a day, and the good ones fill their summer
              weekends first.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Look at Full Weddings, Not the Best Twenty Images
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Every photographer has a portfolio of their strongest frames, and that's a fair thing to look at — but it
              won't tell you what a full twelve-hour day in their hands actually looks like. Ask for two or three
              complete weddings from start to finish. What you're checking for:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Consistency.</strong> Do the getting-ready photos, the ceremony and the dance floor look like
                the same wedding shot by the same person? Some portfolios fall apart in low light.
              </li>
              <li className="list-disc">
                <strong>Indoor and evening coverage.</strong> A barn reception at night is a completely different job
                from a sunlit outdoor ceremony. Ask specifically for dark-reception images.
              </li>
              <li className="list-disc">
                <strong>Group photos.</strong> Family formals are where a day can stall. Look at whether the groups
                look relaxed or stiff, and ask how they run them.
              </li>
              <li className="list-disc">
                <strong>The in-between moments.</strong> The reaction shots, the grandparents, the kid who stole a
                cupcake. That's what you'll actually revisit in twenty years.
              </li>
            </ul>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you want to get a feel for how different photographers read the same kind of setting, our{" "}
              <Link to="/#gallery" style={linkStyle}>gallery</Link> credits the wedding photography to Christina Fenner
              Photography, Dori Fitzpatrick Photography, Jason Hupe Photography, Emily Murphy Photography, Julia Kia
              Photography and Ernst &amp; Co Photography — a useful reference point for the range of styles working
              well in this region.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Questions Worth Asking Before You Book
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Most of the trouble couples run into with a photographer is something that was never asked, not something
              that went wrong on purpose. Run through these in your first call or email exchange:
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Backup and gear
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Who shoots if they're sick or injured? Do they bring a second shooter, and is that included or an add-on?
              Do they carry backup bodies, backup cards and backup lighting? Cameras fail, and a wedding has no reshoot.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Weather and overruns
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              What happens in rain, and what happens if the ceremony starts forty minutes late? Ask how they've handled
              both before — it's the fastest way to tell experience from optimism. If they've never worked a North
              Country outdoor ceremony in September, that's not disqualifying, but it's worth knowing.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Turnaround, delivery and rights
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              How many weeks until you get your gallery? Is there a sneak peek, and when? How many edited images, and
              what's delivered — digital files, prints, an album? Do you get print rights, and can you share the photos
              freely with family and on social media?
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Insurance and venue familiarity
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Many venues require a certificate of insurance from your vendors, including your photographer. Ask if
              they carry liability coverage and can provide that. And if they've shot your venue before, ask what they
              know about light there — an east-facing barn at 4pm and a lakeside dock at 4pm are entirely different
              problems.
            </p>

            <h3 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "22px", paddingTop: "8px" }}>
              Coordination with your other vendors
            </h3>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Ask whether they'll communicate with your planner or coordinator and your DJ directly, or whether
              everything routes through you. Weddings run on a shared timeline; a photographer who works well inside
              one keeps the schedule intact, and one who doesn't can quietly push the whole night behind.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What's Different About Photographing a North Country Wedding
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Photography in this region is shaped by three practical things, and they're worth raising directly with
              whoever you're considering.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>The outdoor season is short.</strong> Everyone wants the same handful of summer and early-fall
              weekends. That means fewer available photographers on any given Saturday, and more pressure to book well
              ahead — which is why we start photographer conversations early in planning.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Weather changes fast.</strong> An afternoon that starts clear can end in rain, and the light goes
              earlier than you'd expect as the season turns. A photographer with a written rain plan — covered
              locations at the venue, a wide enough lens for a porch-side ceremony — will produce a far better gallery
              than one improvising. Find out where they'd shoot portraits if it poured.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <strong>Travel is real.</strong> Venues here sit off the main roads, and photographers often cover a wide
              radius. Ask about travel fees and arrival times up front. Someone three hours away may need a hotel the
              night before, and that likely lands in your cost.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              The good news: an outdoor wedding here is genuinely photogenic. The trade-off is that the photo timeline
              has to be built around light and weather rather than around convenience, and that's a place your planner
              can help.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              What to Check in the Contract
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Contracts vary wildly. This isn't legal advice — read yours carefully and ask the photographer to explain
              anything unclear, which is a normal request. The lines worth locating:
            </p>
            <ul className="font-body leading-relaxed space-y-2 pl-5" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              <li className="list-disc">
                <strong>Date, hours and coverage.</strong> What's the start and end time, and what happens if the day
                runs long? Overtime is often billed hourly, and it's usually worth it.
              </li>
              <li className="list-disc">
                <strong>Deliverables.</strong> Written into the contract: image count, formats, delivery timeline,
                album or prints if included.
              </li>
              <li className="list-disc">
                <strong>Deposit and cancellation.</strong> How much holds the date, when the balance is due, and what
                happens if you postpone versus cancel. Postponement and cancellation are usually different clauses.
              </li>
              <li className="list-disc">
                <strong>Second shooter.</strong> Named or unnamed, included or extra, and whether the primary
                photographer is contractually the one actually shooting.
              </li>
              <li className="list-disc">
                <strong>Copyright and usage.</strong> Photographers typically retain copyright and grant you a personal
                usage license. Confirm you can print, share and post freely, and ask whether your images may be used in
                their portfolio — you can usually say no.
              </li>
            </ul>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              Personality Fit Matters More Than You Think
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              You'll spend more waking hours with your photographer on your wedding day than with almost anyone except
              your partner. If they're the type to bark instructions, you'll photograph stiff. If they're the type who
              disappears, you'll end up without the family photos you wanted. Meet them — video call counts — and ask
              how they'd handle a shy couple who hates being posed. The answer tells you more than the portfolio does.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              How a Planner Changes the Photography
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              A photographer's day gets easier or harder based on the timeline they're handed. That's typically where a
              planner earns their keep on this front.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              On{" "}
              <Link to="/#services" style={linkStyle}>full-service planning ("Ever After," $1,500)</Link>, vendor
              selection is part of the work, so the photographer conversation happens with you rather than for you — but
              we help narrow the list, ask the questions you might not think of, and make sure whoever you choose fits
              the venue and the timeline. Design direction and timeline development come with it, which means the photo
              plan and the schedule get built together instead of separately.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Day-of Coordination, "The Big Day," is $800 and starts two weeks out. At that point the photographer is
              already booked — what changes is the two weeks before. We finalize the timeline, confirm vendor arrival
              times and details, coordinate logistics, and then run the day. The photographer knows where to be and
              when, and you're not the one relaying it.
            </p>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Our{" "}
              <Link to="/#process" style={linkStyle}>four-step process</Link> starts with a Discovery Call about your
              vision and your story, moves into a personalized Proposal &amp; Planning document, then Design &amp;
              Curation — mood boards, color palettes, vendor recommendations and a detailed timeline — and ends with
              Your Perfect Day, with us present from first light to last dance. The photo timeline gets built in that
              Design &amp; Curation step, usually around the ceremony time and when the light actually goes.
            </p>

            <h2 className="font-display font-medium" style={{ color: "#2C2416", fontSize: "28px", paddingTop: "16px" }}>
              A Word About Budget
            </h2>
            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              Photography is one of the line items couples most often cut and most often regret cutting, partly because
              it's the one thing that outlives the day. If you're working out where it fits, our breakdown of{" "}
              <Link to="/blog/average-wedding-cost-north-country-ny" style={linkStyle}>
                average wedding costs in the North Country
              </Link>{" "}
              walks through how a realistic budget is split across venue, catering, photography and the rest. Start
              there, decide your photography range honestly, and then look at portfolios inside it rather than falling
              for someone outside it.
            </p>

            <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}>
              If you'd like help finding and briefing the right photographer for your date and venue,{" "}
              <Link to="/#contact" style={linkStyle}>send us a note through our inquiry form</Link> or email Chelsea at{" "}
              <a href="mailto:Chelsea@oneinamillerevents.com" style={linkStyle}>
                Chelsea@oneinamillerevents.com
              </a>
              . We plan weddings across New York's North Country and Upstate NY, and our inquiry form just asks for your
              name, email, event date, event type and a description of your vision — enough for us to start a real
              conversation.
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
                  How far in advance should we book our photographer?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  For a peak-season Saturday in the North Country, treat it like the venue — start looking a year out
                  and book as soon as you've found the right fit. Off-season and weekday dates are more forgiving, but
                  "more forgiving" still means months, not weeks. The photographer is one of the vendors who can only
                  cover one wedding a day, so availability, not price, is usually the limiting factor.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Should we do a first look, or wait for the aisle?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  That's a personal call, but there's a practical difference. A first look lets you take couple
                  portraits and family formals before the ceremony, so you actually attend your cocktail hour. Waiting
                  for the aisle gives you the reaction, but the group photos then happen during the hour your guests
                  are mingling. If the ceremony is late afternoon and the light goes early, a first look protects the
                  portraits — worth talking through with your photographer before you decide.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  Can our photographer work with our venue's rules?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Usually, but ask before booking. Some venues restrict where a photographer can stand during the
                  ceremony, prohibit drones, or limit setup time. Ask your venue for their vendor guidelines and pass
                  them to the photographer early — a restriction that shows up on the wedding morning is a problem, one
                  that shows up three months out is just a plan.
                </p>
              </div>
              <div>
                <h3 className="font-display font-medium mb-2" style={{ color: "#2C2416", fontSize: "22px" }}>
                  What if we only want coverage for part of the day?
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  Partial-day coverage is common and often the sensible choice. Decide which parts you'd genuinely
                  regret not having — for most couples that's getting ready, the ceremony, family formals and the first
                  part of the reception — and build the hours around that. What to weigh honestly: coverage that ends
                  before sunset means no golden-hour portraits, and coverage that ends early means the dance floor
                  goes unphotographed.
                </p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-16">
            <p className="font-display text-xl italic mb-6" style={{ color: "#5C4A30" }}>
              Still narrowing down your photography shortlist?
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