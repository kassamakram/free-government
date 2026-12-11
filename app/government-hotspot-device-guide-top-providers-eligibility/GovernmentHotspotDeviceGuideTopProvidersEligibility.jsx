"use client";

import { useEffect, useMemo, useState } from "react";
import "./government-hotspot-device-guide-top-providers-eligibility.css";

/* ============ DATA ============ */
const standalone = {
  headers: ["Provider", "Device Type", "Monthly Data (by Region)", "Talk/Text", "Network", "Key Notes"],
  rows: [
    ["T-Mobile (Project 10Million)", "Dedicated hotspot (Franklin T10 + JEXtream RG2100)", "Nationwide: 200GB/year free", "Not included", "T-Mobile 5G/LTE", "Best structured student hotspot program"],
    ["enTouch Wireless", "Pocket WiFi / LTE hotspot (limited availability)", "Standard States: 4.5GB + California: 6GB + Kentucky: 1GB–4.5GB + Tribal Lands: 8GB–10GB", "Unlimited", "Regional LTE", "One of few Lifeline providers with true hotspot devices"],
    ["Q Link Wireless", "Smartphone with hotspot capability (no consistent standalone device)", "Most States: 4.5GB–10GB, California: 10GB+ (then reduced speeds)", "Unlimited (at reduced speeds after cap)", "T-Mobile network", "Standalone hotspot devices are not guaranteed but depend on availability and eligibility."],
  ],
};

const libraries = {
  headers: ["Library", "Device Offered", "Loan Period", "Who Can Apply", "Cost", "Rules"],
  rows: [
    ["Los Angeles Public Library – Tech2go", "Standalone mobile hotspot, and in some cases device bundles such as iPad Minis", "Varies by branch/program availability", "Library cardholders usually with an account in good standing", "Free to borrow", "Designed for households that need internet access. Hotspots allow users to connect laptops, tablets, and other Wi-Fi devices. Availability depends on branch inventory."],
    ["LA County Library", "Portable standalone Wi-Fi hotspot kit", "Up to 6 weeks", "Adult library cardholders with a full access library card in good standing", "Free to borrow", "Devices may be disabled when overdue. Digital-only library cards may not qualify for hotspot checkout. Holds or waitlists may be required."],
    ["San Diego Public Library", "Mobile hotspot kit", "Usually 30 days / branch-based checkout period", "Library users who complete the hotspot user agreement", "Free to borrow", "Often first come, first served so users should call the local branch and check the catalog before visiting."],
    ["Austin Public Library", "Standalone 5G Wi-Fi hotspot kit with charger and cable", "3 weeks", "Valid Austin Public Library cardholders", "Free to borrow", "No renewals, one hotspot per card, and lost/damaged device fees may apply. Works where T-Mobile 5G/LTE coverage is available."],
    ["Other Local Public Libraries", "Portable hotspot, pocket Wi-Fi, or “Library of Things” internet device", "Usually 2–6 weeks", "Local library cardholders", "Usually free", "Users should search the library catalog for hotspot, “Wi-Fi hotspot,” “Tech2Go,” “Connect & Go,” or “Library of Things.”"],
  ],
};

const nonprofits = {
  headers: ["Organization", "Device or Support Offered", "Direct access to device", "Who They Usually Help", "Cost / Data Structure", "Availability"],
  rows: [
    ["Mobile Citizen", "Low-cost mobile hotspot service and devices for lending programs", "Usually no", "Schools, libraries, nonprofits, social welfare agencies", "Low-cost annual service; often unlimited data through partner programs", "Through partner organizations"],
    ["Mobile Beacon", "Hotspots, SIM cards, tablets, broadband support for digital inclusion programs", "Usually no", "Libraries, schools, nonprofits, healthcare groups, community organizations", "Discounted or donated devices through partner channels, low-cost broadband service", "Through approved partners"],
    ["National Digital Inclusion Alliance (NDIA)", "Digital inclusion guidance, community resource, policy support", "No", "Digital equity groups, local nonprofits, libraries, community coalitions", "Not a device giveaway program", "Nationwide resources"],
    ["Computers 2 Kids (C2K)", "Refurbished computers plus affordable internet support", "Not usually for standalone hotspots", "Low-income families, students, community members", "Low-cost devices and connectivity support", "Selected local programs"],
    ["Local Community Centers", "Hotspot lending, connectivity grants or referral support", "Sometimes", "Low-income households, job seekers, students, seniors, people without home internet", "Usually free or subsidized", "Varies by local funding"],
    ["Adult Education Centers", "Hotspots for online classes, job search, or training access", "Sometimes", "Adult learners, job seekers, workforce training participants", "Usually free during enrollment", "During active enrollment"],
  ],
};

const mobile = {
  headers: ["Provider", "Device / Hotspot Type", "Data Bundle", "Talk/Text", "Network", "Key Notes"],
  rows: [
    ["SafeLink Wireless", "Free Android smartphone + hotspot capability", "Most States: 4.5GB–10GB, California: 10GB, Tribal Lands: often unlimited or up to 20GB, Maryland: up to 15GB hotspot/data", "Unlimited or at least 1,000 minutes + unlimited texts", "Verizon network", "Good option for rural areas because it uses Verizon coverage."],
    ["Assurance Wireless", "Free smartphone + hotspot capability", "Most States: 10GB, California: 12GB, Data Peace of Mind add-on: up to 12GB or lower-speed data, Top-ups: 100MB–5GB", "Unlimited talk and text", "T-Mobile network", "Better for basic browsing, messaging and light hotspot use."],
    ["AirTalk Wireless", "Free/discounted smartphone or BYOD hotspot plan", "California: 10GB standard or 25GB Data Boost, Kentucky: 6GB standard or 16GB Data Boost", "Unlimited talk and text", "AT&T network", "Offers higher data caps in some states. Data Boost plans are usually BYOD."],
    ["TruConnect", "Free smartphone", "National Lifeline: 4.5GB, California LifeLine: 6GB, Tribal Lifeline: 10GB", "Unlimited talk and text", "T-Mobile network", "For basic internet use, email, messaging, and light hotspot sharing."],
    ["Cliq Mobile", "5G home internet + mobile hotspot-style modem or router", "Standard: 4.5GB, California: 6GB+ with state subsidy", "Limited or plan-based", "Varies by area", "More suitable for home-style internet use than regular smartphone tethering."],
    ["StandUp Wireless", "Free smartphone + hotspot capability", "Most States: 4.5GB, California LifeLine: up to 12GB, Tribal Lands: higher data caps or unlimited depending on subsidy", "Most States: 1,000 minutes and unlimited texts", "T-Mobile network", "Best for low-cost connectivity rather than heavy hotspot usage."],
    ["TAG Mobile", "Smartphone hotspot or occasional 5G hotspot device", "Lifeline Free Plan: up to about 16GB, Silver: 5GB hotspot data, Gold: 10GB hotspot data, Platinum: 20GB hotspot data", "Unlimited or plan-based", "Mixed networks", "Some plans include dedicated hotspot data, but device availability depends on state."],
    ["Access Wireless", "Free smartphone with hotspot/tethering support", "Most U.S. States: 4.5GB–5GB, California: around 6GB, Tribal Lands: up to 10GB", "Unlimited or plan-based", "Regional / partner network coverage", "For light browsing, messaging and occasional hotspot use."],
    ["Cintex Wireless", "Free smartphone with hotspot support + occasional hotspot box during promotions", "Standard Lifeline: 4.5GB, California: 4.5GB 5G+ high-speed data, Tribal Lands: up to unlimited data in some areas", "At least 1,000 minutes + unlimited texts", "AT&T network", "Usually provides smartphone hotspot support not a guaranteed standalone hotspot box."],
  ],
};

const TOC = [
  { id: "intro", label: "Overview" },
  { id: "eligibility", label: "Eligibility requirements" },
  { id: "standalone", label: "Standalone hotspot devices" },
  { id: "providers", label: "Standalone providers" },
  { id: "libraries", label: "Library programs" },
  { id: "nonprofits", label: "Nonprofit support" },
  { id: "mobile-providers", label: "Mobile hotspot providers" },
  { id: "conclusion", label: "Conclusion" },
  { id: "faqs", label: "Frequently asked questions" },
];

const NP_SYMBOLS = ["▣", "◉", "♧", "▤", "⌂", "✧"];

/* ============ TABLE COMPONENT ============ */
function DataTable({ data }) {
  return (
    <>
      <div className="hg-tablebox">
        <table>
          <thead>
            <tr>
              {data.headers.map((h) => (
                <th key={h} scope="col">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.rows.map((r, i) => (
              <tr key={i}>
                {r.map((c, j) => (
                  <td key={j}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="hg-mobile-tablecards">
        {data.rows.map((r, i) => (
          <div className="hg-table-card" key={i}>
            <h4>{r[0]}</h4>
            <p>{r[1]}</p>
            <details>
              <summary>View all details</summary>
              <dl>
                {r.slice(1).map((v, k) => (
                  <div key={k}>
                    <dt>{data.headers[k + 1]}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>
        ))}
      </div>
    </>
  );
}

/* ============ MAIN COMPONENT ============ */
export default function GovernmentHotspotDeviceGuideTopProvidersEligibility() {
  const [progress, setProgress] = useState(0);
  const [activeId, setActiveId] = useState("intro");
  const [openNP, setOpenNP] = useState({});
  const [copyMsg, setCopyMsg] = useState("");
  const [formMsg, setFormMsg] = useState(
    "Design preview: connect this form to your WordPress comment backend before publishing."
  );

  /* scroll progress + scroll-spy */
  useEffect(() => {
    const onScroll = () => {
      const d = document.documentElement;
      const pct = (d.scrollTop / (d.scrollHeight - d.clientHeight)) * 100;
      setProgress(pct || 0);

      let active = TOC[0].id;
      for (const t of TOC) {
        const el = document.getElementById(t.id);
        if (el && el.getBoundingClientRect().top < 175) active = t.id;
      }
      setActiveId(active);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleNP = (i) =>
    setOpenNP((s) => ({ ...s, [i]: !s[i] }));

  const handleShare = (site) => {
    const url =
      "https://freephonewirelesszone.com/government-hotspot-device-guide-top-providers-eligibility/";
    if (site === "copy") {
      navigator.clipboard
        ?.writeText(url)
        .then(() => setCopyMsg("Link copied!"))
        .catch(() => setCopyMsg(url));
      return;
    }
    const map = {
      facebook: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
      x: "https://twitter.com/intent/tweet?url=" + encodeURIComponent(url),
      linkedin: "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent(url),
    };
    window.open(map[site], "_blank", "noopener,noreferrer");
  };

  const handleComment = (e) => {
    e.preventDefault();
    setFormMsg(
      "This is a frontend design preview. Publishing comments requires integration with your website backend."
    );
  };

  return (
    <main className="hg-root">

      {/* ===== HERO ===== */}
      <section className="hg-hero" id="top">
        <div className="hg-wrap">
          <div className="hg-herogrid">
            <div>
              <span className="hg-eyebrow">Your 2026 connectivity guide</span>
              <h1>
                Free Government <em>Hotspot Device</em> Guide: Top Providers &amp; Eligibility
              </h1>
              <p>
                Learn about standalone hotspot devices, eligibility requirements,
                public library lending, nonprofit support, and mobile hotspot
                providers.
              </p>
              <div className="hg-meta">
                <span>◷ Reading Time: 5 minutes</span>
                <span className="hg-dot" />
                <span>2026 Guide</span>
              </div>
              <div className="hg-hero-actions">
                <a href="#eligibility" className="hg-primary">
                  Explore Eligibility <span>↗</span>
                </a>
                <a href="#providers" className="hg-outline">
                  Compare Providers ↓
                </a>
              </div>
            </div>

            <div
              className="hg-scene"
              aria-label="Illustration of a portable Wi-Fi hotspot and smartphone"
            >
              <div className="hg-orb" />
              <div className="hg-rings" />
              <div className="hg-signal">
                <strong>◉</strong> Stay connected anywhere
              </div>
              <div className="hg-phone">
                <div className="hg-display">◉</div>
              </div>
              <div className="hg-hotspot">
                <div className="hg-screen">
                  ◉<small>5G Wi-Fi</small>
                </div>
              </div>
              <div className="hg-floating">
                <span>⌁</span> Portable internet access
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== INTRO STRIP ===== */}
      <div className="hg-wrap hg-introstrip">
        <div>
          <span className="hg-ico">◉</span> Compare hotspot providers
        </div>
        <div>
          <span className="hg-ico">▤</span> Explore library lending
        </div>
        <div>
          <span className="hg-ico">♧</span> Find nonprofit support
        </div>
      </div>

      {/* ===== LAYOUT ===== */}
      <div className="hg-wrap hg-layout">
        <aside className="hg-sidebar">
          <div className="hg-toc">
            <h3>On this page</h3>
            {TOC.map((t) => (
              <a
                key={t.id}
                href={`#${t.id}`}
                className={activeId === t.id ? "hg-active" : ""}
              >
                {t.label}
              </a>
            ))}
          </div>
          <div className="hg-sidepromo">
            <div className="hg-huge">◉</div>
<h3 style={{ color: "#ffffff" }}>Find your connection options</h3>            <p>Explore the eligibility rules and compare available programs.</p>
            <a href="#eligibility">View eligibility ↗</a>
          </div>
        </aside>

        <main className="hg-article">
          <details className="hg-mobile-toc">
            <summary>☰ Jump to a section</summary>
            {TOC.map((t) => (
              <a key={t.id} href={`#${t.id}`}>
                {t.label}
              </a>
            ))}
          </details>

          {/* Intro */}
          <div className="hg-introduction" id="intro">
            <p>
              You can get free government hotspot devices via Project 10Million,
              Lifeline programs and Public Libraries &amp; Nonprofits entities.
              However, it's quite rare to get standalone hotspot devices and
              there are only three providers that offer it. But rest offers free
              mobile hotspot which is also beneficial if you are student, working
              person or freelancer.
            </p>
            <p>
              The availability of a hotspot device depends on the state,
              eligibility and stock. We will list all the providers offering
              standalone devices along with mobile ones. You will also learn
              about their eligibility. We have also researched and answered your
              questions that are often left unanswered at forums. So scroll down
              and explore all the options before applying for any one of them.
            </p>
          </div>

          {/* Eligibility */}
          <section id="eligibility">
            <div className="hg-section-tag">01 / Qualification guide</div>
            <h2>
              Who is Eligible for a <span className="hg-accent">Free Hotspot Device</span> in 2026?
            </h2>
            <p>You may qualify if you:</p>
            <div className="hg-eligibility">
              <div className="hg-illustration">
                <div className="hg-clip">☑<br />☑<br />☑<br />☑</div>
              </div>
              <div className="hg-elig-list">
                {[
                  { i: "＄", t: "Have income at or below 135% of the Federal Poverty Level" },
                  { i: "♧", t: "Receive SNAP, Medicaid, SSI, TANF, FPH, or Veterans Pension" },
                  { i: "⌂", t: "Participate in Tribal assistance programs" },
                  { i: "▤", t: "Receive a Federal Pell Grant or free/reduced-price school lunch benefits" },
                  { i: "▣", t: "Are a US citizen or eligible legal resident with valid identification" },
                ].map((e) => (
                  <div className="hg-elig-item" key={e.t}>
                    <span className="hg-num">{e.i}</span> {e.t}
                    <span className="hg-check">✓</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Standalone ways */}
          <section id="standalone">
            <div className="hg-section-tag">02 / Ways to get connected</div>
            <h2>
              How Can You Get <span className="hg-accent">Free Standalone Hotspot Devices?</span>
            </h2>
            <p>
              There are three ways to get free standalone devices including
              Lifeline providers, libraries and NPOs.
            </p>
            <div className="hg-routes">
              <a className="hg-route" href="#providers">
                <span className="hg-r-ico">◉</span>
                <h4>Through Providers ↗</h4>
                <p>Explore dedicated hotspot options from providers.</p>
              </a>
              <a className="hg-route" href="#libraries">
                <span className="hg-r-ico">▤</span>
                <h4>Through Libraries ↗</h4>
                <p>Find public library hotspot lending programs.</p>
              </a>
              <a className="hg-route" href="#nonprofits">
                <span className="hg-r-ico">♧</span>
                <h4>Through Nonprofits ↗</h4>
                <p>See organizations supporting internet access.</p>
              </a>
            </div>
          </section>

          {/* Standalone providers */}
          <section id="providers">
            <div className="hg-section-tag">03 / Standalone device comparison</div>
            <h2>
              Providers Offering <span className="hg-accent">Free Standalone Hotspot Device</span>
            </h2>
            <p>
              These providers occasionally{" "}
              <a
                className="hg-inline-link"
                href="https://freebenefitswireless.com/"
                target="_blank"
                rel="nofollow noopener noreferrer"
              >
                offer dedicated hotspot devices
              </a>{" "}
              (portable WiFi routers / pocket WiFi). Look at the table below to
              find device type, data limits and network:
            </p>
            <DataTable data={standalone} />
          </section>

          {/* Libraries */}
          <section id="libraries">
            <div className="hg-section-tag">04 / Local connection resources</div>
            <h2>
              Public Library <span className="hg-accent">Hotspot Lending Programs</span>
            </h2>
            <div className="hg-library-feature">
              <div className="hg-library-art">▤</div>
              <div>
                <h3>Internet access through your local library</h3>
                <p>
                  Many public libraries help people stay connected by lending
                  Wi-Fi hotspots or supporting affordable internet programs.
                  While availability varies by location these programs are a
                  great option if you need temporary internet access.
                </p>
              </div>
            </div>
            <DataTable data={libraries} />
          </section>

          {/* Nonprofits */}
          <section id="nonprofits">
            <div className="hg-section-tag">05 / Community support</div>
            <h2>
              Nonprofit and NGO <span className="hg-accent">Hotspot Support Programs</span>
            </h2>
            <p>
              Several nonprofit organizations are working to improve internet
              access with supporting libraries, schools and community programs.
              Although many do not give hotspots directly to individuals but they
              fund or lend it.
            </p>

            <div className="hg-nonprofits">
              {nonprofits.rows.map((r, i) => (
                <div
                  className={`hg-np ${openNP[i] ? "hg-open" : ""}`}
                  key={r[0]}
                >
                  <span className="hg-symbol">{NP_SYMBOLS[i]}</span>
                  <div>
                    <strong>{r[0]}</strong>
                    <small>{r[1]}</small>
                    <div className="hg-detail">
                      <b>Direct access:</b> {r[2]}
                      <br />
                      <b>Supports:</b> {r[3]}
                      <br />
                      <b>Cost / data:</b> {r[4]}
                      <br />
                      <b>Availability:</b> {r[5]}
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label="Show organization details"
                    aria-expanded={!!openNP[i]}
                    onClick={() => toggleNP(i)}
                  >
                    {openNP[i] ? "−" : "›"}
                  </button>
                </div>
              ))}
            </div>

            <DataTable data={nonprofits} />
          </section>

          {/* Mobile providers */}
          <section id="mobile-providers">
            <div className="hg-section-tag">06 / Provider directory</div>
            <h2>
              Free Mobile <span className="hg-accent">Hotspot Providers</span>
            </h2>
            <p>
              There are multiple providers that offer free mobile hotspot instead
              of standalone device. So if you lose the opportunity for a hotspot
              device then make sure to get a mobile hotspot. Below is list of
              providers offering mobile hotspots along with data bundles, talk and
              text details:
            </p>
            <div className="hg-provider-stats">
              <div>
                <b>9</b>
                <span>Providers compared</span>
              </div>
              <div>
                <b>6</b>
                <span>Comparison fields</span>
              </div>
              <div>
                <b>2026</b>
                <span>Guide reference</span>
              </div>
            </div>
            <DataTable data={mobile} />
          </section>

          {/* Conclusion */}
          <section id="conclusion">
            <div className="hg-conclusion">
              <div className="hg-conclusion-icon">◎</div>
              <div>
                <h2>Conclusion</h2>
                <p>
                  The hotspot programs help low income families, students,
                  seniors and job seekers to get benefits. But not every provider
                  offers a standalone hotspot device. Most Lifeline providers
                  give free smartphones with hotspot capability.
                </p>
                <p>
                  While only a few programs provide dedicated Wi-Fi devices. Their
                  data limits, coverage and eligibility vary by state, provider
                  and available funding. Plus, public libraries and nonprofits can
                  also be useful options for borrowing hotspot devices when
                  carrier programs are limited.
                </p>
                <a className="hg-backtop" href="#top">
                  Back to top ↑
                </a>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section id="faqs">
            <div className="hg-section-tag">07 / Common questions</div>
            <h2>
              Frequently Asked <span className="hg-accent">Questions</span>
            </h2>
            <div className="hg-faq">
              <details>
                <summary>Can I get a free hotspot device without a phone?</summary>
                <p>
                  Yes, but it is less common. Most Lifeline providers offer a free
                  smartphone with hotspot capability instead of a separate hotspot
                  device.
                </p>
              </details>
              <details>
                <summary>Do free hotspot devices come with unlimited internet?</summary>
                <p>
                  Most free hotspot programs include a limited amount of
                  high-speed data. After you use that data then your speed may be
                  reduced.
                </p>
              </details>
              <details>
                <summary>Can students get a free hotspot for online classes?</summary>
                <p>
                  Yes, students may qualify through school based programs, public
                  libraries or T-Mobile's Project 10Million.
                </p>
              </details>
              <details>
                <summary>What documents do I need to apply for a free hotspot?</summary>
                <p>
                  You may need proof of identity, proof of address and proof of
                  eligibility. This can include SNAP, Medicaid, SSI, Federal
                  Public Housing Assistance, Tribal benefits or income documents.
                  But requirements vary by provider and state.
                </p>
              </details>
            </div>
          </section>

          {/* Share */}
          <div className="hg-share">
            <div>
              <h3>Share Now</h3>
              <p>Share this guide with someone who may find it helpful.</p>
            </div>
            <div className="hg-sharelinks">
              <button aria-label="Share on Facebook" onClick={() => handleShare("facebook")}>
                f
              </button>
              <button aria-label="Share on X" onClick={() => handleShare("x")}>
                𝕏
              </button>
              <button aria-label="Share on LinkedIn" onClick={() => handleShare("linkedin")}>
                in
              </button>
              <button aria-label="Copy article link" onClick={() => handleShare("copy")}>
                ↗
              </button>
            </div>
            <span className="hg-copymsg" role="status">
              {copyMsg}
            </span>
          </div>

          {/* Comments */}
          <div className="hg-comments">
            <h3>Leave a Comment</h3>
            <p>Have a question or want to share your experience? Drop a comment below.</p>
            <form onSubmit={handleComment}>
              <label>
                Comment *
                <textarea
                  name="comment"
                  required
                  placeholder="Write your comment..."
                />
              </label>
              <div className="hg-fields">
                <label>
                  Name *
                  <input name="name" required />
                </label>
                <label>
                  Email *
                  <input type="email" name="email" required />
                </label>
                <label>
                  Website
                  <input type="url" name="website" placeholder="https://" />
                </label>
              </div>
              <div className="hg-save">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">
                  Save my name, email, and website in this browser for the next
                  time I comment.
                </label>
              </div>
              <button type="submit" className="hg-primary">
                Submit Comment →
              </button>
              <p className="hg-notice" role="status">
                {formMsg}
              </p>
            </form>
          </div>
        </main>
      </div>
    </main>
  );
}