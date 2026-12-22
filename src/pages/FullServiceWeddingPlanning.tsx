import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSeo, SITE_URL } from "@/hooks/useSeo";
import { useJsonLd } from "@/hooks/useStructuredData";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const included = [
  {
    icon: "ri-search-eye-line",
    title: "Vendor Sourcing & Vetting",
    description:
      "We find and evaluate the photographers, caterers, florists, and bands whose work fits your day — then tell you honestly which ones suit your budget and your style.",
  },
  {
    icon: "ri-wallet-3-line",
    title: "Budget Assistance",
    description:
      "Your budget is tracked from the first conversation, not checked at the end. We help you prioritize what matters and catch costs before they surprise you.",
  },
  {
    icon: "ri-palette-line",
    title: "Design Direction & Mood Boards",
    description:
      "Color palettes, tablescapes, ceremony moments, and the details that carry your story through the room — developed together and kept cohesive from start to finish.",
  },
  {
    icon: "ri-calendar-check-line",
    title: "Timeline Development",
    description:
      "A working timeline built around your vendors, your venue, and your family, then refined as the date gets close so nothing depends on guesswork.",
  },
  {
    icon: "ri-file-list-3-line",
    title: "Vendor Communication & Contract Coordination",
    description:
      "We are the point of contact. Questions, confirmations, and contracts run through us so you are not forwarding emails at midnight.",
  },
  {
    icon: "ri-group-line",
    title: "Rehearsal Direction",
    description:
      "Your walk-through, your bridal party, and your readers all get clear direction the day before, so the ceremony feels calm instead of improvised.",
  },
  {
    icon: "ri-sun-line",
    title: "Wedding-Day Execution",
    description:
      "From setup through the last dance, we manage the room, the schedule, and the moving parts — and you stay a guest at your own wedding.",
  },
];

const audiences = [
  {
    icon: "ri-compass-3-line",
    title: "Couples who want a partner from the start",
    description:
      "If you would rather have one experienced person guiding decisions from engagement through the wedding weekend, this is the package built for that. You get continuity instead of re-explaining your wedding to a new vendor every week.",
  },
  {
    icon: "ri-flight-takeoff-line",
    title: "Couples planning from out of town",
    description:
      "Planning a North Country wedding from another state or another country means you cannot run out to a venue on a Tuesday afternoon. We can walk spaces on your behalf and report back honestly.",
  },
  {
    icon: "ri-time-line",
    title: "Couples with full calendars",
    description:
      "Two demanding jobs, a move, a family to care for — planning can still happen, but it needs someone holding the thread between decisions so nothing stalls for a month at a time.",
  },
  {
    icon: "ri-layout-masonry-line",
    title: "Couples who want design and logistics together",
    description:
      "Some planners are design-led and hand off the operational side. Some are logistics-only. Full-service planning means the look and the run-of-show are built by the same people, so the beautiful plan is also the workable one.",
  },
];

const steps = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "We start with a relaxed conversation — getting to know you, your vision, and what makes your love story uniquely yours. No pressure, just connection.",
  },
  {
    number: "02",
    title: "Proposal & Planning",
    description:
      "I craft a personalized proposal outlining services, investment, and a preliminary vision for your day. Once we're aligned, the real planning begins.",
  },
  {
    number: "03",
    title: "Design & Curation",
    description:
      "Together we develop your aesthetic — mood boards, color palettes, vendor recommendations, and a detailed timeline that brings your vision to life.",
  },
  {
    number: "04",
    title: "Your Perfect Day",
    description:
      "On the day itself, I'm there from first light to last dance — managing every detail so you can be fully present and completely at ease.",
  },
];

const team = [
  {
    name: "Chelsea",
    role: "Owner & Lead Wedding Planner",
    note: "Certified member of the Wedding Planner Society.",
  },
  {
    name: "Josh",
    role: "Wedding Assistant & Co-Owner",
    note: "Also builds and assembles the arbors rented for the day.",
  },
  { name: "Victoria", role: "Wedding Assistant", note: "" },
  { name: "Amber", role: "Wedding Assistant", note: "" },
  { name: "Katie", role: "Wedding Assistant", note: "" },
  { name: "Meredith", role: "Wedding Assistant", note: "" },
];

const faqs = [
  {
    q: "What does full-service wedding planning include?",
    a: "Everything from vendor sourcing and vetting to budget assistance, design direction and mood boards, timeline development, vendor communication and contract coordination, rehearsal direction, and wedding-day execution. In practice it means you make the decisions that matter to you, and we carry the research, the follow-up, and the logistics around them — from engagement through the entire wedding weekend.",
  },
  {
    q: "How is full-service planning different from month-of or day-of coordination?",
    a: "The difference is when we step in and how much we build with you. Full-service planning starts at engagement and includes design direction and vendor selection. Month-of coordination is for couples who already have their venue and key vendors and want help in the final weeks. Day-of coordination begins two weeks before the wedding and focuses on finalizing the timeline and running the day. There is a full comparison on the journal if you want to weigh them side by side.",
  },
  {
    q: "Do you work with couples planning from out of town?",
    a: "Yes. A good share of the couples we work with are planning a North Country wedding from somewhere else, and full-service planning is often the reason they can. We can visit venues on your behalf, sit in vendor conversations you cannot attend, and keep the decisions moving between your visits.",
  },
  {
    q: "How do we get started?",
    a: "Send an email to Chelsea@oneinamillerevents.com, or use the contact form on the homepage, and tell us your date, your venue if you have one, and a little about what you are picturing. We will set up a discovery call — a relaxed conversation, no pressure — and go from there.",
  },
];

export default function FullServiceWeddingPlanning() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useSeo({
    title:
      "Full-Service Wedding Planning in the North Country, NY | One in a Miller Events",
    description:
      "Full-service wedding planning with Chelsea at One in a Miller Events: vendor selection, budget guidance, design, timeline, and wedding-day execution across the North Country and Upstate NY.",
    path: "/full-service-wedding-planning",
    keywords:
      "full-service wedding planning, full-service wedding planner North Country NY, Upstate NY wedding planner, wedding planning services, One in a Miller Events",
  });

  useJsonLd("service-full-service-planning-jsonld", {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Full-Service Wedding Planning",
    serviceType: "Full-Service Wedding Planning",
    description:
      "Full-service wedding planning with Chelsea at One in a Miller Events, covering vendor selection, budget guidance, design direction, timeline development, vendor communication, and wedding-day execution across the North Country and Upstate NY.",
    url: `${SITE_URL}/full-service-wedding-planning`,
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
            {/* Copy */}
            <div className="reveal">
              <div className="flex items-center gap-4 mb-5">
                <span className="sunburst-line" style={{ margin: 0 }} />
                <p className="section-label">The Ever After Package</p>
              </div>

              <h1
                className="font-display leading-tight mb-6"
                style={{ fontSize: "clamp(34px, 4.4vw, 56px)", fontWeight: 400, color: "#2C2416" }}
              >
                Full-Service Wedding Planning in the{" "}
                <span style={{ fontStyle: "italic", color: "#B8833A" }}>
                  North Country, NY
                </span>
              </h1>

              <p
                className="font-body leading-relaxed mb-5"
                style={{ color: "#5C4A30", fontSize: "17px", fontWeight: 300 }}
              >
                Full-service wedding planning here means Chelsea and her team guide you
                from engagement through the entire wedding weekend — vendor selection,
                budget guidance, design direction, timeline development, vendor
                communication, and wedding-day execution across the North Country and
                Upstate NY. You make the decisions that matter to you; we carry the
                research, the follow-up, and the logistics around them.
              </p>

              <p
                className="font-body leading-relaxed mb-8"
                style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
              >
                If you are early in planning and not sure what you need yet, reach out.
                A short conversation is usually enough to tell whether this is the right
                fit for your date and your budget.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link to="/#contact" className="btn-gold justify-center">
                  Start the Conversation
                </Link>
                <a href="mailto:Chelsea@oneinamillerevents.com" className="btn-outline-gold justify-center">
                  Email Chelsea
                </a>
              </div>
            </div>

            {/* Image */}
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
              <p
                className="font-body text-xs mt-3"
                style={{ color: "#7A6A55" }}
              >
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
          style={{ background: "linear-gradient(to right, transparent, rgba(184, 131, 58, 0.3), transparent)" }}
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
              What Full-Service Wedding{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Planning Includes</span>
            </h2>
            <p
              className="reveal font-body leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              This is the scope of the Ever After package, spelled out plainly — no vague
              promises, no surprise line items halfway through the year.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {included.map((item, index) => (
              <div
                key={item.title}
                className="reveal p-7 lg:p-8 transition-all duration-300"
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

          <p
            className="reveal font-body mt-10 max-w-2xl leading-relaxed"
            style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
          >
            Curious what planning typically costs in this region? Our{" "}
            <Link
              to="/blog/wedding-planner-cost-north-country-ny"
              style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              wedding planner cost guide for the North Country
            </Link>{" "}
            walks through the numbers in more detail.
          </p>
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
              Who Full-Service Planning{" "}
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
                  borderTop: "2px solid #B8833A",
                  border: "1px solid rgba(184, 131, 58, 0.15)",
                  borderTopWidth: "2px",
                  borderTopColor: "#B8833A",
                }}
              >
                <div className="w-10 h-10 flex items-center justify-center mb-5" style={{ color: "#B8833A" }}>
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

          <p
            className="reveal text-center font-body mt-10 max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
          >
            Not sure full-service is the right level for where you are right now? That is
            a completely fair question — and one we will answer honestly. The{" "}
            <Link
              to="/faq"
              style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
            >
              FAQ page
            </Link>{" "}
            covers the differences between the packages.
          </p>
        </div>
      </section>

      {/* How it works */}
      <section className="relative py-20 lg:py-28 overflow-hidden" style={{ background: "#5C6B4A" }}>
        <div
          className="absolute -top-32 -right-32 w-96 h-96 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse, rgba(212, 168, 85, 0.09) 0%, transparent 70%)",
            borderRadius: "60% 40% 70% 30% / 50% 60% 40% 50%",
          }}
        />
        <div className="container relative">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" style={{ background: "rgba(212, 168, 85, 0.6)" }} />
              <p className="section-label" style={{ color: "#D4A855" }}>Our Process</p>
              <span className="sunburst-line" style={{ background: "rgba(212, 168, 85, 0.6)" }} />
            </div>
            <h2
              className="reveal font-display leading-tight mb-4"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#FAF6F0" }}
            >
              How It{" "}
              <span style={{ fontStyle: "italic", color: "#D4A855" }}>Works</span>
            </h2>
            <p
              className="reveal font-body leading-relaxed"
              style={{ color: "rgba(250, 246, 240, 0.7)", fontSize: "16px", fontWeight: 300 }}
            >
              Four steps, the same ones we follow with every full-service couple.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="reveal"
                style={{ transitionDelay: `${index * 110}ms` }}
              >
                <div
                  className="w-14 h-14 flex items-center justify-center mb-6"
                  style={{
                    border: "1px solid rgba(212, 168, 85, 0.5)",
                    background: "rgba(212, 168, 85, 0.08)",
                  }}
                >
                  <span className="font-display font-light" style={{ color: "#D4A855", fontSize: "22px" }}>
                    {step.number}
                  </span>
                </div>
                <h3 className="font-display mb-3" style={{ fontSize: "23px", fontWeight: 500, color: "#FAF6F0" }}>
                  {step.title}
                </h3>
                <div className="w-8 h-px mb-4" style={{ background: "rgba(212, 168, 85, 0.5)" }} />
                <p
                  className="font-body leading-relaxed"
                  style={{ color: "rgba(250, 246, 240, 0.72)", fontSize: "15px", fontWeight: 300 }}
                >
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment */}
      <section className="py-20 lg:py-28" style={{ background: "#FAF6F0" }}>
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-start">
            <div className="reveal">
              <div className="flex items-center gap-4 mb-4">
                <span className="sunburst-line" style={{ margin: 0 }} />
                <p className="section-label">Investment</p>
              </div>
              <h2
                className="font-display leading-tight mb-5"
                style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
              >
                What It{" "}
                <span style={{ fontStyle: "italic", color: "#B8833A" }}>Costs</span>
              </h2>
              <p
                className="font-body leading-relaxed mb-5"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                Full-service planning — the Ever After package — is{" "}
                <strong style={{ fontWeight: 500 }}>$1,500</strong>. That covers the scope
                above from engagement through the wedding weekend.
              </p>
              <p
                className="font-body leading-relaxed mb-6"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                Not every couple needs that much, and we will say so when it is true. The
                other packages are available too:
              </p>

              <ul className="space-y-3 mb-6">
                {([
                  { name: "Month-of Coordination — Forever and Always", price: "$1,000", to: "/month-of-wedding-coordination" },
                  { name: "Day-of Coordination — The Big Day", price: "$800", to: "" },
                  { name: "Coaching & Timeline Creation", price: "$100 / session", to: "" },
                ] as { name: string; price: string; to: string }[]).map((pkg) => (
                  <li key={pkg.name} className="flex items-center justify-between gap-4 pb-3" style={{ borderBottom: "1px solid rgba(184, 131, 58, 0.15)" }}>
                    {pkg.to ? (
                      <Link
                        to={pkg.to}
                        className="font-body"
                        style={{ color: "#B8833A", fontSize: "15px", fontWeight: 300, textDecoration: "underline", textUnderlineOffset: "3px" }}
                      >
                        {pkg.name}
                      </Link>
                    ) : (
                      <span className="font-body" style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}>
                        {pkg.name}
                      </span>
                    )}
                    <span className="font-display whitespace-nowrap" style={{ color: "#B8833A", fontSize: "18px" }}>
                      {pkg.price}
                    </span>
                  </li>
                ))}
              </ul>

              <p
                className="font-body leading-relaxed mb-8"
                style={{ color: "#7A6A55", fontSize: "15px", fontWeight: 300 }}
              >
                Already have your venue and key vendors secured and just want the final
                weeks handled? That is month-of coordination —{" "}
                <Link
                  to="/month-of-wedding-coordination"
                  style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
                >
                  here is exactly what that covers
                </Link>
                .
              </p>

              <Link to="/faq" className="btn-outline-gold">
                Help Me Choose
              </Link>
            </div>

            <div className="reveal" style={{ transitionDelay: "100ms" }}>
              <div
                className="p-8 lg:p-10"
                style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.25)" }}
              >
                <p className="section-label mb-3">Full-Service Planning</p>
                <h3 className="font-display mb-2" style={{ fontSize: "32px", fontWeight: 500, color: "#2C2416" }}>
                  Ever After
                </h3>
                <div className="w-10 h-px mb-5" style={{ background: "#B8833A" }} />
                <p
                  className="font-display mb-6"
                  style={{ fontSize: "44px", fontWeight: 400, color: "#B8833A", lineHeight: 1 }}
                >
                  $1,500
                </p>
                <p
                  className="font-body leading-relaxed mb-6"
                  style={{ color: "#5C4A30", fontSize: "15px", fontWeight: 300 }}
                >
                  Comprehensive guidance from engagement through the entire wedding
                  weekend — vendor selection, budget assistance, design direction, timeline
                  development, and wedding-day execution, with Chelsea and the team beside
                  you the whole way.
                </p>
                <Link to="/#contact" className="btn-gold w-full justify-center">
                  Inquire About Ever After
                </Link>
              </div>
              <p
                className="font-body text-xs mt-4"
                style={{ color: "#7A6A55", fontWeight: 300 }}
              >
                Reach Chelsea directly at{" "}
                <a
                  href="mailto:Chelsea@oneinamillerevents.com"
                  style={{ color: "#B8833A" }}
                >
                  Chelsea@oneinamillerevents.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28" style={{ background: "#F2EBE0" }}>
        <div className="container">
          <div className="grid lg:grid-cols-[1fr_1.15fr] gap-12 lg:gap-16 items-center">
            <div className="reveal relative">
              <div className="w-full h-[300px] sm:h-[380px] overflow-hidden">
                <img
                  src="https://storage.readdy-site.link/project_files/4686e79e-6e15-4a1f-b4ed-533450af025a/b9c96d79-ebae-496f-bb25-8bcee8224708_compressed_752229923_2203957590459444_1731859063930493016_n.webp"
                  alt="Indoor wedding ceremony with guests seated inside a rustic barn venue in the North Country"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="font-body text-xs mt-3" style={{ color: "#7A6A55" }}>
                Christina Fenner Photography
              </p>
            </div>

            <div className="reveal" style={{ transitionDelay: "100ms" }}>
              <div className="flex items-center gap-4 mb-4">
                <span className="sunburst-line" style={{ margin: 0 }} />
                <p className="section-label">The People</p>
              </div>
              <h2
                className="font-display leading-tight mb-5"
                style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
              >
                A Team{" "}
                <span style={{ fontStyle: "italic", color: "#B8833A" }}>Behind Your Day</span>
              </h2>
              <p
                className="font-body leading-relaxed mb-7"
                style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
              >
                Chelsea leads the business and is a certified member of the Wedding Planner
                Society. She started planning in 2023 after planning her own wedding. On the
                day itself, you are not working with one person trying to be everywhere at
                once — the team splits the room and the timeline.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {team.map((member) => (
                  <div
                    key={member.name}
                    className="p-4"
                    style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
                  >
                    <p className="font-display" style={{ fontSize: "20px", fontWeight: 500, color: "#2C2416" }}>
                      {member.name}
                    </p>
                    <p className="font-body text-xs tracking-wide uppercase mt-1" style={{ color: "#B8833A" }}>
                      {member.role}
                    </p>
                    {member.note && (
                      <p className="font-body mt-2" style={{ color: "#7A6A55", fontSize: "13px", fontWeight: 300 }}>
                        {member.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Serving area */}
      <section className="py-20 lg:py-28" style={{ background: "#FAF6F0" }}>
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <div className="reveal flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">Where We Work</p>
              <span className="sunburst-line" />
            </div>
            <h2
              className="reveal font-display leading-tight mb-5"
              style={{ fontSize: "clamp(30px, 3.6vw, 46px)", fontWeight: 400, color: "#2C2416" }}
            >
              Serving the North Country{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>and Upstate NY</span>
            </h2>
            <p
              className="reveal font-body leading-relaxed"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              We are based in the North Country and plan weddings throughout Upstate NY,
              along with other arranged areas of New York. Knowing the region matters more
              than it sounds: which barns have reliable power, which lakeside venues need a
              wind plan, how far your vendors are actually driving, and how early the season
              turns.
            </p>
          </div>

          <div className="reveal grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: "ri-map-pin-2-line",
                title: "North Country, NY",
                text: "Our home base — barns, lakeside lodges, historic buildings, and tented receptions across the region.",
              },
              {
                icon: "ri-road-map-line",
                title: "Upstate NY",
                text: "Weddings throughout Upstate New York, with travel planned into the timeline rather than discovered on the day.",
              },
              {
                icon: "ri-compass-line",
                title: "Other Arranged Areas",
                text: "If your celebration sits a little outside the usual map, ask. Some dates and locations work beautifully.",
              },
            ].map((area) => (
              <div
                key={area.title}
                className="text-center p-7"
                style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.15)" }}
              >
                <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center" style={{ color: "#B8833A" }}>
                  <i className={area.icon} style={{ fontSize: "26px" }} />
                </div>
                <h3 className="font-display mb-2" style={{ fontSize: "21px", fontWeight: 500, color: "#2C2416" }}>
                  {area.title}
                </h3>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "14px", fontWeight: 300 }}>
                  {area.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 lg:py-28" style={{ background: "#F2EBE0" }}>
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
              Frequently Asked{" "}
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
                        {index === 1 ? (
                          <>
                            The difference is when we step in and how much we build with
                            you. Full-service planning starts at engagement and includes
                            design direction and vendor selection. Month-of coordination is
                            for couples who already have their venue and key vendors and
                            want help in the final weeks. Day-of coordination begins two
                            weeks before the wedding and focuses on finalizing the timeline
                            and running the day. There is a full comparison on the journal
                            —{" "}
                            <Link
                              to="/blog/do-you-need-a-wedding-planner"
                              style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}
                            >
                              day-of, month-of, and full planning explained
                            </Link>{" "}
                            — if you want to weigh them side by side.
                          </>
                        ) : (
                          item.a
                        )}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-24" style={{ background: "#FAF6F0", paddingTop: "72px" }}>
        <div className="container">
          <div
            className="reveal text-center px-6 py-14 lg:px-16 lg:py-16"
            style={{ background: "#FFFFFF", border: "1px solid rgba(184, 131, 58, 0.2)" }}
          >
            <p className="section-label mb-4">Your Story Deserves This</p>
            <h2
              className="font-display leading-tight mb-5"
              style={{ fontSize: "clamp(28px, 3.4vw, 42px)", fontWeight: 400, color: "#2C2416" }}
            >
              Let's start with a{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>conversation</span>
            </h2>
            <p
              className="font-body leading-relaxed max-w-xl mx-auto mb-8"
              style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}
            >
              Tell us your date, your venue if you have one, and what you are picturing. If
              you are still choosing between packages, that is exactly what the discovery
              call is for.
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
              Prefer to browse first?{" "}
              <Link to="/" style={{ color: "#B8833A", textDecoration: "underline", textUnderlineOffset: "3px" }}>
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