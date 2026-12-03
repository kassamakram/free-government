'use client';

const features = [
  {
    symbol: '◎',
    title: 'Authentic Information',
    desc: 'We gather and provide you the most authentic information to help you get the free facilities you deserve. We provide verified information with in-depth research after analyzing documentation.',
  },
  {
    symbol: '↻',
    title: 'Updated Information',
    desc: 'Understanding the importance of updated information we ensure that you get the latest information about any aspect. So that you can smoothly process everything.',
  },
  {
    symbol: '◇',
    title: 'Legit Guidance',
    desc: 'Our tried and tested process helps you avoid any complications and makes it easier for you to get free phones or affordable services.',
  },
  {
    symbol: '✦',
    title: 'Increase Knowledge',
    desc: "We are here with one purpose, with the sole purpose of ensuring people don't miss out on what they deserve. With multiple scattered information we make sure to present in a single website with simplicity and clarity.",
  },
];

export default function HelpsSection() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="title-center reveal">
          <span className="eyebrow">Our approach</span>
          <h2>How Free Phone WirelessZone Helps You?</h2>
          <p className="sub">
            We are an incredibly trusted and dependable informational providing website that helps you get legit information about multiple beneficial programs. So that everyone can access the amazing opportunities they can avail.
          </p>
        </div>

        <div className="four">
          {features.map((item, idx) => (
            <article className="feature reveal" key={idx}>
              <div className="symbol">{item.symbol}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
