import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSeo, SITE_URL } from "@/hooks/useSeo";
import { useJsonLd } from "@/hooks/useStructuredData";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const included = [
  {
    icon: "ri-mail-check-line",
    title: "Vendor Confirmation & Communication",
    description:
      "We take over the email threads you have been managing. Arrival times, final counts, load-in instructions, and last-minute questions run through us instead of your inbox in the week you are supposed to be relaxing.",
  },
  {
    icon: "ri-calendar-check-line",
    title: "Timeline Finalization",
    description:
      "Your rough plan becomes a working minute-by-minute timeline — ceremony, photos, dinner, toasts, first dance — built around what your vendors actually need and confirmed with each of them.",
  },
  {
    icon: "ri-route-line",
    title: "Logistics Review",
    description:
      "We read through the details that get skipped: who has the rings, where the gifts go, which door the caterer uses, how the chairs flip, and what happens if it rains.",
  },
  {
    icon: "ri-group-line",
    title: "Rehearsal Direction",
    description:
      "Your walk-through, your bridal party, and your readers get clear direction so the ceremony feels calm instead of improvised.",
  },
  {
    icon: "ri-sun-line",
    title: "Wedding-Day Management",
    description:
      "On the day itself, Chelsea and the team manage the room, the schedule, and the moving parts — so you stay a guest at your own wedding.",
  },
];

const audiences = [
  {
    icon: "ri-checkbox-circle-line",
    title: "You have your venue and key vendors booked",
    description:
      "The venue is signed, the photographer and caterer are chosen, and the big decisions are behind you. What is left is a long list of smaller ones that need someone to own them.",
  },
  {
    icon: "ri-flight-takeoff-line",
    title: "You are planning from out of town",
    description:
      "A North Country wedding planned from another state means you will not be there for the walkthrough week. It helps to have someone local who knows the building and the drive times.",
  },
  {
    icon: "ri-time-line",
    title: "You are ready to hand off the final weeks",
    description:
      "You have done the work and you want to stop being the person every vendor texts. That handover is exactly what this package is for.",
  },
  {
    icon: "ri-heart-3-line",
    title: "You want to be present at your own wedding",
    description:
      "There is a specific version of a wedding day where the couple spends the reception answering logistics questions. This package exists so that is not your day.",
  },
];

const compare = [
  {
    name: "Coaching & Timeline Creation",
    price: "$100 / session",
    when: "Whenever you want it",
    description:
      "You are planning on your own and want professional eyes on a decision, or a detailed wedding-day timeline built with you. Booked by session, no ongoing commitment.",
  },
  {
    name: "Day-of Coordination — The Big Day",
    price: "$800",
    when: "Two weeks before",
    description:
      "We begin two weeks out: finalize the timeline, confirm vendor details, coordinate logistics, prepare — then manage the day itself. Suits couples who have stayed hands-on right to the end.",
  },
  {
    name: "Month-of Coordination — Forever and Always",
    price: "$1,000",
    when: "The final weeks",
    description:
      "More runway than day-of. We step in earlier, take over vendor communication, review the details, finalize the timeline, and carry the last weeks for you.",
  },
  {
    name: "Full-Service Planning — Ever After",
    price: "$1,500",
    when: "From engagement",
    description:
      "Everything from vendor sourcing and design direction to budget tracking and wedding-day execution, with Chelsea beside you the whole year.",
  },
];

const phases = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We meet, look honestly at where your planning actually stands, and work out how much runway you need. No pressure — just an accurate read on what is left.",
  },
  {
    number: "02",
    title: "Proposal & Planning",
    description:
      "You get a personalized proposal covering services, investment, and the scope of the final weeks. Once it is signed, we set the handover date together.",
  },
  {
    number: "03",
    title: "Design & Curation",
    description:
      "At this level the design is largely yours — we review it. We read your vendor contracts, gather arrival times, check the floor plan, and build the timeline with the people who will actually be in the room.",
  },
  {
    number: "04",
    title: "Your Perfect Day",
    description:
      "We direct the ceremony, keep the schedule, solve what goes sideways before you hear about it, and stay through the send-off.",
  },
];

const weeks = [
  {
    label: "The handover",
    text: "We take your contracts, your vendor contacts, your guest count, and your vision list, then read all of it. This is where the gaps usually show up — an unconfirmed arrival time, a rental nobody ordered, a song cue that was never written down.",
  },
  {
    label: "The vendor round",
    text: "One email goes out from us instead of five from you. Arrival times, load-in details, final counts, and the questions each vendor needs answered are confirmed and tracked.",
  },
  {
    label: "The timeline build",
    text: "A real timeline, built around your ceremony time — including the getting-ready schedule, the photo windows that actually fit the light, the room flip, and the buffer nobody ever budgets for.",
  },
  {
    label: "The rehearsal and the day before",
    text: "We direct your walk-through, walk the space, place the pieces, and confirm the last details while you have dinner with your family.",
  },
  {
    label: "The wedding day",
    text: "Chelsea and the team on site from setup through the last dance — holding the timeline, working the vendor table, getting your grandmother to her seat on time, and letting you be the couple.",
  },
];

const faqs = [
  {
    q: "How many weeks before the wedding does month-of coordination start?",
    a: "The Forever and Always package covers the final weeks before your wedding rather than one fixed day, and the exact handover point is set together on the discovery call — based on where your planning actually stands rather than a standard calendar. If you are already comfortable and just want a safety net, day-of coordination at $800 may be all you need. If you want the last stretch carried off your plate, this is the one.",
  },
  {
    q: "What if we already have our venue and every vendor booked?",
    a: "That is exactly who this package is for. Getting the venue and vendors booked is the hard part — the work that remains is coordinating all of them as a single plan instead of a list of separate contracts. Nothing about hiring us late in the process means starting over.",
  },
  {
    q: "Do you attend the rehearsal?",
    a: "Rehearsal coverage is one of the specifics we confirm in your proposal, and it is worth asking about directly with any coordinator. What matters most is whether the person directing the walk-through is the same person who will be running your ceremony the next day.",
  },
  {
    q: "Do you handle setup and tear-down?",
    a: "We coordinate setup — sequencing vendor load-in, making sure the pieces land where the floor plan says they should, and building the timeline so the room is ready before guests arrive — and we stay through the send-off. The physical carrying and striking of décor is a venue and vendor crew job unless we have agreed otherwise in writing. We will be clear about that line before you hire us.",
  },
  {
    q: "How many team members will be on site?",
    a: "It depends on the wedding — guest count, venue layout, how many moving parts are happening at once. A tented reception an hour from the ceremony space needs a different team than a single-building celebration. We will tell you plainly what your day needs when we put the proposal together, rather than quoting a number now that may not fit.",
  },
];

export default function MonthOfWeddingCoordination() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSeo({
    title: "Month-of Wedding Coordination | One in a Miller Events",
    description:
      "Month-of wedding coordination in the North Country, NY. One in a Miller Events finalizes timelines, confirms vendors, and runs your wedding day for $1,000.",
    path: "/month-of-wedding-coordination",
    keywords:
      "month-of wedding coordination, month of wedding coordinator, North Country NY wedding coordinator, Upstate NY wedding planner, Forever and Always package, wedding coordination services",
  });

  useJsonLd("service-month-of-coordination-jsonld", {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Month-of Coordination — Forever and Always",
    serviceType: "Month-of Wedding Coordination",
    description:
      "Month-of wedding coordination from One in a Miller Events for couples in the North Country and Upstate NY. Beginning in the final weeks before the wedding: vendor confirmation and communication, timeline finalization, logistics review, rehearsal direction, and wedding-day management.",
    url: `${SITE_URL}/month-of-wedding-coordination`,
    provider: {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#business`,
      name: "One in a Miller Events",
      url: `${SITE_URL}/`,
    },
    areaServed: [
      { "@type": "Place", name: "North Country, NY" },
      { "@type": "Place", name: "Upstate NY" },
    ],
    offers: {
      "@type": "Offer",
      name: "Month-of Coordination — Forever and Always",
      price: "1000",
      priceCurrency: "USD",
      description:
        "Professional coordination in the final weeks leading up to the wedding: reviewing details, finalizing timelines, communicating with vendors, and organizing the final weeks.",
    },
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".reveal").forEach((el, i) => {
              setTimeout(() => el.classList.add("visible"), i * 110);
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (pageRef.current) observer.observe(pageRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen" style={{ background: "#FAF6F0" }}>
      <Navigation />

      {/* Hero */}
      <section
        className="relative overflow-hidden"
        style={{ paddingTop: "132px", paddingBottom: "72px", background: "#FAF6F0" }}
      >
        <div
          className="absolute -top-24 -left-32 w-[460px] h-[460px] pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(184, 131, 58, 0.07) 0%, transparent 70%)",
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
          }}
        />
        <div className="container relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="reveal">
              <div className="flex items-center gap-4 mb-5">
                <span className="sunburst-line" style={{ margin: 0 }} />
                <p className="section-label">The Forever and Always Package</p>
              </div>

              <h1
                className="font-display leading-tight mb-6"
                style={{ fontSize: "clamp(34px, 4.4vw, 56px)", fontWeight: 400, color: "#2C2416" }}
              >
                Month-of Wedding Coordination in the{" "}
                <span style={{ fontStyle: "italic", color: "#B8833A" }}>
                  North Country, NY
                </span>
              </h1>

              <p
                className="font-body leading-relaxed mb-5"
                style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}
              >
                Month-of coordination is for couples who have already booked their venue
                and key vendors and want a professional to bring the remaining pieces
                together. We step in during the final weeks before your wedding — reviewing
                the details, finalizing the timeline, communicating with your vendors, and
                making sure nothing is overlooked — then we run the day itself. The
                Forever and Always package is <strong style={{ fontWeight: 500 }}>$1,000</strong>.
              </p>

              <p
                className="font-body leading-relaxed mb-8"
                style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
              >
                If you are not sure whether month-of is the right level for where you are
                right now, that is a fair question and worth asking. We would rather point
                you to the right package than sell you the wrong one.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link to="/#contact" className="btn-gold justify-center">
                  Start the Conversation
                </Link>
                <a
                  href="mailto:Chelsea@oneinamillerevents.com"
                  className="btn-outline-gold justify-center"
                >
                  Email Chelsea
                </a>
              </div>
            </div>

            <div className="reveal relative" style={{ transitionDelay: "120ms" }}>
              <div
                className="absolute -top-4 -right-4 w-full h-full pointer-events-none hidden lg:block"
                style={{ border: "1px solid rgba(184, 131, 58, 0.35)" }}
              />
              <div className="relative w-full h-[320px] sm:h-[420px] lg:h-[520px] overflow-hidden">
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/da7f69f0-9449-4d1c-b051-866bd2e83335_compressed_750550387_2792692514445830_5264774640035691480_n.webp"
                  alt="Bride and groom kissing on a wooden dock beside a lakeside lodge in the North Country, with mountains behind them"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-body text-xs mt-3" style={{ color: "#7A6A55" }}>
                Ernst &amp; Co Photography
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What's included */}
      <section className="relative py-20 lg:py-28" style={{ background: "#F2EBE0" }}>
        <div
          className="absolute top-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.3), transparent)",
          }}
        />
        <div className="container">
          <div className="max-w-2xl mb-14">
            <div className="reveal flex items-center gap-4 mb-4">
              <span className="sunburst-line" style={{ margin: 0 }} />
              <p className="section-label">Scope of Work</p>
            </div>
            <h2
              className="reveal font-display leading-tight mb-4"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
            >
              What the Forever and Always Package{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Includes</span>
            </h2>
            <p
              className="reveal font-body leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Spelled out plainly, so you know exactly what you are handing over and what
              stays with you.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {included.map((item, index) => (
              <div
                key={item.title}
                className="reveal p-7 lg:p-8"
                style={{
                  transitionDelay: `${index * 60}ms`,
                  background: "#FFFFFF",
                  border: "1px solid rgba(184, 131, 58, 0.15)",
                }}
              >
                <div className="flex items-start gap-5">
                  <div
                    className="w-12 h-12 flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(184, 131, 58, 0.09)", borderRadius: "2px" }}
                  >
                    <i className={item.icon} style={{ fontSize: "22px", color: "#B8833A" }} />
                  </div>
                  <div className="min-w-0">
                    <h3
                      className="font-display mb-2 leading-snug"
                      style={{ fontSize: "22px", fontWeight: 500, color: "#2C2416" }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="font-body leading-relaxed"
                      style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                    >
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="py-20 lg:py-28" style={{ background: "#FAF6F0" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">Is This You?</p>
              <span className="sunburst-line" />
            </div>
            <h2
              className="reveal font-display leading-tight"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
            >
              Who Month-of Coordination{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Is For</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {audiences.map((item, index) => (
              <div
                key={item.title}
                className="reveal p-8"
                style={{
                  transitionDelay: `${index * 70}ms`,
                  background: "#FFFFFF",
                  border: "1px solid rgba(184, 131, 58, 0.15)",
                  borderTop: "2px solid #B8833A",
                }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center mb-5"
                  style={{ color: "#B8833A" }}
                >
                  <i className={item.icon} style={{ fontSize: "24px" }} />
                </div>
                <h3
                  className="font-display mb-3 leading-snug"
                  style={{ fontSize: "24px", fontWeight: 500, color: "#2C2416" }}
                >
                  {item.title}
                </h3>
                <p
                  className="font-body leading-relaxed"
                  style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's not for */}
      <section className="py-20 lg:py-28" style={{ background: "#5C6B4A" }}>
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
            <div className="reveal">
              <div className="flex items-center gap-4 mb-4">
                <span className="sunburst-line" style={{ margin: 0, background: "rgba(212, 168, 85, 0.6)" }} />
                <p className="section-label" style={{ color: "#D4A855" }}>
                  An Honest Answer
                </p>
              </div>
              <h2
                className="font-display leading-tight mb-5"
                style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#FAF6F0" }}
              >
                Who It Is{" "}
                <span style={{ fontStyle: "italic", color: "#D4A855" }}>Not For</span>
              </h2>
              <p
                className="font-body leading-relaxed mb-5"
                style={{ color: "rgba(250, 246, 240, 0.78)", fontSize: "16px", fontWeight: 300 }}
              >
                Month-of coordination assumes the venue and the key vendors are already
                booked. If you are still choosing a venue, still interviewing caterers, or
                still building the design, there is a whole season of decisions ahead that
                this package does not cover — and squeezing it in would mean months of work
                landing on us in three weeks.
              </p>
              <p
                className="font-body leading-relaxed mb-7"
                style={{ color: "rgba(250, 246, 240, 0.78)", fontSize: "16px", fontWeight: 300 }}
              >
                In that case, full-service planning is the better fit — vendor sourcing,
                budget guidance, design direction, and the timeline all built with you from
                the beginning, from $1,500.
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  to="/full-service-wedding-planning"
                  className="btn-gold justify-center"
                >
                  See Full-Service Planning
                </Link>
                <Link
                  to="/faq"
                  className="justify-center inline-flex items-center gap-2 font-body text-xs tracking-widest uppercase transition-colors duration-200"
                  style={{ color: "#D4A855", padding: "14px 0" }}
                >
                  Compare All Packages
                  <i className="ri-arrow-right-line" style={{ fontSize: "14px" }} />
                </Link>
              </div>
            </div>

            <div className="reveal" style={{ transitionDelay: "100ms" }}>
              <div className="w-full h-[280px] sm:h-[360px] lg:h-[420px] overflow-hidden">
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/b9c96d79-ebae-496f-bb25-8bcee8224708_compressed_752229923_2203957590459444_1731859063930493016_n.webp"
                  alt="Wedding guests seated inside a rustic North Country barn for an indoor ceremony"
                  className="w-full h-full object-cover"
                />
              </div>
              <p
                className="font-body text-xs mt-3"
                style={{ color: "rgba(250, 246, 240, 0.55)" }}
              >
                Christina Fenner Photography
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 lg:py-28" style={{ background: "#F2EBE0" }}>
        <div className="container">
          <div className="max-w-2xl mb-14">
            <div className="reveal flex items-center gap-4 mb-4">
              <span className="sunburst-line" style={{ margin: 0 }} />
              <p className="section-label">Side by Side</p>
            </div>
            <h2
              className="reveal font-display leading-tight mb-4"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
            >
              Month-of vs Day-of vs{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Full-Service</span>
            </h2>
            <p
              className="reveal font-body leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              The real difference between these packages is not the length of the list. It
              is when we step in, and how many decisions are still yours to make when we
              do.
            </p>
          </div>

          <div className="space-y-4">
            {compare.map((pkg, index) => (
              <div
                key={pkg.name}
                className="reveal p-6 lg:p-8"
                style={{
                  transitionDelay: `${index * 60}ms`,
                  background: pkg.name.includes("Month-of") ? "#FFFFFF" : "rgba(255, 255, 255, 0.6)",
                  border: pkg.name.includes("Month-of")
                    ? "1px solid rgba(184, 131, 58, 0.45)"
                    : "1px solid rgba(184, 131, 58, 0.15)",
                }}
              >
                <div className="grid lg:grid-cols-[1.1fr_1.4fr] gap-4 lg:gap-10 items-start">
                  <div>
                    <div className="flex items-baseline gap-3 flex-wrap mb-2">
                      <h3
                        className="font-display leading-snug"
                        style={{ fontSize: "22px", fontWeight: 500, color: "#2C2416" }}
                      >
                        {pkg.name}
                      </h3>
                      <span
                        className="font-display whitespace-nowrap"
                        style={{ fontSize: "20px", color: "#B8833A" }}
                      >
                        {pkg.price}
                      </span>
                    </div>
                    <p
                      className="font-body text-xs tracking-widest uppercase"
                      style={{ color: "#7A6A55" }}
                    >
                      {pkg.when}
                    </p>
                  </div>
                  <p
                    className="font-body leading-relaxed"
                    style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                  >
                    {pkg.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className="reveal font-body mt-8 max-w-2xl leading-relaxed"
            style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
          >
            Weighing day-of against full-service too? Our{" "}
            <Link
              to="/blog/do-you-need-a-wedding-planner"
              style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              guide to day-of, month-of, and full planning
            </Link>{" "}
            walks through the decision in more detail.
          </p>
        </div>
      </section>

      {/* Timeline / process */}
      <section className="py-20 lg:py-28" style={{ background: "#FAF6F0" }}>
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">What It Looks Like</p>
              <span className="sunburst-line" />
            </div>
            <h2
              className="reveal font-display leading-tight mb-4"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
            >
              A Realistic Month-of{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Timeline</span>
            </h2>
            <p
              className="reveal font-body leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Two parts: the weeks we work beside you, and the four steps of our process
              that frame them.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Week-by-week */}
            <div className="reveal">
              <p className="section-label mb-6">The Final Weeks</p>
              <div className="space-y-6">
                {weeks.map((phase) => (
                  <div
                    key={phase.label}
                    className="pl-6"
                    style={{ borderLeft: "1px solid rgba(184, 131, 58, 0.35)" }}
                  >
                    <h3
                      className="font-display mb-2 leading-snug"
                      style={{ fontSize: "20px", fontWeight: 500, color: "#2C2416" }}
                    >
                      {phase.label}
                    </h3>
                    <p
                      className="font-body leading-relaxed"
                      style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                    >
                      {phase.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Four steps */}
            <div className="reveal" style={{ transitionDelay: "100ms" }}>
              <p className="section-label mb-6">Our Four-Step Process</p>
              <div className="space-y-4">
                {phases.map((step) => (
                  <div
                    key={step.number}
                    className="p-6"
                    style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
                  >
                    <div className="flex items-start gap-5">
                      <span
                        className="font-display flex-shrink-0"
                        style={{ fontSize: "24px", color: "#B8833A", lineHeight: 1.1 }}
                      >
                        {step.number}
                      </span>
                      <div className="min-w-0">
                        <h3
                          className="font-display mb-2 leading-snug"
                          style={{ fontSize: "20px", fontWeight: 500, color: "#2C2416" }}
                        >
                          {step.title}
                        </h3>
                        <p
                          className="font-body leading-relaxed"
                          style={{ color: "#5C4A30", fontSize: "14px", fontWeight: 300 }}
                        >
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we need */}
      <section className="py-20 lg:py-28" style={{ background: "#F2EBE0" }}>
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-start">
            <div className="reveal">
              <div className="flex items-center gap-4 mb-4">
                <span className="sunburst-line" style={{ margin: 0 }} />
                <p className="section-label">To Get Started</p>
              </div>
              <h2
                className="font-display leading-tight mb-5"
                style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
              >
                What We Need{" "}
                <span style={{ fontStyle: "italic", color: "#B8833A" }}>From You</span>
              </h2>
              <p
                className="font-body leading-relaxed mb-6"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                Month-of coordination moves quickly once it starts, and it moves much more
                smoothly when a handful of things are already in one place. You do not need
                to have everything polished — you just need to hand over what exists.
              </p>
              <p
                className="font-body leading-relaxed"
                style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
              >
                If some of these are missing, say so. Missing pieces are exactly the kind of
                thing we can help sort out in the first weeks.
              </p>
            </div>

            <div className="reveal" style={{ transitionDelay: "100ms" }}>
              <div
                className="p-8 lg:p-10"
                style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.25)" }}
              >
                <ul className="space-y-5">
                  {[
                    {
                      title: "Your wedding date and venue",
                      text: "The date, the contract, and the venue contact — so we know who to speak to and what the building allows.",
                    },
                    {
                      title: "Your signed vendor contracts",
                      text: "Photographer, caterer, florist, DJ, rentals — whatever is booked. We will read them rather than ask you to summarise them.",
                    },
                    {
                      title: "A working guest count",
                      text: "Even if RSVPs are still coming in. We need a realistic number for the caterer, the rentals, and the floor plan.",
                    },
                    {
                      title: "Your vision list",
                      text: "The pieces that matter to you — the first look, the song, the table setup, the moment you are picturing. Plain notes are fine.",
                    },
                    {
                      title: "Access to your vendor threads",
                      text: "So we can take over the communication rather than start over. From that point forward, vendor questions come to us.",
                    },
                    {
                      title: "One decision-maker on your side",
                      text: "One person we can check with quickly when something needs a call on the day. Usually one partner, sometimes a parent.",
                    },
                  ].map((item, index) => (
                    <li key={item.title} className="flex items-start gap-4">
                      <span
                        className="flex items-center justify-center flex-shrink-0 w-7 h-7 rounded-full font-body text-xs"
                        style={{ background: "rgba(184, 131, 58, 0.12)", color: "#B8833A" }}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          className="font-body mb-1"
                          style={{ color: "#2C2416", fontSize: "15px", fontWeight: 500 }}
                        >
                          {item.title}
                        </p>
                        <p
                          className="font-body leading-relaxed"
                          style={{ color: "#5C4A30", fontSize: "14px", fontWeight: 300 }}
                        >
                          {item.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/#contact"
                  className="btn-gold w-full justify-center mt-8"
                >
                  Inquire About Forever and Always
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28" style={{ background: "#FAF6F0" }}>
        <div className="container" style={{ maxWidth: "900px" }}>
          <div className="text-center mb-12">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">Good Questions</p>
              <span className="sunburst-line" />
            </div>
            <h2
              className="reveal font-display leading-tight"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
            >
              Month-of{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Questions</span>
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={item.q}
                  className="reveal overflow-hidden transition-all duration-300"
                  style={{
                    background: "#FFFFFF",
                    border: isOpen
                      ? "1px solid rgba(184, 131, 58, 0.4)"
                      : "1px solid rgba(184, 131, 58, 0.15)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left p-6 cursor-pointer"
                  >
                    <h3
                      className="font-display font-medium leading-snug"
                      style={{ fontSize: "clamp(18px, 2.1vw, 23px)", color: "#2C2416" }}
                    >
                      {item.q}
                    </h3>
                    <span
                      className="flex items-center justify-center flex-shrink-0 w-8 h-8 rounded-full transition-transform duration-300"
                      style={{
                        background: "rgba(184, 131, 58, 0.1)",
                        color: "#B8833A",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      <i className="ri-add-line" style={{ fontSize: "18px" }} />
                    </span>
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-in-out"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="font-body leading-relaxed px-6 pb-6"
                        style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
                      >
                        {item.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <p
            className="reveal font-body text-center mt-10 leading-relaxed"
            style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
          >
            Looking for general questions about working together? That is all on the{" "}
            <Link
              to="/faq"
              style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              FAQ page
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-24" style={{ background: "#FAF6F0", paddingTop: "24px" }}>
        <div className="container">
          <div
            className="reveal text-center px-6 py-14 lg:px-16 lg:py-16"
            style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.2)" }}
          >
            <p className="section-label mb-4">You Have Done the Hard Part</p>
            <h2
              className="font-display leading-tight mb-5"
              style={{ fontSize: "clamp(28px, 3.4vw, 42px)", fontWeight: 400, color: "#2C2416" }}
            >
              Now let it be{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>enjoyed</span>
            </h2>
            <p
              className="font-body leading-relaxed max-w-xl mx-auto mb-8"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Tell us your date, your venue, and what is already booked. We will read it
              honestly and tell you whether month-of coordination covers what is left — or
              whether you need something different.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="mailto:Chelsea@oneinamillerevents.com" className="btn-gold">
                Email Chelsea
              </a>
              <Link to="/#contact" className="btn-outline-gold">
                Use the Contact Form
              </Link>
            </div>
            <p className="font-body text-sm mt-7" style={{ color: "#7A6A55", fontWeight: 300 }}>
              Serving the North Country, Upstate NY, and other arranged areas of New York.{" "}
              <Link
                to="/"
                style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
              >
                Return to the homepage
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}