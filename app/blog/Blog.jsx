"use client";

import { useMemo, useState, useEffect } from "react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Search,
} from "lucide-react";
import "./blog.css";

const HERO_IMG =
  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85";

const POSTS = [
  {
    id: 14,
    title: "Cintex Wireless Free iPhone: Eligibility, Available Models, Reviews & How to Apply",
    cat: "Phones & Plans",
    desc: "See which free iPhones Cintex lists for Lifeline customers, what upgrades cost, and how new sign-ups move to AirTalk Wireless.",
    img: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80",
    href: "/cintex-wireless-free-iphone-eligibility-available-models-reviews-how-to-apply",
  },
  {
    id: 13,
    title: "Total Wireless Guide: Plans, Free Phones, iPhone Deals, Coverage, and Costs",
    cat: "Phones & Plans",
    desc: "Compare Total Wireless plans, free phone offers, iPhone deals, coverage, hotspot limits, and what a free device really costs over a year.",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    href: "/total-wireless-guide-plans-free-phones-iphone-deals-coverage-and-costs",
  },
  {
    id: 1,
    title: "Free Google Pixel Phone: Government Programs, Eligibility, Providers & How to Apply",
    cat: "Phones & Plans",
    desc: "There is no government program that gives away free Google Pixel phones directly. Explore Lifeline-supported service, possible provider offers, and carrier promotions.",
    img: "https://cdn.vox-cdn.com/uploads/chorus_asset/file/24971367/236823_Pixel_8_8Pro_Watch2_VPavic_0012.jpg",
    href: "/google-pixel-phone-government-programs-eligibility-providers-how-to-apply",
  },
  {
    id: 2,
    title: "Free Government Hotspot Device Guide: Top Providers & Eligibility",
    cat: "Internet",
    desc: "Learn about standalone hotspot devices, eligibility requirements, public library lending, nonprofit support, and mobile hotspot providers.",
    img: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=900&q=85",
    href: "/government-hotspot-device-guide-top-providers-eligibility",
  },
  {
    id: 3,
    title: "Who Offers Free Phones When You Switch? Complete Carrier Comparison",
    cat: "Providers",
    desc: "Compare postpaid and prepaid carrier phone offers, trade-ins, bill credits, commitments, and hidden costs—all in one guide.",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
    href: "/phones-when-you-switch-complete-carrier-comparison",
  },
  {
    id: 4,
    title: "Can You Get a Free Government Apple iPad?",
    cat: "Phones & Plans",
    desc: "There is no nationwide federal program guaranteeing a free Apple iPad. But nonprofits, schools, community programs and wireless promotions may offer free or affordable tablets. Here's how to explore your options with confidence.",
    img: "https://images.unsplash.com/photo-1768219565623-501f93ae384b?auto=format&fit=crop&w=900&q=85",
    href: "/can-you-get-a-government-apple-ipad",
  },
  {
    id: 5,
    title: "Lifeline Eligibility: How to Check If You May Qualify",
    cat: "Eligibility",
    desc: "How to understand the program requirements and find the official eligibility guidance.",
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85",
    href: "/check-eligibility",
  },
  {
    id: 6,
    title: "How to Apply for a Free Government Phone",
    cat: "Applications",
    desc: "A practical guide to the application process and official next steps.",
    img: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=85",
    href: "/how-to-apply",
  },
  {
    id: 7,
    title: "Documents Required for Phone Assistance",
    cat: "Applications",
    desc: "Prepare common documents used for identity and benefit verification.",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85",
    href: "/document",
  },
  {
    id: 8,
    title: "Free Phone Scams: Warning Signs to Know",
    cat: "Safety",
    desc: "Recognize suspicious offers and protect your personal information.",
    img: "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=900&q=85",
    href: "/disclaimer",
  },
  {
    id: 9,
    title: "How to Switch Wireless Providers",
    cat: "Phones & Plans",
    desc: "What to check before switching service or transferring a number.",
    img: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=85",
    href: "/phones-when-you-switch-complete-carrier-comparison",
  },
  {
    id: 10,
    title: "Do You Qualify Through SNAP or Medicaid?",
    cat: "Eligibility",
    desc: "Program participation is often the fastest way to qualify for Lifeline.",
    img: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=85",
    href: "/check-eligibility",
  },
  {
    id: 11,
    title: "Affordable Connectivity Program: What Changed",
    cat: "Internet",
    desc: "What happened to the ACP and what low-cost internet options remain.",
    img: "https://images.unsplash.com/photo-1785474445369-409f6acec42b?auto=format&fit=crop&w=900&q=85",
    href: "/government-hotspot-device-guide-top-providers-eligibility",
  },
  {
    id: 12,
    title: "Free Phone Programs by State",
    cat: "Eligibility",
    desc: "How state-level eligibility rules and providers can affect your application.",
    img: "https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=900&q=85",
    href: "/how-to-apply",
  },
];

const CATEGORIES = [
  "All Blogs",
  "Eligibility",
  "Applications",
  "Providers",
  "Safety",
  "Phones & Plans",
  "Internet",
];

const PAGE_SIZE = 9;

export default function Blog() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [category, setCategory] = useState("All Blogs");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [query, sort, category]);

  const filtered = useMemo(() => {
    let list = POSTS.slice();

    if (category !== "All Blogs") {
      list = list.filter((p) => p.cat === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.cat.toLowerCase().includes(q)
      );
    }
    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") list.sort((a, b) => b.title.localeCompare(a.title));

    return list;
  }, [query, sort, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const startIdx = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIdx, startIdx + PAGE_SIZE);
  const showingFrom = filtered.length === 0 ? 0 : startIdx + 1;
  const showingTo = Math.min(startIdx + PAGE_SIZE, filtered.length);

  const setQuick = (cat) => {
    setCategory(cat);
    document.getElementById("articles")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bl-root">
      {/* ===== HERO ===== */}
      <section className="bl-hero">
        <div className="bl-container">
          <div className="bl-hero-inner">
            <div>
              <div className="bl-eyebrow">
                FREEPHONEWIRELESSZONE / RESOURCE LIBRARY
              </div>
              <h1>
                Our Latest <span>Blogs &amp; Guides.</span>
              </h1>
              <p>
                Explore all our articles about Lifeline, government phone
                assistance, wireless plans, eligibility, applications,
                providers and staying safe online. Find the topic you need and
                start reading.
              </p>
              <div className="bl-quick">
                <a href="#articles">
                  <span>Browse all articles</span>
                  <ArrowDownRight size={14} strokeWidth={2.2} aria-hidden="true" />
                </a>
                <button type="button" onClick={() => setQuick("Eligibility")}>
                  Eligibility guides
                </button>
                <button type="button" onClick={() => setQuick("Safety")}>
                  Safety tips
                </button>
              </div>
            </div>
            <div className="bl-hero-visual">
              <img
                src={HERO_IMG}
                alt="Person researching wireless assistance information using a laptop"
              />
              <div className="bl-visual-label">
                Helpful information.
                <br />
                All in one place.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== ARTICLE LISTING ===== */}
      <section className="bl-body" id="articles">
        <div className="bl-container">
          <div className="bl-heading">
            <div>
              <div className="bl-eyebrow">All articles</div>
              <h2>Explore Every Blog</h2>
              <p>Search, filter or browse the complete article listing.</p>
            </div>
          </div>

          <div className="bl-searchrow">
            <div className="bl-searchwrap">
              <Search size={16} strokeWidth={2} aria-hidden="true" />
              <input
                type="search"
                aria-label="Search blogs"
                placeholder="Search articles by title or keyword..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <select
              aria-label="Sort articles"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="default">Default order</option>
              <option value="az">Title: A to Z</option>
              <option value="za">Title: Z to A</option>
            </select>
          </div>

          <div className="bl-categories" aria-label="Filter by category">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                className={category === c ? "bl-active" : ""}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="bl-resultsbar">
            <span>
              {filtered.length === 0
                ? "Showing 0 articles"
                : `Showing ${showingFrom}–${showingTo} of ${filtered.length} article${
                    filtered.length === 1 ? "" : "s"
                  }`}
            </span>
            <span>FreePhoneWirelessZone blog library</span>
          </div>

          <div className="bl-cards">
            {visible.map((p) => (
              <article className="bl-card" key={p.id}>
                <a href={p.href} className="bl-picture" aria-label={p.title}>
                  <img src={p.img} alt={p.title} loading="lazy" />
                  <div className="bl-cat">{p.cat}</div>
                </a>
                <div className="bl-content">
                  <div className="bl-meta">GUIDE · {p.cat}</div>
                  <h3>
                    <a href={p.href}>{p.title}</a>
                  </h3>
                  <p>{p.desc}</p>
                  <div className="bl-foot">
                    <span>Helpful reading guide</span>
                    <a href={p.href}>
                      <span>Read Article</span>
                      <ArrowUpRight size={13} strokeWidth={2.3} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="bl-empty">
              <h3>No articles found</h3>
              <p>Try another search or choose a different category.</p>
            </div>
          )}

          <div className="bl-pagination" aria-label="Pagination">
            <button
              type="button"
              aria-label="Previous page"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ArrowLeft size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                aria-current={n === page ? "page" : undefined}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              aria-label="Next page"
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== DISCLAIMER BAND ===== */}
      <section className="bl-disclaimer-band">
        <div className="bl-container bl-disclaimer-inner">
          <p>
            <strong>Independent information:</strong> FreePhoneWirelessZone
            publishes educational guides and is not a government agency. Provider
            availability and eligibility should be confirmed with the relevant
            official organization. The article cards in this design are
            illustrative entries; connect them to your published blog database
            before launch.
          </p>
          <a href="/disclaimer" className="bl-disclaimer-link">
            <span>Read Disclaimer</span>
            <ArrowRight size={14} strokeWidth={2.3} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
