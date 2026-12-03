'use client';

import { useState } from 'react';

const statesData = [
  { name: 'Texas State', desc: 'Texas State full guide for Lifeline free phone & wireless programs.', details: 'Texas offers access to Lifeline service providers including AirTalk Wireless and TruConnect. Qualifying low-income families, SNAP recipients, and Medicaid participants can apply online with proof of income or benefits.' },
  { name: 'California State', desc: 'California State step-by-step guide with California LifeLine specifics.', details: 'California LifeLine provides enhanced state subsidies alongside federal Lifeline benefits. Many residents qualify through CalFresh, Medi-Cal, or household income thresholds.' },
  { name: 'Florida State', desc: 'Florida State comprehensive guide for free phones and discounts.', details: 'Florida residents participating in Medicaid, Supplemental Nutrition Assistance Program (SNAP), or Federal Public Housing Assistance can enroll through participating carriers.' },
  { name: 'New York State', desc: 'New York State complete guide for low-income connectivity.', details: 'New York offers robust support through multiple Lifeline wireless operators. Learn the documentation requirements and turnaround times.' },
  { name: 'Ohio State', desc: 'Ohio State Specific information and authorized local providers.', details: 'Ohio households can verify eligibility through the National Verifier system and connect with approved Lifeline companies.' },
  { name: 'Georgia State', desc: 'Georgia State Guide to apply online easily.', details: 'Georgia residents qualify through federal assistance programs or income verification. Delivery typically takes 3 to 5 business days upon approval.' },
  { name: 'Pennsylvania State', desc: 'Complete steps for Pennsylvania residents.', details: 'Pennsylvania Lifeline assistance details, eligibility criteria under state and federal poverty guidelines, and carrier recommendations.' },
  { name: 'Illinois State', desc: 'Illinois State Guide and program enrollment steps.', details: 'Illinois Lifeline connectivity options, device options, and annual recertification guidance.' },
];

export default function StateHelpSection({ onOpenGuide }) {
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const [searchFilter, setSearchFilter] = useState('');

  const filteredStates = statesData
    .map((s, idx) => ({ ...s, originalIndex: idx }))
    .filter((s) => s.name.toLowerCase().includes(searchFilter.trim().toLowerCase()));

  const currentState = statesData[selectedStateIndex];

  return (
    <section className="section soft" id="states">
      <div className="wrap states-layout">
        <div className="reveal">
          <span className="eyebrow">State resources</span>
          <h2>Lifeline Application Help by State</h2>
          <p className="sub">The basic rules of the lifeline program includes:</p>
          <p style={{ marginTop: '15px', color: '#556e8b', fontSize: '15px' }}>
            You have to prove your eligibility as per official eligibility criteria with relevant documents.
          </p>
          <p style={{ marginTop: '12px', color: '#556e8b', fontSize: '15px' }}>
            USAC will recertify your eligibility every annually for the benefits. If they won’t confirm your eligibility then they will email and mail you and you have to connect with them and prove that you are still eligible within 60 days or you will lose all the benefits.
          </p>
          <p style={{ marginTop: '12px', color: '#556e8b', fontSize: '15px' }}>
            It is important for you to keep in mind that the device availability will vary by state. And you have to select the state and apply accordingly.
          </p>
        </div>

        <div className="reveal">
          <label htmlFor="stateSearch" className="eyebrow">
            Choose a state
          </label>
          <input
            className="search-input"
            id="stateSearch"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder="Search state name, e.g. Texas or California..."
            autoComplete="off"
          />

          <div className="state-list" id="stateList">
            {filteredStates.map((state) => {
              const isSelected = selectedStateIndex === state.originalIndex;
              return (
                <button
                  key={state.originalIndex}
                  type="button"
                  className={`state-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => setSelectedStateIndex(state.originalIndex)}
                >
                  {state.name}
                </button>
              );
            })}
          </div>

          <div className="state-detail">
            <div>
              <span className="eyebrow" style={{ color: '#a6c9ff' }}>
                Selected state
              </span>
              <h3 id="stateTitle">{currentState.name}</h3>
              <p id="stateDescription">{currentState.desc}</p>
            </div>

            <button
              type="button"
              className="btn btn-outline"
              style={{ alignSelf: 'flex-start', background: '#ffffff', color: '#142b4c', fontWeight: 800 }}
              onClick={() => onOpenGuide && onOpenGuide(currentState)}
            >
              View guide ↗
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
