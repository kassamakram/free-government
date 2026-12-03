'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import './check-eligibility.css';

/* ---------- Data ---------- */
const STATES = [
  'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware',
  'Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana',
  'Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana',
  'Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina',
  'North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina',
  'South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia',
  'Wisconsin','Wyoming','Washington, D.C.','Puerto Rico','U.S. Virgin Islands','Guam',
  'American Samoa','Northern Mariana Islands',
];

const PROGRAMS = [
  'SNAP (Food Stamps / EBT)',
  'Medicaid',
  'Supplemental Security Income (SSI)',
  'Federal Public Housing Assistance (Section 8)',
  'Veterans Pension or Survivors Pension',
];

const TRIBAL_PROGRAMS = [
  'BIA General Assistance',
  'Tribal TANF',
  'Food Distribution Program on Indian Reservations',
  'Tribal Head Start (income condition applies)',
];

const TITLES = [
  'Where do you live?',
  'Do you receive a qualifying benefit?',
  'Do you live on qualifying Tribal lands?',
  'How many people are in your household?',
  'What is your total household income?',
  'Does your household already receive Lifeline?',
  'Review your answers',
];

const DESCRIPTIONS = [
  'Select the state or U.S. territory where you currently live.',
  'Select all programs received by you or an eligible member of your household. If none apply, you may still qualify through income.',
  'Some residents of qualifying Tribal lands have additional program pathways.',
  'Lifeline household rules focus on people who live together and share income and expenses.',
  'Enter gross household income before taxes, if known. You may leave this blank if you are checking a program-based route.',
  'Lifeline generally allows one benefit per economic household.',
  'Check the details below before viewing your informational results.',
];

const STEPS = ['Location', 'Programs', 'Tribal', 'Household', 'Income', 'Existing benefit', 'Review'];

const LIMITS = {
  base: [21546, 29214, 36882, 44550, 52218, 59886, 67554, 75222, 7668],
  ak: [26933, 36518, 46103, 55688, 65273, 74858, 84443, 94028, 9585],
  hi: [24786, 33602, 42417, 51233, 60048, 68864, 77679, 86495, 8816],
};

const FAQS = [
  ['How do I know if I qualify for a free government phone?', 'You may qualify for Lifeline through a standard qualifying program or household income at or below 135% of the applicable federal poverty guideline. A free device depends on the provider and is not guaranteed.'],
  ['Can I qualify with SNAP or an EBT card?', 'SNAP participation is a qualifying route. An EBT card alone may not provide the documentation required for official verification.'],
  ['Can I qualify with Medicaid?', 'Yes. Medicaid is a standard federal qualifying program, subject to verification and other Lifeline rules.'],
  ['Does SSI qualify for Lifeline?', 'Yes. Supplemental Security Income (SSI) is a standard qualifying program.'],
  ['Does SSDI automatically qualify me?', 'No. SSDI by itself is not a standard federal qualifying program. Income or another qualifying program may provide a route.'],
  ['Does WIC automatically qualify me?', 'No. WIC alone is not a standard federal qualifying program for Lifeline.'],
  ['Do retirement benefits automatically qualify me?', 'No. Social Security retirement benefits alone are not a standard qualifying program.'],
  ['Can two people at the same address receive Lifeline?', 'Generally only one Lifeline benefit is permitted per economic household. Separate economic households at one address may require a household worksheet.'],
  ['Does your checker guarantee an approval?', 'No. This is an independent, educational screening tool, not an official Lifeline approval.'],
  ['What if my income is above the limit?', 'Review your household definition and whether you receive a qualifying program benefit. Special Tribal rules or survivor support may be relevant in some cases.'],
];

/* ---------- Helpers ---------- */
const money = (v) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(v);

const annualIncome = (v, f) => Number(v) * (f === 'month' ? 12 : 1);

const region = (state) => (state === 'Alaska' ? 'ak' : state === 'Hawaii' ? 'hi' : 'base');

const threshold = (r, n) => {
  const a = LIMITS[r];
  return n <= 8 ? a[n - 1] : a[7] + (n - 8) * a[8];
};

const initialData = {
  state: '',
  programs: [],
  tribal: 'unsure',
  tribalPrograms: [],
  size: 2,
  income: '',
  freq: 'year',
  lifeline: 'unsure',
};

/* ---------- Component ---------- */
export default function CheckEligibility() {
  /* Wizard state */
  const [data, setData] = useState(initialData);
  const [step, setStep] = useState(0);
  const [showResult, setShowResult] = useState(false);

  /* Calculator state */
  const [calcSize, setCalcSize] = useState(2);
  const [calcIncome, setCalcIncome] = useState(24000);
  const [calcRegion, setCalcRegion] = useState('base');
  const [calcFreq, setCalcFreq] = useState('year');

  /* Hero route switch */
  const [route, setRoute] = useState('program');

  /* Provider zip */
  const [providerZip, setProviderZip] = useState('');

  const fadeObserver = useRef(null);

  /* Reveal on scroll */
  useEffect(() => {
    fadeObserver.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('cel-in');
            fadeObserver.current.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll('.cel-fade').forEach((n) => fadeObserver.current.observe(n));
    return () => fadeObserver.current?.disconnect();
  }, []);

  /* ----- Wizard helpers ----- */
  const resetWizard = () => {
    setData(initialData);
    setStep(0);
    setShowResult(false);
  };

  const jumpToStep = (idx) => {
    setShowResult(false);
    setStep(idx);
  };

  const validateStep = () => {
    if (step === 0 && !data.state) {
      alert('Please select your state or territory.');
      return false;
    }
    if (step === 4) {
      const v = data.income;
      if (v !== '' && (!Number.isFinite(Number(v)) || Number(v) < 0)) {
        alert('Enter a valid non-negative income.');
        return false;
      }
    }
    return true;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step === 6) {
      setShowResult(true);
      return;
    }
    setStep(step + 1);
  };

  const back = () => { if (step > 0) setStep(step - 1); };

  /* ----- Result ----- */
  const resultData = useMemo(() => {
    const hasProgram =
      data.programs.length > 0 || (data.tribal === 'yes' && data.tribalPrograms.length > 0);
    const t = threshold(region(data.state), data.size);
    const incomeKnown = data.income !== '';
    const within = incomeKnown && annualIncome(data.income, data.freq) <= t;

    let headline, description;
    if (data.lifeline === 'self' || data.lifeline === 'other') {
      headline = 'Review your existing Lifeline benefit';
      description =
        'Your answers indicate that someone in your household receives Lifeline. The one-benefit-per-economic-household rule may apply. Check whether a provider transfer or separate household worksheet is appropriate before applying again.';
    } else if (hasProgram) {
      headline = 'You may qualify through program participation';
      description =
        'You selected a standard qualifying program or a potentially qualifying Tribal route. Official verification, household rules and other conditions still apply.';
    } else if (within) {
      headline = 'Your income may meet Lifeline guidelines';
      description =
        'Your reported income is at or below the applicable 2026 screening threshold. Official verification and any additional requirements still apply.';
    } else if (!incomeKnown) {
      headline = 'More information may be needed';
      description =
        'No standard qualifying program was selected and no income amount was provided. You can use the separate income calculator or review an official eligibility guide.';
    } else {
      headline = 'No standard qualifying route identified yet';
      description =
        'Your answers do not indicate a standard program route, and your income appears above the selected threshold. Recheck details, special circumstances and official requirements.';
    }

    return {
      headline,
      description,
      threshold: t,
      annual: incomeKnown ? annualIncome(data.income, data.freq) : null,
      incomeKnown,
      within,
    };
  }, [data]);

  /* ----- Calculator ----- */
  const calcResult = useMemo(() => {
    const n = Number(calcSize);
    const income = Number(calcIncome);
    if (!Number.isInteger(n) || n < 1 || n > 30 || !Number.isFinite(income) || income < 0) {
      return { invalid: true };
    }
    const t = threshold(calcRegion, n);
    const a = annualIncome(income, calcFreq);
    return { invalid: false, threshold: t, annual: a, within: a <= t, size: n, region: calcRegion };
  }, [calcSize, calcIncome, calcRegion, calcFreq]);

  /* ----- Toggle helpers ----- */
  const toggleArray = (key, value) => {
    setData((prev) => {
      const arr = prev[key];
      const nextArr = arr.includes(value) ? arr.filter((x) => x !== value) : [...arr, value];
      return { ...prev, [key]: nextArr };
    });
  };
  const setField = (key, value) => setData((prev) => ({ ...prev, [key]: value }));

  /* ----- Render wizard content ----- */
  const renderStepContent = () => {
    if (step === 0) {
      return (
        <>
          <label className="cel-field-label" htmlFor="cel-state-select">State or U.S. territory</label>
          <select
            className="cel-form-control"
            id="cel-state-select"
            value={data.state}
            onChange={(e) => setField('state', e.target.value)}
          >
            <option value="">Select your location</option>
            {STATES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </>
      );
    }

    if (step === 1) {
      return (
        <>
          <div className="cel-choice-grid">
            {PROGRAMS.map((p) => (
              <label key={p} className={`cel-choice${data.programs.includes(p) ? ' cel-selected' : ''}`}>
                <input
                  type="checkbox"
                  checked={data.programs.includes(p)}
                  onChange={() => toggleArray('programs', p)}
                />
                <span>{p}</span>
              </label>
            ))}
          </div>
          <label className="cel-choice" style={{ marginTop: 10 }}>
            <input
              type="checkbox"
              checked={data.programs.length === 0}
              onChange={() => setField('programs', [])}
            />
            <span>None of these / not sure</span>
          </label>
        </>
      );
    }

    if (step === 2) {
      const tribalOptions = [
        ['yes', 'Yes'],
        ['no', 'No'],
        ['unsure', 'Not sure'],
      ];
      return (
        <>
          <div className="cel-choice-grid">
            {tribalOptions.map(([val, label]) => (
              <label key={val} className={`cel-choice${data.tribal === val ? ' cel-selected' : ''}`}>
                <input
                  type="radio"
                  name="cel-tribal"
                  value={val}
                  checked={data.tribal === val}
                  onChange={() => setField('tribal', val)}
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
          {data.tribal === 'yes' && (
            <div style={{ marginTop: 18 }}>
              <label className="cel-field-label">Any of these Tribal programs? (optional)</label>
              <div className="cel-choice-grid">
                {TRIBAL_PROGRAMS.map((tp) => (
                  <label key={tp} className={`cel-choice${data.tribalPrograms.includes(tp) ? ' cel-selected' : ''}`}>
                    <input
                      type="checkbox"
                      checked={data.tribalPrograms.includes(tp)}
                      onChange={() => toggleArray('tribalPrograms', tp)}
                    />
                    <span>{tp}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </>
      );
    }

    if (step === 3) {
      return (
        <>
          <label className="cel-field-label" htmlFor="cel-size-select">Household size</label>
          <select
            className="cel-form-control"
            id="cel-size-select"
            value={data.size}
            onChange={(e) => setField('size', Number(e.target.value))}
          >
            {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? 'person' : 'people'}</option>
            ))}
          </select>
        </>
      );
    }

    if (step === 4) {
      return (
        <div className="cel-two-fields">
          <div>
            <label className="cel-field-label" htmlFor="cel-wiz-income">Gross household income ($)</label>
            <input
              id="cel-wiz-income"
              className="cel-form-control"
              type="number"
              min={0}
              value={data.income}
              placeholder="Optional"
              onChange={(e) => setField('income', e.target.value)}
            />
          </div>
          <div>
            <label className="cel-field-label" htmlFor="cel-wiz-freq">Frequency</label>
            <select
              className="cel-form-control"
              id="cel-wiz-freq"
              value={data.freq}
              onChange={(e) => setField('freq', e.target.value)}
            >
              <option value="year">Annually</option>
              <option value="month">Monthly</option>
            </select>
          </div>
        </div>
      );
    }

    if (step === 5) {
      const opts = [
        ['self', 'Yes, I receive Lifeline'],
        ['other', 'Yes, someone in my household does'],
        ['no', 'No'],
        ['unsure', 'I am not sure'],
      ];
      return (
        <div className="cel-choice-grid">
          {opts.map(([val, label]) => (
            <label key={val} className={`cel-choice${data.lifeline === val ? ' cel-selected' : ''}`}>
              <input
                type="radio"
                name="cel-lifeline"
                value={val}
                checked={data.lifeline === val}
                onChange={() => setField('lifeline', val)}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
      );
    }

    if (step === 6) {
      return (
        <div className="cel-result-box">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, fontSize: 13 }}>
            <div><strong>Location</strong><br />{data.state || '—'}</div>
            <div><strong>Household</strong><br />{data.size} person(s)</div>
            <div><strong>Programs</strong><br />{data.programs.join(', ') || 'None selected'}</div>
            <div><strong>Tribal lands</strong><br />{data.tribal}</div>
            <div><strong>Annual income</strong><br />{data.income === '' ? 'Not provided' : money(annualIncome(data.income, data.freq))}</div>
            <div><strong>Existing Lifeline</strong><br />{data.lifeline}</div>
          </div>
        </div>
      );
    }

    return null;
  };

  /* ----- Render ----- */
  return (
    <div className="cel-body">
      <main>
        {/* ===== HERO ===== */}
        <section className="cel-hero-v3">
          <div className="cel-container">
            <div className="cel-elig-crumb">
              HOME <span>/</span> LIFELINE <span>/</span> CHECK ELIGIBILITY
            </div>
            <div className="cel-elig-hero-main">
              <div className="cel-elig-copy">
                <div className="cel-elig-eyebrow">
                  <span className="cel-elig-live-dot" /> YOUR LIFELINE STARTING POINT{' '}
                  <span className="cel-elig-eyebrow-line" /> 2026 GUIDE
                </div>
                <h1>A clearer way to <em>check if you may qualify.</em></h1>
                <p className="cel-elig-intro">
                  Explore Lifeline eligibility in a few simple steps. See whether a qualifying benefit or your
                  household income may meet the rules—then learn what to do next.
                </p>
                <div className="cel-elig-actions">
                  <a className="cel-elig-primary" href="#cel-checker">Start My Free Check <span>↗</span></a>
                  <a className="cel-elig-secondary" href="#cel-income">View 2026 Income Limits <span>↗</span></a>
                </div>
                <div className="cel-elig-trust">
                  <span><b>✓</b> No account required</span>
                  <span><b>✓</b> No SSN or EBT PIN</span>
                  <span><b>✓</b> Informational results</span>
                </div>
              </div>

              <div className="cel-elig-stage">
                <div className="cel-elig-stage-top">
                  <span className="cel-elig-smallmark">FP</span>
                  <span>YOUR ELIGIBILITY JOURNEY</span>
                  <span className="cel-elig-stage-index">01—03</span>
                </div>
                <div className="cel-elig-journey" aria-label="Eligibility process">
                  <div className="cel-elig-journey-row">
                    <div className="cel-elig-journey-num">01</div>
                    <div><strong>Choose your route</strong><span>Benefits program or household income</span></div>
                    <div className="cel-elig-done">✓</div>
                  </div>
                  <div className="cel-elig-journey-row cel-current">
                    <div className="cel-elig-journey-num">02</div>
                    <div><strong>Answer simple questions</strong><span>State, program and household details</span></div>
                    <div className="cel-elig-pulse" />
                  </div>
                  <div className="cel-elig-journey-row">
                    <div className="cel-elig-journey-num">03</div>
                    <div><strong>Know what comes next</strong><span>Documents and official resources</span></div>
                    <div className="cel-elig-arrow">↗</div>
                  </div>
                </div>
                <div className="cel-elig-stage-footer">
                  <span>PRIVATE, INFORMED, SIMPLE</span>
                  <div>
                    <span className="cel-elig-stacked-dot" />
                    <span className="cel-elig-stacked-dot" />
                    <span className="cel-elig-stacked-dot" />
                  </div>
                </div>
                <div className="cel-elig-side-stamp">START WITH CLARITY <span>✦</span></div>
              </div>
            </div>

            <div className="cel-elig-pathway">
              <div className="cel-elig-pathway-label">
                <span className="cel-elig-pathway-icon">↗</span>
                <div>
                  <strong>Which way would you like to begin?</strong>
                  <small>Choose a starting point—both lead to helpful next steps.</small>
                </div>
              </div>
              <div className="cel-elig-pathway-choice" role="group" aria-label="Choose eligibility route">
                <button
                  type="button"
                  className={`cel-elig-route-btn${route === 'program' ? ' cel-selected' : ''}`}
                  aria-pressed={route === 'program'}
                  onClick={() => setRoute('program')}
                >
                  <span className="cel-elig-route-icon">▦</span>
                  <span>Through a benefits program<small>SNAP, Medicaid, SSI &amp; more</small></span>
                  <span className="cel-elig-chevron">↗</span>
                </button>
                <button
                  type="button"
                  className={`cel-elig-route-btn${route === 'income' ? ' cel-selected' : ''}`}
                  aria-pressed={route === 'income'}
                  onClick={() => setRoute('income')}
                >
                  <span className="cel-elig-route-icon">◔</span>
                  <span>Through household income<small>Compare the 2026 guidelines</small></span>
                  <span className="cel-elig-chevron">↗</span>
                </button>
              </div>
              <a
                className="cel-elig-route-go"
                href={route === 'program' ? '#cel-checker' : '#cel-income'}
                onClick={() => {
                  if (route === 'program') jumpToStep(1);
                }}
              >
                {route === 'program' ? 'Start Program Check' : 'Open Income Calculator'} <span>→</span>
              </a>
            </div>

            <p className="cel-elig-disclaimer">
              <span>ⓘ</span> Independent informational website. The Lifeline program provides a service benefit; a free
              phone and official approval are not guaranteed.
            </p>
          </div>
        </section>

        {/* ===== NOTICE STRIP ===== */}
        <div className="cel-notice-strip">
          <div className="cel-container">
            <span style={{ fontSize: 19 }}>ⓘ</span>
            <span>
              <strong>Independent educational checker:</strong> Lifeline is a federal phone/internet service discount.
              A free phone is not guaranteed, and only the official eligibility process can approve an application.
            </span>
          </div>
        </div>

        {/* ===== ROUTES ===== */}
        <section className="cel-section">
          <div className="cel-container cel-fade">
            <div className="cel-section-heading">
              <div>
                <div className="cel-micro">01 / TWO WAYS TO CHECK</div>
                <h2>Two paths. <span className="cel-blue">One clearer answer.</span></h2>
              </div>
              <p>You generally need one qualifying route. Choose what you already know, or complete the full guided check.</p>
            </div>
            <div className="cel-routes">
              <article className="cel-route">
                <span className="cel-num">01</span>
                <div className="cel-ico">▣</div>
                <h3>Qualify through a program</h3>
                <p>
                  If you or an eligible household member participates in SNAP, Medicaid, SSI, federal public housing
                  assistance, or Veterans/Survivors Pension, you may qualify.
                </p>
                <a href="#cel-checker" onClick={() => jumpToStep(1)}>Check qualifying programs →</a>
              </article>
              <article className="cel-route">
                <span className="cel-num">02</span>
                <div className="cel-ico">◷</div>
                <h3>Qualify through your income</h3>
                <p>
                  Your household income may qualify if it is at or below 135% of the applicable Federal Poverty
                  Guidelines. Alaska and Hawaii have different limits.
                </p>
                <a href="#cel-income">Check income guidelines →</a>
              </article>
            </div>
          </div>
        </section>

        {/* ===== CHECKER WIZARD ===== */}
        <section className="cel-checker-wrap" id="cel-checker">
          <div className="cel-container">
            <div className="cel-center cel-fade" style={{ marginBottom: 32 }}>
              <div className="cel-micro">02 / INTERACTIVE ELIGIBILITY CHECK</div>
              <h2>Let&apos;s find out <span className="cel-blue">what&apos;s worth checking.</span></h2>
              <p>This seven-step check is informational. You can go back and change any answer.</p>
            </div>

            <div className="cel-wizard">
              <aside className="cel-wizard-side">
                <div className="cel-micro">YOUR LIFELINE GUIDE</div>
                <h3 style={{ color: '#ffffff' }}>Simple questions.<br />Useful next steps.</h3>
                <p>We only ask what is needed for an initial assessment. Nothing here is sent to a government agency.</p>
                <div className="cel-steps-mini">
                  {STEPS.map((label, i) => (
                    <span
                      key={label}
                      className={i === step ? 'cel-current' : i < step ? 'cel-done' : ''}
                    >
                      <i>{i < step ? '✓' : i + 1}</i>
                      {label}
                    </span>
                  ))}
                </div>
              </aside>

              <div className="cel-wizard-main">
                {showResult ? (
                  <>
                    <div className="cel-wizard-top">
                      <span className="cel-micro">YOUR INFORMATIONAL RESULT</span>
                      <small>Screening complete</small>
                    </div>
                    <div className="cel-result-box" style={{ marginTop: 24 }}>
                      <div className="cel-micro">PRELIMINARY ASSESSMENT · NOT AN APPROVAL</div>
                      <h3 style={{ margin: '12px 0' }}>{resultData.headline}</h3>
                      <p>{resultData.description}</p>
                      <div className="cel-metrics">
                        <div className="cel-metric">
                          2026 income threshold
                          <strong>{money(resultData.threshold)}</strong>
                        </div>
                        <div className="cel-metric">
                          Your annual income
                          <strong>{resultData.incomeKnown ? money(resultData.annual) : 'Not given'}</strong>
                        </div>
                      </div>
                      <p>
                        Official eligibility decisions are made through the authorized Lifeline process. A free device
                        is not guaranteed.
                      </p>
                      <div className="cel-result-links">
                        <a className="cel-btn" href="https://www.lifelinesupport.org/" target="_blank" rel="noopener noreferrer">
                          Official Lifeline site ↗
                        </a>
                        <a className="cel-btn cel-light" href="https://cnm.universalservice.org/" target="_blank" rel="noopener noreferrer">
                          Find a provider ↗
                        </a>
                        <a className="cel-btn cel-outline" href="#cel-documents">Prepare documents ↓</a>
                      </div>
                    </div>
                    <div className="cel-wizard-bottom">
                      <button type="button" className="cel-btn cel-outline" onClick={resetWizard}>← Back</button>
                      <button type="button" className="cel-btn" onClick={resetWizard}>Start Over ↺</button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="cel-wizard-top">
                      <span className="cel-micro">STEP {String(step + 1).padStart(2, '0')} / 07</span>
                      <small>{Math.round(((step + 1) / 7) * 100)}% complete</small>
                    </div>
                    <div
                      style={{
                        height: 7,
                        background: '#e8eef9',
                        borderRadius: 30,
                        overflow: 'hidden',
                        margin: '15px 0 20px',
                      }}
                    >
                      <i
                        style={{
                          display: 'block',
                          height: '100%',
                          background: 'linear-gradient(90deg,#1f65f3,#61d8f7)',
                          width: `${((step + 1) / 7) * 100}%`,
                          borderRadius: 30,
                          transition: 'width .25s',
                        }}
                      />
                    </div>
                    <h3>{TITLES[step]}</h3>
                    <p className="cel-field-note">{DESCRIPTIONS[step]}</p>
                    {renderStepContent()}
                    <div className="cel-inline-note">
                      This checker does not collect identity documents or make official eligibility decisions.
                    </div>
                    <div className="cel-wizard-bottom">
                      <button
                        type="button"
                        className="cel-btn cel-outline"
                        onClick={back}
                        style={{ visibility: step === 0 ? 'hidden' : 'visible' }}
                      >
                        ← Back
                      </button>
                      <button type="button" className="cel-btn" onClick={next}>
                        {step === 6 ? 'See My Results →' : 'Continue →'}
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ===== INCOME CALCULATOR ===== */}
        <section className="cel-section" id="cel-income">
          <div className="cel-container">
            <div className="cel-section-heading cel-fade">
              <div>
                <div className="cel-micro">03 / 2026 INCOME CALCULATOR</div>
                <h2>Know your <span className="cel-blue">income threshold.</span></h2>
              </div>
              <p>
                Check the 2026 Lifeline income limit using your location and household size. This is a threshold
                comparison, not a full eligibility determination.
              </p>
            </div>

            <div className="cel-calculator-grid cel-fade">
              <div className="cel-calc-panel">
                <div className="cel-micro" style={{ color: '#67d5ff' }}>INCOME CHECKER</div>
                <h3 style={{ fontSize: 26, margin: '10px 0' }}>Check income eligibility</h3>
                <label className="cel-field-label" htmlFor="cel-calc-region">Your location</label>
                <select
                  className="cel-form-control"
                  id="cel-calc-region"
                  value={calcRegion}
                  onChange={(e) => setCalcRegion(e.target.value)}
                >
                  <option value="base">48 states, DC &amp; territories</option>
                  <option value="ak">Alaska</option>
                  <option value="hi">Hawaii</option>
                </select>
                <div className="cel-two-fields">
                  <div>
                    <label className="cel-field-label" htmlFor="cel-calc-size">Household size</label>
                    <input
                      className="cel-form-control"
                      id="cel-calc-size"
                      min={1}
                      max={30}
                      type="number"
                      value={calcSize}
                      onChange={(e) => setCalcSize(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="cel-field-label" htmlFor="cel-calc-freq">Income frequency</label>
                    <select
                      className="cel-form-control"
                      id="cel-calc-freq"
                      value={calcFreq}
                      onChange={(e) => setCalcFreq(e.target.value)}
                    >
                      <option value="year">Annual</option>
                      <option value="month">Monthly</option>
                    </select>
                  </div>
                </div>
                <label className="cel-field-label" htmlFor="cel-calc-income">Gross household income ($)</label>
                <input
                  className="cel-form-control"
                  id="cel-calc-income"
                  min={0}
                  type="number"
                  placeholder="e.g. 24000"
                  value={calcIncome}
                  onChange={(e) => setCalcIncome(e.target.value)}
                />
                <p style={{ fontSize: 11, marginTop: 16 }}>
                  Based on 135% of 2026 Federal Poverty Guidelines. Official verification is required.
                </p>
              </div>

              <div className="cel-calc-result">
                <div className="cel-micro">YOUR 2026 INCOME LIMIT</div>
                <div className="cel-big">
                  {calcResult.invalid ? '—' : money(calcResult.threshold)}
                </div>
                <p>
                  {calcResult.invalid
                    ? 'Enter a valid household size and income.'
                    : `For a ${calcResult.size}-person household in ${
                        calcResult.region === 'ak'
                          ? 'Alaska'
                          : calcResult.region === 'hi'
                          ? 'Hawaii'
                          : '48 states, DC and territories'
                      }.`}
                </p>
                <div className="cel-comparison">
                  <span
                    style={{
                      width: calcResult.invalid ? '0' : `${Math.min(100, (calcResult.annual / calcResult.threshold) * 100)}%`,
                    }}
                  />
                </div>
                <strong
                  style={{
                    fontSize: 18,
                    color: calcResult.invalid ? 'var(--cel-ink)' : calcResult.within ? '#007b7b' : '#a35b13',
                  }}
                >
                  {calcResult.invalid
                    ? 'Calculating...'
                    : calcResult.within
                    ? 'Your income may meet the guideline'
                    : 'Your income is above this guideline'}
                </strong>
                <p style={{ fontSize: 13, marginTop: 10 }}>
                  {calcResult.invalid
                    ? ''
                    : `Estimated annual income: ${money(calcResult.annual)} · ${money(
                        Math.abs(calcResult.threshold - calcResult.annual)
                      )} ${calcResult.within ? 'below or equal to' : 'above'} the threshold. This is not official eligibility verification.`}
                </p>
                <a
                  href="https://www.usac.org/lifeline/consumer-eligibility/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cel-btn cel-light"
                  style={{ alignSelf: 'flex-start' }}
                >
                  View official USAC guidelines ↗
                </a>
              </div>
            </div>

            <div className="cel-table-wrap cel-fade">
              <table>
                <thead>
                  <tr>
                    <th>Household size</th>
                    <th>48 states, DC &amp; territories</th>
                    <th>Alaska</th>
                    <th>Hawaii</th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 8 }, (_, i) => (
                    <tr key={i}>
                      <td>{i + 1}</td>
                      <td>{money(LIMITS.base[i])}</td>
                      <td>{money(LIMITS.ak[i])}</td>
                      <td>{money(LIMITS.hi[i])}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ fontSize: 11, marginTop: 12 }}>
              Source:{' '}
              <a
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#1765df', textDecoration: 'underline' }}
                href="https://www.usac.org/lifeline/consumer-eligibility/"
              >
                USAC Lifeline consumer eligibility, 2026
              </a>
              . For households with more than 8 members, add the published amount for each additional person.
            </p>
          </div>
        </section>

        {/* ===== DOCUMENTS ===== */}
        <section className="cel-section cel-alt" id="cel-documents">
          <div className="cel-container cel-document-layout">
            <div className="cel-document-intro cel-fade">
              <div className="cel-micro">04 / PREPARE YOUR DOCUMENTS</div>
              <h2>Get ready.<br /><span className="cel-blue">Without the guesswork.</span></h2>
              <p>
                Official verification may ask for documentation if automated checks cannot confirm your information.
                Prepare only what the official process requires.
              </p>
              <a
                className="cel-btn cel-dark"
                href="https://www.lifelinesupport.org/supporting-documents/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Official supporting documents ↗
              </a>
            </div>
            <div className="cel-doc-list cel-fade">
              <article className="cel-doc">
                <div className="cel-doc-ico">▣</div>
                <div>
                  <strong>Proof of qualifying program</strong>
                  <p>For example, an official SNAP, Medicaid, SSI, FPHA, or eligible Veterans/Survivors Pension notice showing required details.</p>
                </div>
              </article>
              <article className="cel-doc">
                <div className="cel-doc-ico">◫</div>
                <div>
                  <strong>Proof of household income</strong>
                  <p>Tax return, income statement, recent pay documentation, or other approved income records—when requested.</p>
                </div>
              </article>
              <article className="cel-doc">
                <div className="cel-doc-ico">⌂</div>
                <div>
                  <strong>Address and identity verification</strong>
                  <p>The official application process may require verification of your identity or residential address.</p>
                </div>
              </article>
              <article className="cel-doc">
                <div className="cel-doc-ico">♧</div>
                <div>
                  <strong>Special household verification</strong>
                  <p>Household worksheets or Tribal-program documentation may apply in specific situations.</p>
                </div>
              </article>
              <div className="cel-inline-note">
                Do not upload Social Security cards, ID documents, EBT numbers or benefit letters to FreePhoneWirelessZone.
              </div>
            </div>
          </div>
        </section>

        {/* ===== PROVIDERS ===== */}
        <section className="cel-section" id="cel-providers">
          <div className="cel-container">
            <div className="cel-provider-cta cel-fade">
              <div>
                <div className="cel-micro">05 / YOUR NEXT STEP</div>
                <h2>Find a Lifeline provider <span className="cel-blue">near you.</span></h2>
                <p>
                  Service, coverage, phone models and device offers depend on the provider and your location. Use the
                  official provider directory to confirm what&apos;s available.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 9 }}>
                  <span className="cel-pill" style={{ background: '#e6f4ff', color: '#0864d3', borderRadius: 50, fontSize: 10, padding: '5px 10px', fontWeight: 800 }}>Coverage</span>
                  <span className="cel-pill" style={{ background: '#e6f4ff', color: '#0864d3', borderRadius: 50, fontSize: 10, padding: '5px 10px', fontWeight: 800 }}>Phone options</span>
                  <span className="cel-pill" style={{ background: '#e6f4ff', color: '#0864d3', borderRadius: 50, fontSize: 10, padding: '5px 10px', fontWeight: 800 }}>Plan details</span>
                  <span className="cel-pill" style={{ background: '#e6f4ff', color: '#0864d3', borderRadius: 50, fontSize: 10, padding: '5px 10px', fontWeight: 800 }}>Fees</span>
                </div>
              </div>
              <div className="cel-provider-card">
                <div className="cel-micro">FIND OFFICIAL PROVIDERS</div>
                <h3>Start with your ZIP code</h3>
                <label className="cel-field-label" htmlFor="cel-provider-zip">ZIP code (optional)</label>
                <input
                  id="cel-provider-zip"
                  className="cel-form-control"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  placeholder="e.g. 10001"
                  value={providerZip}
                  onChange={(e) => setProviderZip(e.target.value)}
                />
                <p style={{ fontSize: 11, margin: '10px 0' }}>
                  Use USAC&apos;s official lookup to confirm participating providers. This demo does not check live
                  coverage.
                </p>
                <a
                  className="cel-btn"
                  href="https://cnm.universalservice.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Official Provider Finder ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ===== SAFETY ===== */}
        <section className="cel-section cel-alt">
          <div className="cel-container">
            <div className="cel-center cel-fade" style={{ marginBottom: 35 }}>
              <div className="cel-micro">06 / IMPORTANT LIFELINE RULES</div>
              <h2>Four things to <span className="cel-blue">know first.</span></h2>
            </div>
            <div className="cel-safety-row cel-fade">
              <article className="cel-safety">
                <div style={{ fontSize: 26 }}>①</div>
                <h3>One benefit per household</h3>
                <p>Generally, one Lifeline benefit is allowed per economic household.</p>
              </article>
              <article className="cel-safety">
                <div style={{ fontSize: 26 }}>②</div>
                <h3>Official verification</h3>
                <p>Only the authorized eligibility process can determine qualification.</p>
              </article>
              <article className="cel-safety">
                <div style={{ fontSize: 26 }}>③</div>
                <h3>Devices aren&apos;t guaranteed</h3>
                <p>Lifeline discounts qualifying service; device promotions are provider-specific.</p>
              </article>
              <article className="cel-safety">
                <div style={{ fontSize: 26 }}>④</div>
                <h3>Location matters</h3>
                <p>Provider availability, coverage and plans can differ by ZIP code.</p>
              </article>
            </div>
          </div>
        </section>

        {/* ===== SPECIAL ===== */}
        <section className="cel-section">
          <div className="cel-container">
            <div className="cel-section-heading cel-fade">
              <div>
                <div className="cel-micro">07 / SPECIAL CIRCUMSTANCES</div>
                <h2>Not everyone&apos;s situation <span className="cel-blue">is the same.</span></h2>
              </div>
              <p>
                Additional pathways and exceptions may require more detailed guidance than a short screening
                questionnaire.
              </p>
            </div>
            <div className="cel-special cel-fade">
              <article>
                <b>01 ↗</b>
                <h3>Tribal lands</h3>
                <p>Special Tribal qualifying programs and enhanced Lifeline assistance may apply.</p>
                <a href="https://www.usac.org/lifeline/consumer-eligibility/" target="_blank" rel="noopener noreferrer" className="cel-blue">Explore Tribal eligibility →</a>
              </article>
              <article>
                <b>02 ↗</b>
                <h3>Survivor support</h3>
                <p>Some eligible survivors may qualify for temporary emergency Lifeline support under the Safe Connections Act.</p>
                <a href="https://www.usac.org/lifeline/consumer-eligibility/" target="_blank" rel="noopener noreferrer" className="cel-blue">Learn about special eligibility →</a>
              </article>
              <article>
                <b>03 ↗</b>
                <h3>Shared address</h3>
                <p>People living at the same address may be separate economic households under Lifeline rules.</p>
                <a href="https://www.lifelinesupport.org/" target="_blank" rel="noopener noreferrer" className="cel-blue">Understand household rules →</a>
              </article>
            </div>
          </div>
        </section>

        {/* ===== FAQ ===== */}
        <section className="cel-section cel-alt" id="cel-faq">
          <div className="cel-container cel-faq-layout">
            <div className="cel-faq-left cel-fade">
              <div className="cel-micro" style={{ color: '#5dd8ff' }}>08 / COMMON QUESTIONS</div>
              <h2 style={{ fontSize: 33, margin: '15px 0',color: '#ffffff'  }}>Questions before you apply?</h2>
              <p>
                Find quick, clear answers about qualifying programs, income rules, and official Lifeline approval.
              </p>
              <a className="cel-btn cel-white" href="#cel-checker">Check your eligibility ↗</a>
            </div>
            <div className="cel-faq-right cel-fade">
              {FAQS.map(([q, a], i) => (
                <details key={q} open={i === 0}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ===== FINAL CTA ===== */}
        <section className="cel-final-cta">
          <div className="cel-container cel-fade">
            <div className="cel-micro" style={{ color: '#7ce8ff' }}>READY WHEN YOU ARE</div>
            <h2  style={{ color: '#ffffff' }}>Take the next step <span style={{ color: '#72daff' }}>with more confidence.</span></h2>
            <p>
              Check your answers, understand your options, and use the official Lifeline process when you&apos;re ready.
            </p>
            <a className="cel-btn cel-white" href="#cel-checker">Start My Eligibility Check →</a>
            <p style={{ fontSize: 11, margin: '18px 0 0' }}>
              Free to use · Independent educational guidance · Approval not guaranteed
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}