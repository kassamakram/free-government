"use client";

import { useState } from "react";
import {
  Smartphone, ArrowLeftRight, CalendarClock, ShieldAlert, CalendarDays,
  BadgeDollarSign, ClipboardCheck, CirclePlus, ReceiptText, RefreshCcw,
  Crown, Clock3, BookOpenCheck, ArrowUpRight, ShieldCheck, Plus, Minus,
  ArrowUp, ChevronRight, Send, Share2, Link2, Mail, MessageCircle,
} from "lucide-react";
import "./who-offers-free.css";

const IMG = {
  hero: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
};

const NAV = ["Home", "Carrier comparison", "Prepaid phones", "FAQs", "Guides"];

const STRIP = [
  [Smartphone, "Postpaid & prepaid"],
  [ArrowLeftRight, "Switching requirements"],
  [CalendarClock, "Commitments & bill credits"],
  [ShieldAlert, "Potential hidden costs"],
];

const TOC = [
  "Why carriers offer free phones",
  "How switching deals work",
  "Major postpaid carriers",
  "Prepaid carrier comparison",
  "Best prepaid offer",
  "Best port-in deals",
  "Conclusion",
  "FAQs",
];

const WHY_CARDS = [
  [CalendarDays, "Monthly plan"],
  [BadgeDollarSign, "Upfront charges"],
  [ClipboardCheck, "Any requirements you'll need to meet throughout the promotion"],
];

const HOW_CARDS = [
  [ArrowLeftRight, "Switching your number"],
  [CirclePlus, "Add a new line"],
  [ReceiptText, "Monthly bill credits"],
  [RefreshCcw, "Trade-in requirements"],
  [Crown, "Subscription to premium unlimited plans"],
];

const HOW_FAQ = [
  ["Does a trade-in have to be in perfect condition?", "Not always. Most carriers accept phones that power on, hold a charge and have no cracked screen or water damage, but the trade-in value depends on the model and condition."],
  ["Is it worth switching just for a free phone?", "It can be, if the plan price and coverage already suit you. Compare the total cost of ownership over the full promotion period, not only the phone price."],
  ["Should you worry about hidden fees when switching?", "Yes. Activation fees, plan upgrade requirements and unpaid device balances on your old phone can reduce the value of a free phone offer."],
];

const POSTPAID_COLS = ["Comparison point", "AT&T", "T-Mobile", "Verizon"];
const POSTPAID_ROWS = [
  ["Primary Free Phone Offers",
    "$0 iPhone 17 Pro-Samsung Galaxy S26+ or Google Pixel 10 Pro with an eligible trade-in. Also offers the Samsung Galaxy A17 5G free when adding a new line + a qualifying unlimited plan.",
    "Samsung Galaxy S26 Ultra free on the Experience Beyond plan (via 24 month credits) Also offers select Free/lower-tier phones with qualifying trade-ins and eligible plans.",
    "Free iPhone 17 Pro, Google Pixel 10 Pro, and Samsung Galaxy S26 with an eligible trade-in and premium unlimited plan. Also offers devices like the iPhone 16 and Google Pixel 10 with new line promotions."],
  ["How You Qualify",
    "Switch to AT&T: choose an eligible Unlimited plan and trade in an eligible phone or add a new line.",
    "Switch to T-Mobile: enroll in a qualifying Experience or Go5G plan and meet the requirements of the selected promotion.",
    "Switch to Verizon: activate a qualifying Unlimited plan and meet the trade-in or new line requirements."],
  ["Trade-In Required?",
    "Required for most flagship phones. Entry-level phones may only require adding a new line.",
    "Many flagship promotions require a trade-in; some promotions offer don't.",
    "Required for most premium devices although some promotions accept damaged devices."],
  ["Commitment",
    "36 month installment agreement with monthly bill credits.",
    "24 to 36 month installment agreement, depending on the offer.",
    "36 month installment agreement with monthly bill credits."],
  ["Extra Switching Perks",
    "Up to $800 in reward cards to help pay off your previous carrier's phone balance + early termination fees (promotions only).",
    "Select promotions include lower upfront costs+ zero-down financing+ reduced down payments on eligible devices.",
    "\"Switch & Save\" promotions may help cover eligible device payoff balances."],
  ["Hidden Costs",
    "Premium unlimited plan+activation fee+ sales tax on the device+ remaining phone balance if you leave before 36 months.",
    "Higher cost unlimited plan+ activation fees; taxes+ loss of bill credits if you leave.",
    "Premium plan costs+ activation fees+ bill credit clawback"],
  ["Best For",
    "People who want flagship phones and don't mind a long-term commitment.",
    "Users looking for flexible promotions and occasional in-trade-in offers.",
    "Customers who want flagship phones and strong nationwide coverage."],
];

const POST_FAQ = [
  "Can I switch to a cheaper plan after getting the phone?",
  "What if I game the system by switching carriers repeatedly to get free phones?",
  "Should I buy directly from Apple or Samsung instead of getting a carrier deal?",
  "What if I move or don't get a good signal after switching?",
];

const PREPAID_COLS = ["Carrier", "Current Free Phone Offers", "How to Qualify", "Eligible Plans", "Available Free Phones", "Hidden Costs"];
const PREPAID_ROWS = [
  ["Total Wireless", "Free Samsung Galaxy S5 phone with qualifying prepaid plan. Discounted iPhone 15 available on select plans.", "Port an eligible phone number+ activate a qualifying multi-plan or other qualifying multi-month prepaid plans.", "Total MAX 5G ($ per month) plan or other 5G plan: purchase a 3 month prepaid plan.", "Samsung Galaxy A-series 5G devices+ Motorola phones+ promotional iPhones (sometimes).", "Activation fee+ taxes+ plan upgrade."],
  ["Metro by T-Mobile", "Free 5G smartphones when you switch+ Premium devices are occasionally available as heavily discounted prices.", "Switch (port) an eligible phone number+ activate a qualifying unlimited plan+ purchase a qualifying device.", "Qualifying Metro unlimited plans (usually $40-$60/month).", "Samsung Galaxy A series+ Motorola Moto G series+ BOGO+ discount: other budget 5G phones.", "Free plan+ carrier+ activation+ taxes."],
  ["Cricket Wireless", "Free Samsung Galaxy S5 plus+ Selected iPhones may also qualify during seasonal promotions.", "Bring your existing number+ activate a line+ purchase a qualifying plan+ purchase eligible phone.", "Surprise Unlimited and other qualifying unlimited plans.", "Samsung Galaxy S5 Motorola Moto G Stylus+ other budget Android devices.", "Device activation+ and plan cost+ tax."],
  ["PureTalk", "Free Samsung Galaxy A06 with qualifying unlimited plans.", "Port another carrier+ activate on eligible plan+ remain in good standing according to promotion terms.", "Eligible unlimited plans starting around $20/month.", "Samsung Galaxy A06 and other promotional Android devices.", "Some promotional+ require prepaid plan+ taxes+ fees."],
  ["Boost Mobile", "Free 5G smartphone offers+ Samsung Galaxy A15 5G with qualifying prepaid premium+ Additional discounts on iPhone+ Google Pixel+ Motorola.", "Activate an eligible plan or Unlimited or Unlimited Premium plan.", "Unlimited, Unlimited Premium+ other qualifying prepaid plans.", "Samsung Galaxy A16+ Moto+ G series+ discounted Google Pixel and iPhone models.", "Some promo+ require premium+ service+ downgrade higher plan after."],
  ["Visible", "Doesn't regularly offer free phones+ Instead it focuses on discounted devices+ BYOD promotions+ referral bonuses, and Verizon network access.", "Visible and Visible+ plans.", "Visible and Visible+ plans.", "Occasional discounts on iPhones+ Samsung+ Google+ devices; rather than free phones+ these promotions.", "If your plan is a phone is promotions+ hidden costs+ phone."],
  ["Consumer Cellular", "Rarely offers free phones. Promotions usually focus on discounts+ financing+ and sales rather than completely free devices.", "Purchase a qualifying phone or bring your own device.", "Any eligible Consumer Cellular plan.", "Purchase+ Samsung+ Google+ devices+ Motorola phones.", "Device+ taxes+ free plan+"],
];

const PREPAID_FAQ = [
  "What are the biggest catches with port-in deals?",
  "Do MVNOs offer free phones?",
  "What's the easiest way to get a new phone if you're on a tight budget?",
];

const FAQS = [
  "How do you switch phones on Metro by T-Mobile for free?",
  "Can you switch phones online on Metro by T-Mobile for free?",
  "Which carriers give you a free phone when you switch?",
  "How do you switch Cricket phones manually for free?",
];

const FAQ_ANSWER =
  "Eligibility, trade-in rules and promotion details change often. Always confirm the current terms on the carrier's official website or at a store before you switch.";

function Accordion({ items, answers }) {
  const [open, setOpen] = useState(null);
  return (
    <div className="wof-acc">
      {items.map((it, i) => {
        const q = Array.isArray(it) ? it[0] : it;
        const a = Array.isArray(it) ? it[1] : FAQ_ANSWER;
        const isOpen = open === i;
        return (
          <div key={q} className={`wof-acc__item ${isOpen ? "is-open" : ""}`}>
            <button
              type="button"
              className="wof-acc__btn"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span>{q}</span>
              <span className="wof-acc__icon">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
            </button>
            {isOpen && <p className="wof-acc__panel">{a}</p>}
          </div>
        );
      })}
    </div>
  );
}

export default function FreeOffersFree() {
  return (
    <div className="wof" id="top">

      <main className="wof-container">
        <div className="wof-crumbs">
          <a href="/">Home</a><ChevronRight size={12} /><a href="/recommended-improved-article">Blog</a><ChevronRight size={12} /><span>Carrier Comparison</span>
        </div>

        {/* HERO */}
        <section className="wof-hero">
          <div className="wof-hero__text">
            <span className="wof-eyebrow">2026 Carrier Switching Guide</span>
            <h1>
              Who Offers <span>Free Phones</span> When You Switch? Complete Carrier Comparison
            </h1>
            <p className="wof-hero__meta"><span><Clock3 size={14} /> 8 minute read</span><span><BookOpenCheck size={14} /> Carrier comparison guide</span></p>
            <p className="wof-hero__lead">
              Compare postpaid and prepaid carrier phone offers, trade-ins, bill credits,
              commitments, and hidden costs—all in one guide.
            </p>
            <a href="/free-google-pixel-phone" className="wof-btn">Explore carrier comparisons <ArrowUpRight size={16} /></a>
          </div>
          <div className="wof-hero__media">
            <img src={IMG.hero} alt="Flagship smartphones on a pedestal" />
            <span className="wof-chip wof-chip--top"><ArrowUpRight size={14} /> Compare offers</span>
            <span className="wof-chip wof-chip--bottom"><ShieldCheck size={14} /> Understand the fine print</span>
          </div>
        </section>

        <div className="wof-strip">
          {STRIP.map(([Icon, t]) => (
            <div key={t}><span className="wof-strip__ic"><Icon size={16} strokeWidth={1.9} /></span>{t}</div>
          ))}
        </div>

        {/* INTRO */}
        <section className="wof-intro">
          <p>There are several carriers that offer free phones when you switch but the best deal depends on how you plan to use your service. Major postpaid carriers like AT&amp;T, T-Mobile and Verizon usually provide the latest iPhones and Samsung Galaxy devices. But you have to pay monthly bill credits, subscribe to an unlimited plan, require a trade-in or new line.</p>
          <p>In comparison, the prepaid carriers such as Cricket Wireless, Metro by T-Mobile and Total Wireless offer free mid-range phones. But you have to port your number and activate an eligible prepaid plan without requiring a trade-in.</p>
          <p>So one thing is clear so far that carrier deals are not exactly free and have hidden costs. They may help you save hundreds of dollars but they aren't always as simple as they seem. Some promotions require you to stay with the carrier for up to 36 months. While others may include activation fees or conditions to cancel your discount if you switch plans too soon.</p>
          <p>But is switching, porting or upgrading risky? Obviously not if you know what it's gonna cost and which carrier deals are actually worth it. So that's why we have compiled this guide to compare the available free phone deals and promotions and hidden requirements.</p>
          <p>This is not another generic guide but we have actually researched carriers and gathered people's experiences from forums. We will also answer the questions you may have so relax and read to avoid regrets.</p>
        </section>

        {/* BODY WITH TOC */}
        <div className="wof-layout">
          <aside className="wof-toc">
            <div className="wof-toc__box">
              <strong>On this page</strong>
              <ul>
                {TOC.map((t, i) => (
                  <li key={t} className={i === 0 ? "is-active" : ""}><a href={`#${["why-carriers", "how-switching", "compare", "prepaid", "prepaid", "prepaid", "conclusion", "faqs"][i]}`}>{t}</a></li>
                ))}
              </ul>
            </div>
          </aside>

          <div className="wof-content">
            {/* 01 */}
            <section className="wof-sec" id="why-carriers">
              <span className="wof-eyebrow">01 / The real cost</span>
              <h2>Why Do Carriers Offer Free Phones?</h2>
              <p>Free phone promotions are marketing tactics to attract new customers and encourage them to stay with the carrier. In return carriers earn revenue from monthly plans, bill credit agreements on premium plan subscriptions.</p>
              <p>That's why the best deal isn't always the phone with the highest advertisement. Instead compare the total cost of ownership before getting it like your</p>
              <div className="wof-cards3">
                {WHY_CARDS.map(([Icon, t]) => (
                  <div key={t} className="wof-card"><span className="wof-card__ic"><Icon size={22} strokeWidth={1.75} /></span><p>{t}</p></div>
                ))}
              </div>
            </section>

            {/* 02 */}
            <section className="wof-sec" id="how-switching">
              <span className="wof-eyebrow">02 / How it works</span>
              <h2>How Do Free Phone Deals Work When You Switch?</h2>
              <p>Free phone promotions aren't the same across all carriers. Some providers offer the latest discount on a long term bill credits. While others give you an instant discount on a budget phone when you switch. The requirements also vary depending on postpaid or prepaid carriers.</p>
              <p>Before comparing offers here's how these promotions may require:</p>
              <div className="wof-cards5">
                {HOW_CARDS.map(([Icon, t]) => (
                  <div key={t} className="wof-card wof-card--sm"><span className="wof-card__ic"><Icon size={20} strokeWidth={1.75} /></span><p>{t}</p></div>
                ))}
              </div>
              <Accordion items={HOW_FAQ} />
            </section>
          </div>
        </div>
      </main>

      {/* 03 DARK COMPARISON */}
      <section className="wof-container wof-dark" id="compare">
        <span className="wof-eyebrow wof-eyebrow--light">03 / In-depth comparison</span>
        <h2 style={{ color: "#ffffff" }}>3 Major Postpaid Carriers Offering Free Phones</h2>
        <p>The three major postpaid carriers all advertise free phone deals but the requirements vary. They are among a few free phone offers now but you have to meet specific eligibility requirements.</p>
        <p>We have shared everything from offers to hidden costs and actual commitments in detail below.</p>
      </section>

      <div className="wof-container wof-tablewrap">
        <div className="wof-scroll">
          <table className="wof-table">
            <thead>
              <tr>{POSTPAID_COLS.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {POSTPAID_ROWS.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="wof-note">Offer information reflects the published article and may change. Check carrier terms before applying.</p>
      </div>

      <div className="wof-container wof-narrow">
        <div className="wof-box">
          <h3>Questions about postpaid switching</h3>
          <Accordion items={POST_FAQ} />
        </div>
      </div>

      {/* 04 PREPAID */}
      <section className="wof-container wof-narrow wof-sec" id="prepaid">
        <span className="wof-eyebrow">04 / Prepaid options</span>
        <h2>Comparing Prepaid Carriers Offering Free Phones</h2>
        <p>The prepaid providers usually don't require a 24 or 36 month agreement. Instead most promotions require you to switch your number, activate an eligible prepaid plan and sometimes prepay for several months of service. The phones are generally entry level or mid range models rather than premium flagships.</p>
        <p>Here are prepaid carriers with their current free phone offers and plans in 2026:</p>
        <div className="wof-scroll">
          <table className="wof-table wof-table--prepaid">
            <thead>
              <tr>{PREPAID_COLS.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {PREPAID_ROWS.map((r) => (
                <tr key={r[0]}>
                  {r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="wof-valuebox">
        <h3>Which Prepaid Carrier Offers the Best Value?</h3>
        <p>If your priority is getting a free phone then Cricket Wireless, Metro by T-Mobile, Total Wireless and Boost Mobile are best. They frequently provide free Samsung Galaxy or Motorola smartphones.</p>
        <p>However, if your goal is saving money every month then providers like Visible and Consumer Cellular may offer better value. However, their lower monthly plan costs can outweigh the value of a free device over time.</p>

        <h3>Which Carrier Has The Best Port-In Deals Right Now?</h3>
        <p>Cricket Wireless and Total Wireless currently offer some of the best prepaid port-in deals. They often provide free Samsung Galaxy or Motorola phones with fewer commitments than the major postpaid carriers. However, you still need to activate an eligible prepaid plan and these deals can change over time so stay updated.</p>
        <Accordion items={PREPAID_FAQ} />
        </div>
      </section>

      {/* 05 CONCLUSION */}
      <section className="wof-container wof-narrow" id="conclusion">
        <div className="wof-concl">
          <span className="wof-eyebrow">05 / Final thoughts</span>
          <h2>Conclusion</h2>
          <p>Switching carriers can be a smart way to get a new phone without paying its full retail price. But not every "free phone" deal offers the same value. Major postpaid carriers like AT&amp;T, T-Mobile and Verizon often provide the latest flagship devices with hidden costs.</p>
          <p>Prepaid providers offer free or discounted budget phones with short commitments. However, they both differ in the type and condition of the phone. To compare the required plan, trade-in rules, contract length, activation fees and any carrier lock before making a decision.</p>
          <a href="#top" className="wof-top"><ArrowUp size={14} /> Back to top</a>
        </div>
      </section>

      {/* FAQ */}
      <section className="wof-container wof-narrow wof-faq" id="faqs">
        <span className="wof-eyebrow wof-eyebrow--center">— Quick answers</span>
        <h2 className="wof-center">Frequently Asked Questions</h2>
        <p className="wof-center wof-muted">Helpful details to consider before switching carriers.</p>
        <Accordion items={FAQS} />
      </section>

      {/* COMMENTS */}
      <section className="wof-container wof-comments">
        <aside className="wof-share">
          <span className="wof-eyebrow">Share this article</span>
          <h4>Share Now</h4>
          <p>Help someone compare their switching options.</p>
          <div className="wof-share__btns">
            {[[Share2, "Share"], [Link2, "Copy link"], [Mail, "Email"], [MessageCircle, "Message"]].map(([Icon, l]) => (
              <button key={l} type="button" aria-label={l}><Icon size={15} /></button>
            ))}
          </div>
        </aside>
        <form className="wof-form" onSubmit={(e) => e.preventDefault()}>
          <span className="wof-eyebrow">Join the conversation</span>
          <h3>Leave a Comment</h3>
          <p className="wof-muted">Your email address will not be published. Required fields are marked *</p>
          <label>Comment *
            <textarea rows={5} placeholder="Write your comment..." />
          </label>
          <div className="wof-form__row">
            <label>Name *<input type="text" placeholder="Your name" /></label>
            <label>Email *<input type="email" placeholder="you@example.com" /></label>
            <label>Website<input type="url" placeholder="https://" /></label>
          </div>
          <label className="wof-check"><input type="checkbox" /> Save my name, email, and website in this browser for the next time I comment.</label>
          <button type="submit" className="wof-btn">Submit Comment <Send size={15} /></button>
        </form>
      </section>

    </div>
  );
}