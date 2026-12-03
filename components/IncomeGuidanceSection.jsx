'use client';

import { useState } from 'react';

const regions = [
  { id: 'mainland', label: '48 states, D.C. & territories', shortName: '48 States & D.C.' },
  { id: 'alaska', label: 'Alaska', shortName: 'Alaska' },
  { id: 'hawaii', label: 'Hawaii', shortName: 'Hawaii' },
];

const incomeTableData = [
  { size: 1, label: '1 person', mainland: 21546, alaska: 26933, hawaii: 24786 },
  { size: 2, label: '2 people', mainland: 29214, alaska: 36518, hawaii: 33602 },
  { size: 3, label: '3 people', mainland: 36882, alaska: 46103, hawaii: 42417 },
  { size: 4, label: '4 people', mainland: 44550, alaska: 55688, hawaii: 51233 },
  { size: 5, label: '5 people', mainland: 52218, alaska: 65273, hawaii: 60048 },
  { size: 6, label: '6 people', mainland: 59886, alaska: 74858, hawaii: 68864 },
  { size: 7, label: '7 people', mainland: 67554, alaska: 84443, hawaii: 77679 },
  { size: 8, label: '8 people', mainland: 75222, alaska: 94028, hawaii: 86495 },
];

export default function IncomeGuidanceSection() {
  const [selectedRegion, setSelectedRegion] = useState('hawaii'); // 'mainland' | 'alaska' | 'hawaii'
  const [householdSize, setHouseholdSize] = useState(8);

  const activeRow = incomeTableData.find((r) => r.size === householdSize) || incomeTableData[7];
  const maxIncome = activeRow[selectedRegion];
  const activeRegionObj = regions.find((r) => r.id === selectedRegion) || regions[2];

  const handleDecrease = () => {
    setHouseholdSize((prev) => Math.max(1, prev - 1));
  };

  const handleIncrease = () => {
    setHouseholdSize((prev) => Math.min(8, prev + 1));
  };

  return (
    <section className="section soft" id="income-guidance">
      <div className="wrap">
        {/* Top Header Row with Year Badge */}
        <div className="income-header-row reveal">
          <div>
            <div className="income-eyebrow">
              <span className="income-eyebrow-line" />
              <span>INCOME GUIDANCE</span>
            </div>

            <h2 className="income-main-title">
              Lifeline income limits<br />for your household.
            </h2>

            <p className="income-main-sub">
              Find the maximum annual household income for your area.<br />
              Select your region and household size to see the relevant limit.
            </p>
          </div>

          <div className="income-year-badge">
            <strong>2026</strong>
            <span>Income guidelines</span>
          </div>
        </div>

        {/* Interactive Calculator Box */}
        <div className="income-calc-card reveal">
          {/* Left Form Controls */}
          <div className="income-calc-left">
            <h3 className="income-calc-title">Find your household’s income limit</h3>

            <div className="income-calc-fields">
              {/* Region Select */}
              <div className="income-field-group">
                <label htmlFor="incomeRegionSelect">Where do you live?</label>
                <div className="income-select-wrap">
                  <select
                    id="incomeRegionSelect"
                    value={selectedRegion}
                    onChange={(e) => setSelectedRegion(e.target.value)}
                    className="income-select"
                  >
                    {regions.map((reg) => (
                      <option key={reg.id} value={reg.id}>
                        {reg.label}
                      </option>
                    ))}
                  </select>
                  <span className="income-select-arrow" aria-hidden="true">
                    ⌄
                  </span>
                </div>
              </div>

              {/* Household Size Counter */}
              <div className="income-field-group income-size-group">
                <label htmlFor="householdSizeBtn">Household size</label>
                <div className="income-counter-ctrl">
                  <button
                    type="button"
                    className="income-btn-step"
                    onClick={handleDecrease}
                    aria-label="Decrease household size"
                  >
                    −
                  </button>
                  <span className="income-step-val" id="householdSizeBtn">{householdSize}</span>
                  <button
                    type="button"
                    className="income-btn-step"
                    onClick={handleIncrease}
                    aria-label="Increase household size"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Navy Result Card */}
          <div className="income-calc-navy">
            <span className="income-navy-label">MAXIMUM YEARLY HOUSEHOLD INCOME</span>
            <strong className="income-navy-figure">${maxIncome.toLocaleString()}</strong>
            <span className="income-navy-detail">
              {householdSize} {householdSize === 1 ? 'person' : 'people'} · {activeRegionObj.shortName}
            </span>
          </div>
        </div>

        {/* Table Header Bar */}
        <div className="income-table-meta-bar reveal">
          <span className="income-meta-title">2026 annual income limits</span>
          <span className="income-meta-guideline">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>At or below 135% of federal poverty guidelines</span>
          </span>
        </div>

        {/* Exact Income Table */}
        <div className="income-table-container reveal">
          <table className="income-exact-table">
            <thead>
              <tr>
                <th className="th-size">Household size</th>
                <th
                  className={`th-region ${selectedRegion === 'mainland' ? 'th-active' : ''}`}
                  onClick={() => setSelectedRegion('mainland')}
                  style={{ cursor: 'pointer' }}
                >
                  48 states, D.C.<br />&amp; territories
                </th>
                <th
                  className={`th-region ${selectedRegion === 'alaska' ? 'th-active' : ''}`}
                  onClick={() => setSelectedRegion('alaska')}
                  style={{ cursor: 'pointer' }}
                >
                  Alaska
                </th>
                <th
                  className={`th-region ${selectedRegion === 'hawaii' ? 'th-active' : ''}`}
                  onClick={() => setSelectedRegion('hawaii')}
                  style={{ cursor: 'pointer' }}
                >
                  Hawaii
                </th>
              </tr>
            </thead>
            <tbody>
              {incomeTableData.map((row) => {
                const isSelectedRow = row.size === householdSize;
                return (
                  <tr
                    key={row.size}
                    className={`income-tr ${isSelectedRow ? 'row-selected' : ''}`}
                    onClick={() => setHouseholdSize(row.size)}
                    style={{ cursor: 'pointer' }}
                  >
                    <td className="td-size">{row.label}</td>
                    <td className={`td-val ${selectedRegion === 'mainland' ? 'val-highlight' : ''}`}>
                      ${row.mainland.toLocaleString()}
                    </td>
                    <td className={`td-val ${selectedRegion === 'alaska' ? 'val-highlight' : ''}`}>
                      ${row.alaska.toLocaleString()}
                    </td>
                    <td className={`td-val ${selectedRegion === 'hawaii' ? 'val-highlight' : ''}`}>
                      ${row.hawaii.toLocaleString()}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
