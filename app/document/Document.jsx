'use client';

import { useState } from 'react';
import './document.css';

/* ---------- Icons ---------- */
const PATHS = {
  user: <><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.8-4 3.4-6 7-6s6.2 2 7 6" /></>,
  home: <><path d="M4 11l8-7 8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-5h4v5" /></>,
  dollar: <><circle cx="12" cy="12" r="9" /><path d="M14.5 9.2c-.4-1-1.4-1.5-2.5-1.5-1.4 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1.100 2-2.500 2c-1.200 0-2.200-.600-2.600-1.600M12 6v1.700M12 16.300V18" /></>,
  list: <><rect x="5" y="4" width="14" height="16" rx="2" /><path d="M8.500 9h7M8.500 12.500h7M8.500 16h4" /></>,
  shield: <><path d="M12 3l7 3v5c0 4.500-3 8-7 10-4-2-7-5.500-7-10V6z" /><path d="M9 12l2.200 2.200L15.500 10" /></>,
  diamond: <><path d="M12 4l5 8-5 8-5-8z" /></>,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  reset: <><path d="M4 12a8 8 0 1 0 2.500-5.800" /><path d="M4 4v4.500h4.500" /></>,
  copy: <><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M5 15V6a2 2 0 0 1 2-2h9" /></>,
  print: <><rect x="6" y="3.500" width="12" height="6" rx="1" /><rect x="4" y="9.500" width="16" height="8" rx="2" /><rect x="7" y="14" width="10" height="6.500" rx="1" /></>,
};
const Icon = ({ n }) => (
  <svg className="dx-ic" viewBox="0 0 24 24" aria-hidden="true">{PATHS[n]}</svg>
);

/* ---------- Content ---------- */
const CATS = [
  {
    key: 'identity', label: 'Identity', icon: 'user', n: '01',
    short: 'Proof of Identity',
    blurb: 'An ID or other official document may be requested if your details cannot be verified.',
    title: 'Proof of Identity',
    lead: 'Your application may require verification of your name, birth date, and identifying information. The correct document depends on what the National Verifier could not confirm.',
    rows: ['Driver’s license', 'State or government ID', 'U.S. birth certificate', 'U.S. passport', 'Social Security card', 'W-2 or Social Security statement'],
    note: 'Not all documents verify the same information. Follow the exact identity issue listed in your notice.',
  },
  {
    key: 'address', label: 'Address', icon: 'home', n: '02',
    short: 'Proof of Address',
    blurb: 'A record showing where you live may be requested if your address cannot be confirmed.',
    title: 'Proof of Address',
    lead: 'If your residential address cannot be verified automatically, you may be asked for an accepted record showing where you currently live.',
    rows: ['Government ID with address', 'Utility bill, if accepted', 'Lease or rental agreement', 'Mortgage statement', 'Tax return showing address', 'Official mail with your address'],
    note: 'If you do not have a permanent address, follow the official guidance for a temporary or descriptive address.',
  },
  {
    key: 'income', label: 'Income', icon: 'dollar', n: '03',
    short: 'Proof of Income',
    blurb: 'Pay records or statements may be requested when applying through the income pathway.',
    title: 'Proof of Income',
    lead: 'If you apply through income eligibility, you may be asked for documents showing your gross household income for a specific period.',
    rows: ['Previous-year tax return', 'Employer income statement', 'Recent pay stubs', 'Social Security benefits statement', 'Pension or retirement statement', 'VA benefits statement'],
    note: 'Some pay-stub submissions may need to cover three consecutive months. Follow the specific verification notice.',
  },
  {
    key: 'benefits', label: 'Benefits', icon: 'check', n: '04',
    short: 'Proof of Benefits',
    blurb: 'Official proof of participation in SNAP, Medicaid, SSI, or another qualifying program may be requested.',
    title: 'Proof of Program Participation',
    lead: 'You may qualify through participation in a specified benefit program, if the official verifier accepts your evidence.',
    rows: ['SNAP benefits letter', 'Medicaid approval notice', 'SSI award letter', 'Federal Public Housing document', 'Veterans benefits notice', 'Official benefits portal printout'],
    note: 'The document generally needs to show the participant, the program, the issuing agency, and a current date.',
  },
];

const OVERVIEW = [
  { icon: 'user', t: 'Proof of identity', p: 'Documents that can confirm your legal name, date of birth, or other identity details.' },
  { icon: 'home', t: 'Proof of address', p: 'Records that show where you physically live, if address verification is requested.' },
  { icon: 'dollar', t: 'Proof of income', p: 'Pay records and statements, when applying through the income pathway.' },
  { icon: 'check', t: 'Program participation', p: 'Official proof of participation in SNAP, Medicaid, SSI, or another qualifying program.' },
];

const INCOME_ROWS = [
  'Previous-year tax return', 'Employer income statement', 'Recent pay stubs', 'Social Security benefits statement',
  'Pension or retirement statement', 'VA benefits statement', 'Unemployment benefits', 'Child support or divorce order',
];

const PROGRAMS = [
  { t: 'SNAP' }, { t: 'Medicaid' }, { t: 'SSI' }, { t: 'Federal Public Housing Assistance', tall: true },
  { t: 'Veterans Pension / Survivors Benefit', tall: true }, { t: 'Qualifying Tribal programs', tall: true },
];

const SUPPORTING = [
  'Current program verification letter', 'Participation or approval notice', 'Award or benefits letter',
  'Benefits statement showing current participation', 'Official benefits portal printout, when accepted',
];

const SPECIAL = [
  { title: 'Living on Tribal lands', body: 'Some applicants may need Tribal identification or proof of a qualifying Tribal assistance program, depending on the verification request. Accepted evidence may include a Tribal ID or official Tribal enrollment document.' },
  { title: 'Another adult already receives Lifeline', body: 'A Lifeline Household Worksheet may be requested to establish whether people at the same address form separate households. Generally, one Lifeline benefit is permitted per household.' },
  { title: 'Qualifying through a child or dependent', body: 'The application may require documents showing the dependent’s qualifying participation or other identifying information.' },
  { title: 'No permanent residential address', body: 'Follow the official instructions for a temporary or descriptive address. Use accurate residential information rather than an unrelated mailing address.' },
];

const STEPS = [
  { n: '01', t: 'Start your application', p: 'Begin or continue through the official Lifeline application channel or applicable state process.' },
  { n: '02', t: 'Follow the exact request', p: 'If verification fails, read which issue needs supporting evidence and which documents are accepted.' },
  { n: '03', t: 'Submit and check status', p: 'Upload or mail evidence only through the approved method and look for follow-up notices.' },
];

const ISSUES = [
  { t: 'Name doesn’t match', p: 'Compare the legal name on your application and supporting documents.' },
  { t: 'Expired or outdated record', p: 'Check whether the request requires a current document or recent issue date.' },
  { t: 'Address cannot be confirmed', p: 'Provide an accepted document showing where you currently reside.' },
  { t: 'Benefits information is missing', p: 'Use a notice naming the qualifying program, participant, and issuing agency.' },
  { t: 'Income evidence is incomplete', p: 'Follow the requested period; pay-stub evidence may require consecutive months.' },
  { t: 'Image is blurry or cropped', p: 'Submit a clear copy with every requested detail visible.' },
];

const CHECK_ITEMS = [
  'I checked whether I qualify through income or a qualifying program.',
  'I have an accepted identity document, if requested.',
  'I can verify my current address, if requested.',
  'I prepared income documentation, if applying through income.',
  'I have qualifying program participation proof, if applicable.',
  'I checked whether a household worksheet is needed.',
  'My copies are readable and include the requested details.',
];

const FAQS = [
  { title: 'Do I need every document listed here?', body: 'No. Automated verification may confirm your details, and additional evidence is only needed if requested.' },
  { title: 'Can I use my EBT card as proof of SNAP?', body: 'Not necessarily. An official letter or other accepted document may need to show your name, SNAP participation, and issuing agency.' },
  { title: 'Can I use a bank statement as income proof?', body: 'Do not assume so. Follow the official document list for the specific income-verification issue.' },
  { title: 'Can I apply without a Social Security card?', body: 'Potentially. Alternative documents may be accepted for a particular verification issue. Follow the National Verifier’s instructions.' },
  { title: 'Is a utility bill accepted for proof of address?', body: 'Some utility bills may be accepted when they show the correct name and residential address, subject to the official document requirements.' },
  { title: 'Can I use a screenshot from an official benefits portal?', body: 'An official portal screenshot may be accepted if it contains all required program, person, issuing-agency, and date information.' },
  { title: 'Should I send documents to FreePhoneWirelessZone?', body: 'No. FreePhoneWirelessZone is an independent information website and does not process applications or collect documents for Lifeline approval.' },
];

/* ---------- Accordion ---------- */
function Accordion({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.title} className={`dx-acc ${isOpen ? 'dx-open' : ''}`}>
            <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              {it.title}
              <b aria-hidden="true">{isOpen ? '×' : '+'}</b>
            </button>
            <div className="dx-body">{it.body}</div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- Illustrations ---------- */
function FolderArt() {
  return (
    <svg className="dx-folder-art" viewBox="0 0 230 260" aria-hidden="true">
      <defs>
        <linearGradient id="dxf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4ea2ff" />
          <stop offset="1" stopColor="#1a58e8" />
        </linearGradient>
        <filter id="dxs" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="16" stdDeviation="12" floodColor="#2a63e6" floodOpacity=".28" />
        </filter>
      </defs>
      <g transform="rotate(6 140 70)">
        <rect x="62" y="10" width="124" height="110" rx="12" fill="#fff" filter="url(#dxs)" />
        <rect x="80" y="38" width="88" height="9" rx="4.500" fill="#cfe0fb" />
        <rect x="80" y="62" width="88" height="9" rx="4.500" fill="#cfe0fb" />
        <rect x="80" y="86" width="60" height="9" rx="4.500" fill="#dbe8fc" />
      </g>
      <g transform="rotate(7 120 170)" filter="url(#dxs)">
        <rect x="14" y="98" width="88" height="34" rx="8" fill="#2f78f0" transform="rotate(-6 14 98)" />
        <rect x="14" y="118" width="186" height="134" rx="16" fill="url(#dxf)" />
      </g>
    </svg>
  );
}

function ClipboardArt() {
  return (
    <svg viewBox="0 0 391 396" width="100%" height="100%" aria-hidden="true">
      <defs>
        <filter id="dxc" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="18" stdDeviation="14" floodColor="#2a63e6" floodOpacity=".25" />
        </filter>
      </defs>
      <g transform="rotate(10 195 260)" filter="url(#dxc)">
        <rect x="70" y="105" width="260" height="290" rx="26" fill="#fff" />
        <rect x="140" y="82" width="120" height="30" rx="14" fill="#2a6ff0" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(0 ${i * 58})`}>
            <rect x="106" y="150" width="19" height="19" rx="3" fill="none" stroke="#1f5eff" strokeWidth="2.500" />
            <path d="M110 160l4 4 7-9" fill="none" stroke="#1f5eff" strokeWidth="2.500" strokeLinecap="round" />
            <rect x="136" y="157" width="62" height="4.500" rx="2.200" fill="#1f5eff" />
            <rect x="104" y="188" width="190" height="2" rx="1" fill="#dbe7fa" />
          </g>
        ))}
      </g>
    </svg>
  );
}

/* ---------- Page ---------- */
export default function Document() {
  const [heroCat, setHeroCat] = useState('identity');
  const [tab, setTab] = useState('identity');
  const [marked, setMarked] = useState(new Set());
  const [feedback, setFeedback] = useState('');

  const hero = CATS.find((c) => c.key === heroCat);
  const g = CATS.find((c) => c.key === tab);
  const progress = (marked.size / CHECK_ITEMS.length) * 100;

  const toggle = (i) =>
    setMarked((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });

  const copy = async () => {
    const text =
      'Lifeline document preparation checklist\n' +
      CHECK_ITEMS.map((x, i) => (marked.has(i) ? '[x] ' : '[ ] ') + x).join('\n') +
      '\nPreparation only; follow official Lifeline instructions.';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const t = document.createElement('textarea');
      t.value = text;
      document.body.append(t);
      t.select();
      document.execCommand('copy');
      t.remove();
    }
    setFeedback('Checklist copied.');
  };

  return (
    <main>
      {/* HERO */}
      <section className="dx-hero" id="top">
        <div className="dx-hero-bg" aria-hidden="true" />
        <div className="dx-wrap dx-hero-grid">
          <div>
            <div className="dx-crumbs">Home / Guides / <b>Documents Required</b></div>
            <div className="dx-eyebrow">Lifeline application preparation</div>
            <h1>
              Get your <em>documents</em> ready to apply.
            </h1>
            <p>
              Not sure which paperwork you need for Lifeline? Explore identity, address, income, and
              qualifying-benefit documents—with simple explanations and a checklist you can use.
            </p>
            <div className="dx-hero-actions">
              <a className="dx-btn" href="#guide">Explore Documents ↗</a>
              <a className="dx-btn dx-outline" href="#my-checklist">Build My Checklist ↓</a>
            </div>
            <div className="dx-trust">
              <Icon n="shield" />
              Some information is verified automatically. You may not need to submit documents.
            </div>
          </div>

          <div className="dx-explorer-wrap">
            <div className="dx-float dx-f1">✓ Know what to prepare</div>
            <div className="dx-explorer">
              <div className="dx-ex-top">
                <span>DOCUMENT EXPLORER</span>
                <span className="dx-dots" aria-hidden="true"><i /><i /><i /></span>
              </div>
              <div className="dx-ex-title">
                <strong>What might be requested?</strong>
                <span>Choose a category</span>
              </div>
              <div className="dx-ex-grid">
                {CATS.map((c) => (
                  <button
                    key={c.key}
                    className="dx-ex-opt"
                    aria-pressed={heroCat === c.key}
                    onClick={() => setHeroCat(c.key)}
                  >
                    <span className="dx-ico"><Icon n={c.key === 'benefits' ? 'list' : c.icon} /></span>
                    {c.label}
                  </button>
                ))}
              </div>
              <div className="dx-ex-info" aria-live="polite">
                <b>{hero.short}</b>
                <span>{hero.blurb}</span>
              </div>
            </div>
            <div className="dx-float dx-f2">No document uploads here 🔒</div>
          </div>
        </div>
      </section>

      {/* 01 OVERVIEW */}
      <section className="dx-section dx-overview" id="overview">
        <div className="dx-wrap">
          <div className="dx-eyebrow">01 / Document overview</div>
          <h2 className="dx-h2">
            Four types of proof.
            <em>One clearer starting point.</em>
          </h2>
          <p className="dx-lead">
            Most applicants don’t need every item. Start with the verification issue the official
            Lifeline process asks you to resolve.
          </p>
          <div className="dx-cards4">
            {OVERVIEW.map((o, i) => (
              <article className="dx-card4" key={o.t}>
                <span className="dx-num">0{i + 1}</span>
                <div className="dx-sq"><Icon n={o.icon} /></div>
                <h3>{o.t}</h3>
                <p>{o.p}</p>
              </article>
            ))}
          </div>
          <div className="dx-notice">
            <b>Important:</b> The National Verifier may verify your information automatically. If extra
            proof is needed, follow its specific instructions—not every document on this page.
          </div>
        </div>
      </section>

      {/* 02 GUIDE */}
      <section className="dx-section dx-soft" id="guide">
        <div className="dx-wrap dx-guide-grid">
          <div className="dx-guide-left">
            <div className="dx-eyebrow">02 / Interactive document guide</div>
            <h2 className="dx-h2">
              See what
              <em>counts as proof.</em>
            </h2>
            <p className="dx-lead">
              Choose a document type to view common examples and what the document may need to show.
            </p>
            <div className="dx-tablist" role="tablist" aria-label="Document type">
              {CATS.map((c) => (
                <button
                  key={c.key}
                  role="tab"
                  className="dx-tabbtn"
                  aria-selected={tab === c.key}
                  onClick={() => setTab(c.key)}
                >
                  <span><Icon n={c.icon} />{c.label}</span>
                  <small>{c.n}</small>
                </button>
              ))}
            </div>
          </div>

          <div className="dx-guide-card" role="tabpanel" aria-live="polite">
            <div className="dx-gc-head">
              <div className="dx-sq"><Icon n={g.key === 'benefits' ? 'check' : g.icon} /></div>
              <div>
                <div className="dx-eyebrow">Verification type {g.n}</div>
                <h3>{g.title}</h3>
              </div>
            </div>
            <p className="dx-gc-lead">{g.lead}</p>
            <div className="dx-chips">
              {g.rows.map((r) => (
                <div className="dx-chip" key={r}>{r}</div>
              ))}
            </div>
            <div className="dx-gc-foot">
              <p>{g.note}</p>
              <a href="https://www.lifelinesupport.org/supporting-documents/" target="_blank" rel="noopener noreferrer">
                Check official supporting documents ↗
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 03 INCOME */}
      <section className="dx-section" id="income">
        <div className="dx-wrap dx-income-grid">
          <div className="dx-big">
            <div className="dx-eyebrow">03 / Income eligibility</div>
            <strong>135%</strong>
            <h4>of the Federal Poverty Guidelines</h4>
            <p>
              Household gross-income eligibility for Lifeline generally uses this percentage. Dollar
              limits vary by household size and location.
            </p>
            <a className="dx-btn" href="/check-eligibility/">Check Eligibility ↗</a>
          </div>
          <div className="dx-income-right">
            <div className="dx-eyebrow">When qualifying through income</div>
            <h2 className="dx-h2">
              Prove your income
              <em>with the right records.</em>
            </h2>
            <p className="dx-lead">
              Depending on the verification request, you may provide one or more of the following.
              Certain documents must be recent, and pay-stub evidence may need to cover three
              consecutive months.
            </p>
            <div className="dx-ilist">
              {INCOME_ROWS.map((r) => (
                <div className="dx-irow" key={r}>{r}</div>
              ))}
            </div>
            <div className="dx-notice">
              A single pay stub may not be sufficient. Follow the income period and format specified in
              the official request.
            </div>
          </div>
        </div>
      </section>

      {/* 04 PROGRAMS */}
      <section className="dx-section dx-dark" id="benefits">
        <div className="dx-wrap dx-dark-grid">
          <div>
            <div className="dx-eyebrow">04 / Program-based qualification</div>
            <h2 className="dx-h2">
              Already receive
              <em>qualifying benefits?</em>
            </h2>
            <p className="dx-lead">
              Participation in certain programs can be a Lifeline eligibility pathway. You may be asked
              for official evidence if your enrollment cannot be verified automatically.
            </p>
            <div className="dx-pchips">
              {PROGRAMS.map((p) => (
                <div key={p.t} className={`dx-pchip ${p.tall ? 'dx-tall' : ''}`}>{p.t}</div>
              ))}
            </div>
          </div>
          <div className="dx-glass">
            <h3 style={{ color: '#ffff' }}>Examples of supporting documents</h3>
            <p>
              A qualifying document generally identifies the participant, the program, and the issuing
              administrator, along with the relevant date or benefit period.
            </p>
            <ul>
              {SUPPORTING.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
            <div className="dx-glass-note">
              WIC, school meals, Pell Grants, and SSDI alone are not standard federal Lifeline
              qualifying programs.
            </div>
          </div>
        </div>
      </section>

      {/* 05 SPECIAL */}
      <section className="dx-section" id="special">
        <div className="dx-wrap dx-special-grid">
          <div className="dx-special-card">
            <div className="dx-eyebrow">05 / Special circumstances</div>
            <h3>Different situation? There may be a different verification step.</h3>
            <FolderArt />
          </div>
          <div className="dx-special-right">
            <h2 className="dx-h2">
              Extra details only
              <em>when they apply to you.</em>
            </h2>
            <Accordion items={SPECIAL} />
          </div>
        </div>
      </section>

      {/* 06 PROCESS */}
      <section className="dx-section dx-soft" id="submission">
        <div className="dx-wrap">
          <div className="dx-eyebrow">06 / Submission process</div>
          <h2 className="dx-h2">
            Submit through the
            <em>official Lifeline process.</em>
          </h2>
          <p className="dx-lead">
            FreePhoneWirelessZone is an information website. We do not receive identity documents or
            process applications.
          </p>
          <div className="dx-steps">
            {STEPS.map((s, i) => (
              <div className="dx-step" key={s.n}>
                <div className="dx-n">{s.n}</div>
                <h3>{s.t}</h3>
                <p>{s.p}</p>
                {i < STEPS.length - 1 && <span className="dx-arrow" aria-hidden="true">→</span>}
              </div>
            ))}
          </div>
          <div className="dx-protect">
            <div className="dx-sq"><Icon n="diamond" /></div>
            <div>
              <b>Protect your personal information.</b>
              <p>
                Never upload SSNs, Social Security cards, benefit statements, or identity documents to
                our site. Use the verified official portal or participating provider’s process.{' '}
                <a href="https://www.usac.org/lifeline/" target="_blank" rel="noopener noreferrer">
                  USAC document guidance ↗
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07 REJECTED */}
      <section className="dx-section" id="rejected">
        <div className="dx-wrap">
          <div className="dx-eyebrow">07 / Fix common issues</div>
          <h2 className="dx-h2">
            Document rejected?
            <em>Know what to check.</em>
          </h2>
          <p className="dx-lead">
            A document issue doesn’t necessarily mean you’re ineligible. Use the official notice to
            decide what to correct.
          </p>
          <div className="dx-issues">
            {ISSUES.map((x) => (
              <div className="dx-issue" key={x.t}>
                <span className="dx-x" aria-hidden="true">✕</span>
                <div>
                  <b>{x.t}</b>
                  <p>{x.p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 CHECKLIST */}
      <section className="dx-check-sec" id="my-checklist">
        <div className="dx-wrap dx-check-grid">
          <div className="dx-check-left">
            <div className="dx-eyebrow">08 / Personal checklist</div>
            <h2 className="dx-h2">
              Feel prepared.
              <em>Keep track as you go.</em>
            </h2>
            <p className="dx-lead">
              Check off the preparation tasks you’ve completed. Your selections stay in this browser
              session only and are never submitted to us.
            </p>
            <div className="dx-clip-card"><ClipboardArt /></div>
          </div>

          <div className="dx-checkbox-card">
            <div className="dx-cb-head">
              <span>My document preparation</span>
              <span>{marked.size} of {CHECK_ITEMS.length} ready</span>
            </div>
            <div className="dx-bar"><div style={{ width: `${progress}%` }} /></div>
            <div>
              {CHECK_ITEMS.map((item, i) => (
                <label className="dx-cb-item" key={item}>
                  <input type="checkbox" checked={marked.has(i)} onChange={() => toggle(i)} />
                  <span>{item}</span>
                </label>
              ))}
            </div>
            <div className="dx-cb-btns">
              <button className="dx-mini" onClick={() => { setMarked(new Set()); setFeedback(''); }}>
                <Icon n="reset" /> Reset
              </button>
              <button className="dx-mini" onClick={copy}><Icon n="copy" /> Copy Checklist</button>
              <button className="dx-mini" onClick={() => window.print()}><Icon n="print" /> Print Checklist</button>
            </div>
            <p className="dx-cb-note" role="status">
              {feedback ||
                'This checklist is informational. Checking a box does not establish eligibility, and no documents are uploaded here.'}
            </p>
          </div>
        </div>
      </section>

      {/* 09 FAQ */}
      <section className="dx-section" id="faq">
        <div className="dx-wrap dx-faq-grid">
          <div className="dx-faq-card">
            <div className="dx-eyebrow">09 / Common questions</div>
            <h2>
              Need a little
              <em>more clarity?</em>
            </h2>
            <p>Simple answers about Lifeline documents and verification.</p>
            <a className="dx-btn" href="/how-to-apply/">Read Application Guide ↗</a>
          </div>
          <div className="dx-faq-list">
            <Accordion items={FAQS} />
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="dx-final">
        <div className="dx-wrap dx-final-grid">
          <div>
            <div className="dx-eyebrow">Your next step</div>
            <h2 style={{ color: '#ffff' }}>
              Documents ready?
              <br />
              See how to apply.
            </h2>
            <p>
              Check eligibility, review the official steps, and share documents only when requested by a
              verified Lifeline channel. Free devices are not guaranteed.
            </p>
          </div>
          <div className="dx-final-btns">
            <a className="dx-btn" href="/how-to-apply/">How to Apply ↗</a>
            <a className="dx-btn" href="/check-eligibility/">Check Eligibility ↗</a>
          </div>
        </div>
      </section>
    </main>
  );
}