'use client';

const providers = [
  {
    name: 'AirTalk Wireless',
    desc: 'This brand is known for offering a wide range of products of different brands like Apple, Samsung, Motorola, and Google.',
  },
  {
    name: 'Assurance Wireless',
    desc: 'The provider is approved by the FCC, a legitimate provider that offers multiple discounted services like free data plans, text and calls minutes, and android phone.',
  },
  {
    name: 'TruConnect',
    desc: 'It is also a provider which offers free plans like free calling, data and text that too with international calling in the states they are offering the services.',
  },
  {
    name: 'Cintex Wireless',
    desc: 'This provider offers free 4G/5G smartphones and services like free data, text, and calling. This provider offers mobile phones of different brands (based on availability) like Apple, Google and Samsung.',
  },
  {
    name: 'Q Link Wireless',
    desc: 'Apart from mobile phones and services this brand also offers free tablets but specifically for Medicaid, SNAP, and SSI.',
  },
  {
    name: 'Easy Wireless',
    desc: 'Easy Wireless offers free phones and services including pell grant recipients. They provide a SIM, data upto 5GB, with free text and calling minutes.',
  },
  {
    name: 'StandUp Wireless',
    desc: 'This provider offers free SIM card with 5G accessibility and in some cases they also provide a smartphone with just basic features.',
  },
  {
    name: 'Safelink',
    desc: 'If you are enrolled in Medicaid or SNAP than you are eligible for Safelink free phone (if available) and free connectivity services each month.',
  },
];

export default function ProvidersSection() {
  return (
    <section className="section" id="providers">
      <div className="wrap providers-layout">
        <div className="providers-left reveal">
          <span className="eyebrow">Provider directory</span>
          <h2>Which are the most trusted providers that you should consider for free government smartphones in the USA?</h2>
          <p className="sub">
            Some of the most reliable considered providers include AirTalk Wireless, Assurance Wireless, TruConnect, Cintex Wireless, Q Link Wireless, Easy Wireless, StandUp Wireless, and Safelink.
          </p>
        </div>

        <div className="providers-stack">
          {providers.map((p, idx) => (
            <article className="provider reveal" key={idx}>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <a className="link" href="#steps">
                View More ↗
              </a>
            </article>
          ))}
        </div>
      </div>

      <div className="wrap" style={{ marginTop: '36px' }}>
        <a className="btn btn-blue" href="/how-to-apply" style={{ width: '100%', maxWidth: '580px' }}>
          Get Help to Apply for a Free Government Phone Right Away!
        </a>
      </div>
    </section>
  );
}
