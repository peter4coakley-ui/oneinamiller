import { Link } from "react-router-dom";
import { useSeo, SITE_URL } from "@/hooks/useSeo";
import { useJsonLd } from "@/hooks/useStructuredData";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const posts = [
  {
    slug: "/blog/wedding-hair-makeup-north-country-ny",
    title: "How to Choose Wedding Hair and Makeup in the North Country",
    excerpt:
      "How North Country couples choose wedding hair and makeup artists, plan the getting-ready schedule, and avoid the timing mistakes that derail a wedding morning.",
    date: "December 17, 2026",
    category: "Wedding Vendors",
  },
  {
    slug: "/blog/winter-wedding-north-country",
    title: "Winter Weddings in the North Country: What to Plan Before You Book",
    excerpt:
      "Planning a winter wedding in the North Country? Here is what to settle first — indoor backup, snow and travel logistics, daylight and vendor timing.",
    date: "December 10, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/how-to-choose-wedding-cake-north-country",
    title: "How to Choose a Wedding Cake in the North Country, NY",
    excerpt:
      "A North Country wedding planner's guide to choosing a cake or dessert table: flavors, servings, design, tastings, delivery and the questions to ask before you book.",
    date: "December 3, 2026",
    category: "Wedding Vendors",
  },
  {
    slug: "/blog/how-to-choose-wedding-florist-north-country",
    title: "How to Choose a Wedding Florist in the North Country, NY",
    excerpt:
      "The five questions that separate a florist from a flower order, what to bring to the consultation, and how to get set-up, breakdown and a reuse plan in writing.",
    date: "November 26, 2026",
    category: "Wedding Vendors",
  },
  {
    slug: "/blog/how-to-choose-wedding-dj-north-country",
    title: "How to Choose a Wedding DJ in the North Country, NY",
    excerpt:
      "What to ask a North Country wedding DJ before you book: ceremony sound, MC style, venue power, backup gear, contracts, and how the DJ works with your planner.",
    date: "November 18, 2026",
    category: "Wedding Vendors",
  },
  {
    slug: "/blog/micro-wedding-planning-north-country-ny",
    title: "Micro Wedding Planning in the North Country, NY",
    excerpt:
      "What really changes when your North Country guest list shrinks — budget, venues, vendor minimums, timeline and the planning help you still need.",
    date: "November 11, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/how-to-choose-wedding-photographer-north-country",
    title: "How to Choose a Wedding Photographer in the North Country",
    excerpt:
      "What to look for in a North Country wedding photographer — portfolio, contract, weather backup and timeline — plus how One in a Miller Events helps.",
    date: "November 4, 2026",
    category: "Wedding Vendors",
  },
  {
    slug: "/blog/wedding-seating-chart-guide",
    title: "How to Build a Wedding Seating Chart That Works",
    excerpt:
      "A wedding planner's practical guide to building a seating chart: when to start, how to group guests, tricky family situations, and final checks.",
    date: "October 28, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/do-you-need-a-wedding-planner",
    title: "Do You Need a Wedding Planner? Day-of vs Month-of vs Full Planning",
    excerpt:
      "Do you need a wedding planner or coordinator? Compare day-of, month-of, and full planning — what each covers and what it costs from a certified North Country, NY planner.",
    date: "October 21, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/how-to-choose-a-wedding-caterer",
    title: "How to Choose a Wedding Caterer in the North Country, NY",
    excerpt:
      "How to choose a wedding caterer in the North Country, NY: the questions to ask, how to compare quotes, and when to book.",
    date: "October 13, 2026",
    category: "Wedding Vendors",
  },
  {
    slug: "/blog/outdoor-wedding-north-country-ny",
    title: "How to Plan an Outdoor Wedding in the North Country, NY",
    excerpt:
      "Planning an outdoor wedding in the North Country? Get a season-by-season guide, tent and weather backup tips, and local venue advice from a certified planner.",
    date: "October 6, 2026",
    category: "Wedding Venues",
  },
  {
    slug: "/blog/how-to-choose-wedding-venue-north-country",
    title: "How to Choose a Wedding Venue in the North Country, NY",
    excerpt:
      "Choosing a North Country wedding venue? Use this planner's checklist for budget, guest count, season, and logistics before you book.",
    date: "September 29, 2026",
    category: "Wedding Venues",
  },
  {
    slug: "/blog/how-to-create-a-wedding-budget",
    title: "How to Create a Wedding Budget You Can Actually Stick To",
    excerpt:
      "A realistic, step-by-step guide to building a wedding budget for Upstate NY couples — how to prioritize, where costs hide, and how to stay on track.",
    date: "September 22, 2026",
    category: "Wedding Budgets",
  },
  {
    slug: "/blog/wedding-planning-timeline",
    title: "Your Wedding Planning Timeline: What to Book and When",
    excerpt:
      "A 12-month wedding planning timeline for North Country couples — what to book first, when to hire a planner, and the milestones you should not skip.",
    date: "September 14, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/day-of-coordinator-vs-wedding-planner",
    title: "Day-of Coordinator vs Full Wedding Planner: Which Does Your Wedding Need?",
    excerpt:
      "Not sure if you need a full wedding planner or just a day-of coordinator? Learn what each does, the key differences, and which fits your North Country wedding.",
    date: "September 7, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/wedding-planner-cost-north-country-ny",
    title: "Wedding Planner Cost North Country NY: What Couples Should Expect in 2026",
    excerpt:
      "Discover current wedding planner costs in North Country, NY. Learn what affects pricing, typical packages, and why a certified planner is worth it.",
    date: "August 31, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/wedding-planning-timeline-12-months",
    title: "The Ultimate Wedding Planning Timeline: 12 Months to Your Big Day",
    excerpt:
      "One in a Miller Events shares the ultimate wedding planning timeline 12 months out. Follow month-by-month tasks to stay stress-free and organized for your big day.",
    date: "August 31, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/wedding-venue-cost-north-country-ny",
    title: "Wedding Venue Cost in North Country, NY: A 2026 Pricing Guide",
    excerpt:
      "How much does a wedding venue cost in North Country, NY? One in a Miller Events breaks down 2026 pricing, what affects costs, and budgeting tips.",
    date: "August 30, 2026",
    category: "Wedding Venues",
  },
  {
    slug: "/blog/wedding-day-timeline-north-country-ny",
    title: "Wedding Day Timeline for North Country, NY: A Complete Planner's Guide",
    excerpt:
      "What should your wedding day timeline look like in North Country, NY? One in a Miller Events shares a complete planner guide to timing, vendor coordination, and local logistics.",
    date: "August 30, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/wedding-venue-cost-upstate-ny-2026",
    title: "Wedding Venue Cost in Upstate NY | 2026 Pricing Guide",
    excerpt:
      "Planning a wedding in Upstate NY? One in a Miller Events breaks down 2026 wedding venue costs by venue type, guest count, and season for North Country couples.",
    date: "August 29, 2026",
    category: "Wedding Venues",
  },
  {
    slug: "/blog/average-wedding-cost-north-country-ny",
    title: "Average Wedding Cost in North Country, NY: A 2026 Budget Breakdown",
    excerpt:
      "How much does a wedding cost in North Country, NY in 2026? One in a Miller Events breaks down the average budget for venues, catering, flowers, and planning.",
    date: "August 29, 2026",
    category: "Wedding Budgets",
  },
  {
    slug: "/blog/wedding-planning-checklist-north-country-ny",
    title: "Wedding Planning Checklist for North Country Brides: A 12-Month Guide",
    excerpt:
      "Planning a wedding in New York's North Country? Download this 12-month wedding planning checklist from One in a Miller Events to stay organized and stress-free.",
    date: "August 22, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/wedding-planner-cost-upstate-ny",
    title: "How Much Does a Wedding Planner Cost in Upstate NY in 2026?",
    excerpt:
      "How much does a wedding planner cost in Upstate NY? Certified planner Chelsea Miller breaks down 2026 pricing for full-service and day-of coordination.",
    date: "August 15, 2026",
    category: "Wedding Planning Tips",
  },
  {
    slug: "/blog/wedding-venue-styles-north-country-ny",
    title: "Wedding Venue Styles in North Country, NY: Which Setting Fits Your Celebration?",
    excerpt:
      "Explore wedding venue styles in North Country, NY — lakeside, barn, historic, and mountain settings. A local planner's guide to finding your perfect fit.",
    date: "August 14, 2026",
    category: "Wedding Venues",
  },
  {
    slug: "/blog/day-of-coordinator-vs-full-service-planner",
    title: "Day-of Wedding Coordinator vs Full-Service Planner: Which Is Right for You?",
    excerpt:
      "Not sure whether to hire a day-of coordinator or full-service planner? We break down the differences, costs, and which one fits your North Country wedding.",
    date: "August 14, 2026",
    category: "Wedding Planning Tips",
  },
];

export default function Blog() {
  useSeo({
    title: "Wedding Planning Blog | One in a Miller Events",
    description:
      "Practical guidance, honest advice, and behind-the-scenes notes for couples planning their North Country celebration — from One in a Miller Events.",
    path: "/blog",
    keywords:
      "wedding planning blog, North Country wedding advice, Upstate NY wedding planning, wedding vendor guides",
  });

  useJsonLd("blog-collection-jsonld", {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "One in a Miller Events — Wedding Planning Insights",
    description:
      "Practical guidance, honest advice, and behind-the-scenes notes for couples planning their North Country celebration.",
    url: `${SITE_URL}/blog`,
    publisher: {
      "@type": "Organization",
      name: "One in a Miller Events",
    },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.title,
      url: `${SITE_URL}${post.slug}`,
      description: post.excerpt,
    })),
  });

  return (
    <div className="min-h-screen" style={{ background: "#FAF6F0" }}>
      <Navigation />

      <section style={{ paddingTop: "140px", paddingBottom: "80px", background: "#FAF6F0" }}>
        <div className="container" style={{ maxWidth: "860px" }}>
          {/* Header */}
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-4 mb-4">
              <span className="sunburst-line" />
              <p className="section-label">The Journal</p>
              <span className="sunburst-line" />
            </div>
            <h1
              className="font-display leading-tight mb-4"
              style={{ fontSize: "clamp(36px, 4vw, 56px)", fontWeight: 400, color: "#2C2416" }}
            >
              Wedding Planning{" "}
              <span style={{ fontStyle: "italic", color: "#B8833A" }}>Insights</span>
            </h1>
            <p className="font-body max-w-xl mx-auto leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
              Practical guidance, honest advice, and behind-the-scenes notes for couples planning
              their North Country celebration.
            </p>
          </div>

          {/* Post listing */}
          <div className="grid gap-8">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={post.slug}
                className="block group p-8 lg:p-10 bg-white transition-all duration-300"
                style={{ border: "1px solid rgba(184, 131, 58, 0.15)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(184, 131, 58, 0.4)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(-4px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(184, 131, 58, 0.15)";
                  (e.currentTarget as HTMLAnchorElement).style.transform = "translateY(0)";
                }}
              >
                <p className="section-label mb-3">{post.category}</p>
                <h2
                  className="font-display leading-tight mb-3"
                  style={{ fontSize: "clamp(24px, 3vw, 34px)", fontWeight: 400, color: "#2C2416" }}
                >
                  {post.title}
                </h2>
                <p className="font-body text-sm mb-4" style={{ color: "#B8833A" }}>
                  {post.date}
                </p>
                <p className="font-body leading-relaxed" style={{ color: "#5C4A30", fontSize: "16px", fontWeight: 300 }}>
                  {post.excerpt}
                </p>
                <span
                  className="inline-block font-body text-xs tracking-widest uppercase mt-6"
                  style={{ color: "#B8833A" }}
                >
                  Read More →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}