'use client';

export default function StateGuideModal({ stateInfo, onClose }) {
  if (!stateInfo) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
        >
          ✕
        </button>

        <span className="eyebrow">State Application Guide</span>
        <h2 style={{ fontSize: '28px', margin: '8px 0 16px' }}>{stateInfo.name} Lifeline Program</h2>

        <p style={{ color: '#556d87', fontSize: '15px', lineHeight: 1.8, marginBottom: '20px' }}>
          {stateInfo.details || stateInfo.desc}
        </p>

        <h3 style={{ fontSize: '18px', marginBottom: '10px' }}>What you will need in {stateInfo.name}:</h3>
        <ul style={{ paddingLeft: '20px', color: '#4b6480', fontSize: '14.5px', lineHeight: 1.8 }}>
          <li>Proof of Identity (State ID, Driver’s License, or Passport)</li>
          <li>Proof of Program Participation (Medicaid, SNAP, SSI, or Federal Housing)</li>
          <li>Proof of Household Income (Paystubs, Tax Return, or W-2)</li>
          <li>Proof of Residential Address in {stateInfo.name}</li>
        </ul>

        <div style={{ marginTop: '28px', display: 'flex', gap: '12px' }}>
          <a className="btn btn-blue" href="#steps" onClick={onClose}>
            Proceed to Application Steps ↗
          </a>
          <button type="button" className="btn btn-outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
