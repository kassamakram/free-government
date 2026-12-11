"use client";

import { useEffect, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileEdit,
  Handshake,
  Info,
  Lightbulb,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Newspaper,
  Send,
  ShieldAlert,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import "./contact.css";

const HERO_IMG =
  "https://images.unsplash.com/photo-1766066014237-00645c74e9c6?auto=format&fit=crop&w=1000&q=85";

const CATEGORIES = [
  {
    Icon: MessageCircle,
    title: "General Questions",
    desc: "Questions about our guides, site navigation, or general inquiries.",
    link: "Ask a question",
    tone: "blue",
    formId: "message",
  },
  {
    Icon: FileEdit,
    title: "Report an Error",
    desc: "Notice outdated details or broken links? Help us keep guides accurate.",
    link: "Report an error",
    tone: "orange",
    formId: "error",
  },
  {
    Icon: Lightbulb,
    title: "Content Feedback",
    desc: "Share suggestions on how we can improve our explanations or topics.",
    link: "Share feedback",
    tone: "green",
    formId: "message",
  },
  {
    Icon: Handshake,
    title: "Business & Partnerships",
    desc: "For providers, nonprofits, or organizations interested in collaborating.",
    link: "Partner with us",
    tone: "purple",
    formId: "partner",
  },
  {
    Icon: Newspaper,
    title: "Media & Press",
    desc: "Press inquiries, citations, or media requests regarding our research.",
    link: "Contact press",
    tone: "sky",
    formId: "message",
  },
  {
    Icon: Lock,
    title: "Privacy & Data",
    desc: "Questions about our privacy policy, cookies, or data requests.",
    link: "Privacy request",
    tone: "amber",
    formId: "privacy",
  },
  {
    Icon: Wrench,
    title: "Service & Technical Issues",
    desc: "Having trouble loading a page, tool, or eligibility calculator on our site? Let our technical team know so we can fix it quickly.",
    link: "Report an issue",
    tone: "navy",
    featured: true,
    formId: "error",
  },
];

const FORM_TABS = [
  { k: "message", l: "General Message", Icon: MessageCircle },
  { k: "error", l: "Report an Error", Icon: FileEdit },
  { k: "partner", l: "Work With Us", Icon: Briefcase },
  { k: "privacy", l: "Privacy Inquiry", Icon: ShieldCheck },
];

const FORMS = {
  message: {
    title: "Send Us a Message",
    lead: "Have a question, feedback, or something else to share? Fill out the form below and our team will respond.",
    fields: [
      { label: "First Name *", name: "firstName", type: "text", placeholder: "Jane" },
      { label: "Last Name *", name: "lastName", type: "text", placeholder: "Doe" },
      { label: "Email Address *", name: "email", type: "email", placeholder: "you@example.com" },
      {
        label: "Reason for Contact *",
        name: "reason",
        type: "select",
        options: [
          "General Inquiry",
          "Content Correction",
          "Program Question",
          "Media / Press",
          "Other",
        ],
      },
      { label: "Subject *", name: "subject", type: "text", wide: true, placeholder: "How can we help?" },
      { label: "Message *", name: "message", type: "textarea", wide: true, placeholder: "Write your message here..." },
    ],
  },
  error: {
    title: "Report an Error",
    lead: "Help us correct outdated or inaccurate information on our site.",
    fields: [
      { label: "Your Name *", name: "name", type: "text", placeholder: "Jane Doe" },
      { label: "Email Address *", name: "email", type: "email", placeholder: "you@example.com" },
      { label: "Page URL *", name: "url", type: "text", placeholder: "https://..." },
      {
        label: "Type of Error *",
        name: "type",
        type: "select",
        options: ["Outdated info", "Broken link", "Typo", "Wrong eligibility", "Technical issue"],
      },
      { label: "Describe the Error *", name: "message", type: "textarea", wide: true, placeholder: "Please share what needs to be updated..." },
    ],
  },
  partner: {
    title: "Work With Us",
    lead: "For providers, nonprofits, or organizations interested in collaborating.",
    fields: [
      { label: "Organization *", name: "org", type: "text", placeholder: "Organization name" },
      { label: "Contact Name *", name: "name", type: "text", placeholder: "Jane Doe" },
      { label: "Work Email *", name: "email", type: "email", placeholder: "name@organization.org" },
      { label: "Website", name: "url", type: "text", placeholder: "https://..." },
      { label: "Tell us about the opportunity *", name: "message", type: "textarea", wide: true, placeholder: "Share details about your inquiry..." },
    ],
  },
  privacy: {
    title: "Privacy Inquiry",
    lead: "Request information about your data or submit a privacy-related inquiry.",
    fields: [
      { label: "Full Name *", name: "name", type: "text", placeholder: "Jane Doe" },
      { label: "Email Address *", name: "email", type: "email", placeholder: "you@example.com" },
      {
        label: "Request Type *",
        name: "type",
        type: "select",
        options: ["Data access", "Data deletion", "Correction", "Opt-out"],
      },
      { label: "Details *", name: "message", type: "textarea", wide: true, placeholder: "Describe your privacy request..." },
    ],
  },
};

export default function Contact() {
  const [activeTab, setActiveTab] = useState("message");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("ct-show");
        });
      },
      { threshold: 0.08 }
    );
    document.querySelectorAll(".ct-reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText("info@freephonewirelesszone.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCategoryClick = (i, formId) => {
    setSelectedCategory(i);
    if (formId && FORMS[formId]) setActiveTab(formId);
    setStatus("");
    document.getElementById("message")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Thanks! Your message has been recorded.");
  };

  const form = FORMS[activeTab];

  return (
    <div className="ct-root">
      {/* ===== HERO ===== */}
      <section className="ct-hero">
        <div className="ct-container">
          <div className="ct-hero-shell">
            <div className="ct-reveal ct-show">
              <div className="ct-eyebrow">We&apos;re here to help</div>
              <h1>
                Contact <span>Us.</span>
                <br />
                Let&apos;s make
                <br />
                things clearer.
              </h1>
              <p>
                Have a question about free government phones, Lifeline,
                affordable wireless service, eligibility, or one of the programs
                covered on FreePhoneWirelessZone? We&apos;re here to help.
              </p>
              <p>
                At FreePhoneWirelessZone, our goal is to make complicated
                program information easier to understand. We research
                eligibility requirements, provider policies, application steps,
                and program updates so readers can make more informed decisions.
              </p>
              <div className="ct-hero-cta">
                <a className="ct-btn" href="#message">
                  <span>Send Us a Message</span>
                  <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
                </a>
                <button
                  type="button"
                  className="ct-btn ct-alt"
                  onClick={() => handleCategoryClick(null, "error")}
                >
                  <span>Report an Error</span>
                  <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
              <div className="ct-small-contact">
                Email our team:{" "}
                <a href="mailto:info@freephonewirelesszone.com">
                  info@freephonewirelesszone.com
                </a>
              </div>
              <div className="ct-hero-status">
                <span>
                  <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                  Questions and feedback
                </span>
                <span>
                  <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                  Content corrections
                </span>
                <span>
                  <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                  Partnership inquiries
                </span>
              </div>
            </div>
            <div className="ct-hero-photo ct-reveal ct-show">
              <img
                src={HERO_IMG}
                alt="Customer support specialist wearing a headset at a desk with a laptop"
              />
              <div className="ct-hero-photo-caption">
                Helping you find the information you need.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CATEGORIES ===== */}
      <section className="ct-section ct-category-section">
        <div className="ct-container">
          <div className="ct-section-head">
            <div>
              <div className="ct-eyebrow">How can we help?</div>
              <h2>
                What would you like to
                <br />
                contact us about?
              </h2>
            </div>
            <p>
              Choose the option that best matches your inquiry. Our team
              reviews messages and routes them to the right person.
            </p>
          </div>

          <div className="ct-category-grid">
            {CATEGORIES.map((c, i) => {
              const Icon = c.Icon;
              return (
                <button
                  key={c.title}
                  type="button"
                  className={`ct-category-card ct-tone-${c.tone} ${
                    c.featured ? "ct-featured" : ""
                  } ${selectedCategory === i ? "ct-selected" : ""}`}
                  onClick={() => handleCategoryClick(i, c.formId)}
                >
                  {c.featured ? (
                    <>
                      <div className="ct-cat-body">
                        <strong>{c.title}</strong>
                        <small>{c.desc}</small>
                        <div className="ct-cat-link">
                          <span>{c.link}</span>
                          <ArrowRight size={13} strokeWidth={2.3} aria-hidden="true" />
                        </div>
                      </div>
                      <div className="ct-cat-icon" aria-hidden="true">
                        <Icon size={34} strokeWidth={1.65} />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="ct-cat-icon" aria-hidden="true">
                        <Icon size={21} strokeWidth={1.9} />
                      </div>
                      <div className="ct-cat-body">
                        <strong>{c.title}</strong>
                        <small>{c.desc}</small>
                        <div className="ct-cat-link">
                          <span>{c.link}</span>
                          <ArrowRight size={13} strokeWidth={2.3} aria-hidden="true" />
                        </div>
                      </div>
                    </>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===== CONTACT BAND ===== */}
      <section className="ct-contact-band">
        <div className="ct-container ct-contact-band-inner">
          <div>
            <div className="ct-eyebrow ct-eyebrow-light">Reach us directly</div>
            <h2>
              Get in touch.
              <br />
              Without the guesswork.
            </h2>
            <p>
              For general questions, corrections, feedback, partnership
              inquiries, or information about our content, use the options
              below.
            </p>
          </div>
          <div className="ct-contact-cards">
            <div className="ct-contact-tile">
              <div className="ct-tile-head">
                <Mail size={16} strokeWidth={2} aria-hidden="true" />
                <b>Email Us</b>
              </div>
              <a href="mailto:info@freephonewirelesszone.com">
                info@freephonewirelesszone.com
              </a>
              <p className="ct-tile-note">
                We aim to reply within 2 business days.
              </p>
              <button type="button" onClick={copyEmail}>
                {copied ? (
                  <>
                    <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={13} strokeWidth={2.2} aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
            <div className="ct-contact-tile">
              <div className="ct-tile-head">
                <MapPin size={16} strokeWidth={2} aria-hidden="true" />
                <b>Office Address</b>
              </div>
              <address>
                97 Holt Street
                <br />
                Miramar, FL 33025
                <br />
                United States
              </address>
              <p className="ct-tile-note ct-tile-note-muted">
                Note: We do not process applications or walk-ins at this
                location.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FORMS ===== */}
      <section className="ct-section ct-forms-section" id="message">
        <div className="ct-container ct-form-layout">
          <aside className="ct-form-aside">
            <div className="ct-eyebrow">Send us a message</div>
            <h2>
              Start a conversation.
              <br />
              <span>Your way.</span>
            </h2>
            <p className="ct-aside-intro">
              Select a topic below to tailor the form for your inquiry. We
              review every message carefully.
            </p>
            <div className="ct-form-tabs">
              {FORM_TABS.map((t) => {
                const TabIcon = t.Icon;
                return (
                  <button
                    key={t.k}
                    type="button"
                    className={activeTab === t.k ? "ct-active" : ""}
                    onClick={() => {
                      setActiveTab(t.k);
                      setStatus("");
                    }}
                  >
                    <span className="ct-tab-label">
                      <TabIcon size={16} strokeWidth={1.9} aria-hidden="true" />
                      <span>{t.l}</span>
                    </span>
                    <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <div className="ct-form-trust">
              <strong>Your privacy matters.</strong>
              <span>
                We never sell or share your information with third parties. See
                our <a href="/privacy-policy">Privacy Policy</a>.
              </span>
            </div>
          </aside>

          <div className="ct-form-box">
            <form className="ct-form-panel ct-active" onSubmit={handleSubmit}>
              <h3>{form.title}</h3>
              <p className="ct-lead">{form.lead}</p>

              <div className="ct-field-grid">
                {form.fields.map((f) => (
                  <div
                    key={`${activeTab}-${f.name}`}
                    className={`ct-field ${f.wide ? "ct-wide" : ""}`}
                  >
                    <label htmlFor={`${activeTab}-${f.name}`}>{f.label}</label>
                    {f.type === "textarea" ? (
                      <textarea
                        id={`${activeTab}-${f.name}`}
                        name={f.name}
                        placeholder={f.placeholder || ""}
                      />
                    ) : f.type === "select" ? (
                      <select id={`${activeTab}-${f.name}`} name={f.name}>
                        {f.options.map((o) => (
                          <option key={o}>{o}</option>
                        ))}
                      </select>
                    ) : (
                      <input
                        id={`${activeTab}-${f.name}`}
                        name={f.name}
                        type={f.type}
                        placeholder={f.placeholder || ""}
                      />
                    )}
                  </div>
                ))}
              </div>

              <label className="ct-privacy">
                <input type="checkbox" />
                <span>
                  I agree to the <a href="/privacy-policy">Privacy Policy</a>{" "}
                  and consent to being contacted about my inquiry.
                </span>
              </label>

              <button type="submit" className="ct-btn">
                <span>Send Message</span>
                <Send size={14} strokeWidth={2.1} aria-hidden="true" />
              </button>

              <div className="ct-preview-note">
                <Info size={16} strokeWidth={2} aria-hidden="true" />
                <div>
                  <strong>Note:</strong> This is a preview form. Connect it to
                  your email service or CRM before launch.
                </div>
              </div>

              {status && <div className="ct-form-status">{status}</div>}
            </form>
          </div>
        </div>
      </section>

      {/* ===== SAFETY ===== */}
      <section className="ct-section ct-safety">
        <div className="ct-container ct-safety-grid">
          <div>
            <div className="ct-eyebrow">Important clarification</div>
            <h2>
              Important information
              <br />
              for visitors.
            </h2>
            <p className="ct-sub">
              FreePhoneWirelessZone is an independent informational website and
              is not a government agency or telecom provider. We do not approve
              applications, distribute phones, or manage accounts. For account
              issues or application status, please contact your official
              service provider directly.
            </p>
            <div className="ct-safety-points">
              <div className="ct-safety-point">
                <AlertTriangle size={16} strokeWidth={2} aria-hidden="true" />
                <span>
                  We never ask for Social Security numbers, passwords, or
                  sensitive documents by email.
                </span>
              </div>
              <div className="ct-safety-point">
                <ShieldCheck size={16} strokeWidth={2} aria-hidden="true" />
                <span>
                  Always verify official eligibility rules and offers directly
                  with your selected provider.
                </span>
              </div>
            </div>
          </div>

          <div className="ct-safety-graphic">
            <div className="ct-safety-badge" aria-hidden="true">
              <ShieldAlert size={54} strokeWidth={1.75} />
            </div>
            <div className="ct-warning">
              Independent guidance — never share SSNs or documents.
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEEDBACK ===== */}
      <section className="ct-section ct-feedback">
        <div className="ct-container ct-feedback-layout">
          <div>
            <div className="ct-eyebrow">Reader feedback</div>
            <h2>We value your feedback.</h2>
            <p className="ct-sub">
              Our goal is to keep our guides clear, accurate, and genuinely
              helpful. Your input helps us improve.
            </p>
            <p className="ct-sub">
              Whether you spotted an outdated provider detail or have a
              suggestion for a new topic, we&apos;d love to hear from you.
            </p>
            <button
              type="button"
              className="ct-btn ct-dark ct-feedback-cta"
              onClick={() => handleCategoryClick(null, "message")}
            >
              <span>Share Your Feedback</span>
              <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>

          <div className="ct-feedback-card">
            <blockquote>
              &ldquo;A better website starts with clearer information and
              readers who speak up.&rdquo;
            </blockquote>
            <p className="ct-feedback-note">
              Every correction or suggestion helps thousands of visitors
              navigate their options with greater confidence.
            </p>
            <button
              type="button"
              className="ct-feedback-link"
              onClick={() => handleCategoryClick(null, "error")}
            >
              <span>Report an error</span>
              <ArrowRight size={14} strokeWidth={2.3} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* ===== COMMITMENT ===== */}
      <section className="ct-section ct-commitment">
        <div className="ct-container ct-commitment-grid">
          <div className="ct-commitment-art">
            <div className="ct-art-circle" aria-hidden="true">
              <Check size={52} strokeWidth={2.4} />
            </div>
            <div className="ct-art-caption">
              Clearer research.
              <br />
              Better choices.
            </div>
          </div>
          <div>
            <div className="ct-eyebrow">Our commitment</div>
            <h2>
              Our Commitment
              <br />
              to Readers.
            </h2>
            <p className="ct-sub">
              We are committed to research-based, readable, and easy-to-navigate
              information. Every message goes to a real person on our team, and
              we aim to provide clear, honest answers—even when the best answer
              is pointing you to an official source.
            </p>
            <p className="ct-commitment-closing">
              FreePhoneWirelessZone — Making connectivity information easier to
              understand.
            </p>
          </div>
        </div>
      </section>

      {/* ===== BOTTOM CTA ===== */}
      <section className="ct-bottom-cta">
        <div className="ct-container ct-bottom-cta-inner">
          <div>
            <h2>Still have a question?</h2>
            <p>
              Send us a message, suggest a topic, or report an issue with our
              information.
            </p>
          </div>
          <a className="ct-btn" href="#message">
            <span>Contact Our Team</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
