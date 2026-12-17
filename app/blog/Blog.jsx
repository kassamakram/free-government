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
    id: 36,
    title: "SafeLink Wireless Free Phone: Eligibility, Application, Phone Models & Lifeline Benefits (2026) - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "SafeLink Wireless does offer free phones to qualifying customers through the Lifeline program. You have to qualify the Lifeline requirements to get this free",
    img: "/assets/SafeLink-Wireless-Free-Phone-Eligibility-Application-Phone-Models-Lifeline-Benefits.webp",
    href: "/safelink-wireless-phone-eligibility-application-phone-models-lifeline-benefits",
  },
   {
    id: 35,
    title: "Free Galaxy S10 Government Phone 2026: Eligibility & How to Apply",
    cat: "Phones & Plans",
    desc: "Get a free or low-cost refurbished Galaxy S10 through Lifeline in 2026. Check eligibility (SNAP, Medicaid, low income), best providers like AirTalk Wireless, available models & simple application steps.",
    img: "/assets/Free-Galaxy-S10-Government-Phone-Eligibility-Providers-How-to-Apply.webp",
    href: "/galaxy-s10-government-phone-eligibility-providers-how-to-apply",
  },
   {
    id: 34,
    title: "Free Government Cell Phone: Lifeline Eligibility & Providers",
    cat: "Phones & Plans",
    desc: "Learn how to get a free government cell phone through Lifeline. Check eligibility, compare top providers, explore available plans, and apply today.",
    img: "/assets/Free-Government-Cell-Phone-Lifeline-Eligibility-Best-Providers-How-to-Apply.webp",
    href: "/government-cell-phone-lifeline-eligibility-best-providers-how-to-apply",
  },
   {
    id: 33,
    title: "T-Mobile Free Phone Deals: How to Get a Free iPhone, Android, Hotspot & Exclusive Customer Offers",
    cat: "Phones & Plans",
    desc: "T-Mobile does not offer completely FREE phones under Lifeline like many other providers. They often run promotions of free phones but they are not completely",
    img: "/assets/T-Mobile-Free-Phone-Deals-How-to-Get-a-Free-iPhone-Android-Hotspot-Exclusive-Customer-Offers-.webp",
    href: "/t-mobile-phone-deals-get-a-iphone-android-hotspot-exclusive-customer-offers",
  },
   {
    id: 32,
    title: "How to Get a Free iPhone With The New Service: Best Carrier Deals, Government Programs & Eligibility - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Getting a free iPhone with the new service is possible. The right choice depends on your needs and eligibility. Carrier deals can help you get newer iPhone",
    img: "/assets/How-to-Get-a-Free-iPhone-With-New-Service-Best-Carrier-Deals-Government-Programs-Eligibility.webp",
    href: "/how-to-get-an-iphone-with-new-service-best-carrier-deals-government-programs-eligibility",
  },
   {
    id: 31,
    title: "Assurance Wireless Free Phone: Eligibility, Lifeline Benefits, Application & Customer Support  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Applying for an Assurance Wireless free phone is quick and easy.",
    img: "/assets/Assurance-Wireless-Free-Phone-Eligibility-Lifeline-Benefits-Application-Customer-Support-.webp",
    href: "/assurance-wireless-phone-eligibility-lifeline-benefits",
  },
   {
    id: 30,
    title: "Free Government iPhone 16: Eligibility, Lifeline Options & Carrier Promotions - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "People usually want a free Government iPhone 16 but finding the right information is not easy. You have seen ads that promise a free iPhone.They are often",
    img: "/assets/Free-Government-iPhone-16-Eligibility-Lifeline-Options-Carrier-Promotions.webp",
    href: "/iphone-16-eligibility-lifeline-options-carrier-promotions",
  },
   {
    id: 29,
    title: "AirTalk Wireless vs. Assurance Wireless: Who Has the Best Free Phone  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "We reached out to Esther Alexis (Customer Service Representative at Assurance Wireless), Trenneisha Reed (Marketing Representative at Assurance Wireless) and",
    img: "/assets/AirTalk-Wireless-vs.-Assurance-Wireless-Who-Has-the-Best-Free-Phone-.webp",
    href: "/airtalk-wireless-vs-assurance-wireless-who-has-the-best-phone",
  },
   {
    id: 28,
    title: "Free Government iPhone 17: Eligibility, Lifeline Options & Carrier Promotions - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "You may get a free iPhone 17 but it's not always free. Lifeline and carrier deals are two ways of free iPhone 17 in 2026. But Lifeline usually offers old",
    img: "/assets/Free-Government-iPhone-17-Eligibility-Lifeline-Options-Carrier-Promotions.webp",
    href: "/iphone-17-eligibility-lifeline-options-carrier-promotions",
  },
   {
    id: 26,
    title: "Xfinity Free Phone Deals: How to Get a Free Phone, iPhone Offers & Mobile Promotions - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Getting a free phone from Xfinity Mobile seems easy but every carrier offer has rules. Some deals need a trade-in. Some offers need a new mobile line, a",
    img: "/assets/Xfinity-Free-Phone-Deals-How-to-Get-a-Free-Phone-iPhone-Offers-Mobile-Promotions.webp",
    href: "/xfinity-phone-deals-how-to-get-a-phone-iphone-offers-mobile-promotions",
  },
   {
    id: 25,
    title: "Life Wireless Free Phone: Eligibility, Plans, BYOD, Activation & Customer Support  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Life Wireless is one of your options in 2026 if you need a free government phone. The company takes part in the Lifeline program and offers free monthly phone ",
    img: "/assets/Life-Wireless-Free-Phone-Eligibility-Plans-BYOD-Activation-Customer-Support-.webp",
    href: "/life-wireless-free-phone-eligibility-plans-byod-activation-customer-support",
  },
   {
    id: 24,
    title: "How to Get a Free iPhone 17 Pro Max: Verizon, T-Mobile, AT&T, Xfinity & Government Offers  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Getting a free iPhone 17 Pro Max is exciting but many offers come with important conditions. Some wireless carriers offer the phone through trade-in deals,",
    img: "/assets/How-to-Get-a-Free-iPhone-17-Pro-Max-Verizon-T-Mobile-ATT-Xfinity-Government-Offers-.webp",
    href: "/how-to-get-an-iphone-17-pro-max-verizon-t-mobile-att-xfinity-government-offers",
  },
   {
    id: 23,
    title: "Unlocked Apple iPhone 17 Pro by RedPocket Mobile: Deals, Plans, eSIM, Activation & Complete Buyer's Guide  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Buying an unlocked iPhone 17 Pro gives you the freedom to choose your carrier, switch networks whenever you want and avoid being tied to long term contracts.",
    img: "/assets/Unlocked-Apple-iPhone-17-Pro-by-RedPocket-Mobile-Deals-Plans-eSIM-1024x768.webp",
    href: "/unlocked-apple-iphone-17-pro-by-redpocket-mobile-deals-plans-esim-activation-complete-buyers-guide",
  },
   {
    id: 22,
    title: "Assurance Wireless vs Life Wireless: Which Free Government Phone Provider Is Better?  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Both Assurance Wireless and Life Wireless offer free Lifeline phone service to eligible users but they are not the same. The phones, monthly data, network.",
    img: "/assets/Assurance-Wireless-vs-Life-Wireless-Which-Free-Government-Phone-Provider-Is-Better.webp",
    href: "/assurance-wireless-vs-life-wireless-which-government-phone-provider-is-better",
  },
 {
    id: 21,
    title: "Gen Mobile Free Phone: Lifeline Eligibility, Plans, Login &amp; Customer Support  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Gen Mobile is another hope for people qualifying with Lifeline to stay connected with free or low-cost wireless service. While it&#039;s free, their name is less.",
    img: "/assets/Gen-Mobile-Free-Phone-Lifeline-Eligibilit-Plans-Login-Customer-Support.webp",
    href: "/gen-mobile-phone-lifeline-eligibility-plans-login-customer-support",
  },
  {
    id: 20,
    title: "Assurance Wireless vs StandUp Wireless: Which Free Government Phone Provider Is Better? - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Assurance Wireless and StandUp Wireless both offer Lifeline service to eligible customers. But picking the right provider feels tough. Their phone choices.",
    img: "/assets/Assurance-Wireless-vs-StandUp-Wireless-Which-Free-Government-Phone-Provider-Is-Better.webp",
    href: "/assurance-wireless-vs-standup-wireless-which-government-phone-provider-is-better",
  },

   {
    id: 19,
    title: "T-Mobile Free iPhone 17 Deal: Best Offers, Requirements &amp; How to Qualify  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "T-Mobile is offering multiple iPhone deals for different models. However, they are not free like Lifeline but you have to meet a few hidden requirements to.",
    img: "/assets/T-Mobile-Free-iPhone-17-Deal-Best-Offers-Requirements-How-to-Qualify.webp",
    href: "/t-mobile-free-iphone-17-deal-best-offers-requirements-how-to-qualify",
  },

     {
    id: 18,
    title: "AirTalk Wireless vs TruConnect: Which Free Government Phone Provider Is Better?  - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "AirTalk Wireless and TruConnect are government supported phone providers. Both offer Lifeline benefits to people who meet the program rules. Eligible",
    img: "/assets/AirTalk-Wireless-vs-TruConnect-Which-Free-Government-Phone-Provider-Is-Better-.webp",
    href: "/airtalk-wireless-vs-truconnect-which-free-government-phone-provider-is-better",
  },

    {
    id: 17,
    title: "AirTalk Wireless Free iPhone: Eligible iPhone Models, Requirements &amp; How to Apply Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Yes, AirTalk Wireless currently lists some iPhone and Android models at a $0 price for eligible customers. The free phone section includes older iPhones such.",
    img: "/assets/AirTalk-Wireless-Free-iPhone-Eligible-iPhone-Models-Requirements-How-to-Apply-.webp",
    href: "/airtalk-wireless-free-iphone-eligible-iphone-models-requirements-how-to-apply",
  },
    {
    id: 16,
    title: "Verizon Free iPhone 16 Deal: Eligibility, Trade-In Offers &amp; How to Get Yours Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Verizon offers iPhone 16 deals that make the phone more affordable. Most offers require a qualifying Verizon plan. The device payments and credits run for.",
    img: "/assets/verizon-free-iphone-16-deal-eligibility-trade-in-offers-how-to-get-yours.webp",
    href: "/verizon-free-iphone-16-deal-eligibility-trade-in-offers-how-to-get-yours",
  },

   {
    id: 15,
    title: "Free Motorola Phone: Lifeline, Government Programs &amp; Carrier Deals - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "A free Motorola phone sounds simple. Search online, apply for a government program, and wait for a new phone to arrive.",
    img: "/assets/Free-Motorola-Phone-Lifeline-Government-Phone-Programs-Carrier-Deals.webp",
    href: "/motorola-phone",
  },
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
    title: "Total Wireless Guide: Plans, Free Phones, iPhone Deals, Coverage, and Costs - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "A free phone can help you save today. The monthly bill decides how much you save over time. Before you choose Total Wireless, compare the device offer.",
    img: "/assets/Total-Wireless-Guide-Plans-Free-Phones-iPhone-Deals-Coverage-and-Costs.webp",
    href: "/total-wireless-guide-plans-free-phones-iphone-deals-coverage-and-costs",
  },
  {
    id: 1,
    title: "Free Google Pixel Phone: Government Programs, Eligibility, Providers &amp; How to Apply - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "There is no government program that gives away free Google Pixel phones. The US government does not hand out Pixel devices directly. The only active federal.",
    img: "https://cdn.vox-cdn.com/uploads/chorus_asset/file/24971367/236823_Pixel_8_8Pro_Watch2_VPavic_0012.jpg",
    href: "/google-pixel-phone-government-programs-eligibility-providers-how-to-apply",
  },
  {
    id: 2,
    title: "Free Government Hotspot Device Guide: Providers &amp; Eligibility",
    cat: "Internet",
    desc: "Learn how to get a free government hotspot device, check eligibility, compare top providers, explore internet plans, and discover how to apply for available programs.",
    img: "/assets/Free-Government-Hotspot-Device-Guide-Top-Providers-Eligibility.webp",
    href: "/government-hotspot-device-guide-top-providers-eligibility",
  },
  {
    id: 3,
    title: "Who Offers Free Phones When You Switch? Complete Carrier Comparison - Free Phone Wireless Zone",
    cat: "Providers",
    desc: "There are several carriers that offer free phones when you switch but the best deal depends on how you plan to use your service. Major postpaid carriers like.",
    img: "/assets/Who-Offers-Free-Phones-When-You-Switch-Complete-Carrier-Comparison.webp",
    href: "/phones-when-you-switch-complete-carrier-comparison",
  },
  {
    id: 4,
    title: "Can You Get a Free Government Apple iPad? - Free Phone Wireless Zone",
    cat: "Phones & Plans",
    desc: "Yes, you can get a free government Apple iPad but not directly from the US government. It comes to you indirectly via assistance programs, non profit donation.",
    img: "/assets/Can-You-Get-a-Free-Government-Apple-iPad.webp",
    href: "/can-you-get-a-government-apple-ipad",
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
