'use client';

export default function AboutProgramSection() {
  return (
    <section className="section" id="meaning">
      <div className="wrap two">
        <div className="article reveal">
          <span className="eyebrow">About the program</span>
          <h2>What Free Government Phone Really Means?</h2>
          <p className="sub">
            A federal government program named “Lifeline Program” managed by the Federal Communications Commission (FCC) and USAC (Universal Service Administrative Company) to make internet and phones easily accessible to the low-income families in the U.S. But there are some important aspects that you should understand.
          </p>

          <div className="micro-list">
            <div className="micro">
              Although there are plenty of mobile phones available, usually android mobile phones with basic features are available and only a limited number of free iPhones, tablets, and laptops are usually available.
            </div>
            <div className="micro">
              The smartphone device depends on the provider you select, the state in which you are in, and the available stock.
            </div>
            <div className="micro">
              Most devices are refurbished but without any errors
            </div>
            <div className="micro">
              The service will be free if you will remain active and eligible for the program.
            </div>
          </div>
        </div>

        <div className="photo-wrap reveal">
          <img
            className="photo"
            src="https://images.unsplash.com/photo-1551650975-87deedd944c3?w=1100&auto=format&fit=crop&q=85"
            alt="Person using a smartphone"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
