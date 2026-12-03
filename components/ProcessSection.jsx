'use client';

export default function ProcessSection() {
  return (
    <section className="section soft">
      <div className="wrap two">
        <div className="article reveal">
          <span className="eyebrow">Understand the process</span>
          <h2>The Lifeline Program – How It Works</h2>
          <p className="sub">
            The lifeline program is a U.S federal government backed initiative that provides monthly discounted phone services, internet services, free phones, heavily discounted tablets and laptops for the low income households which are eligible as per the policies. It is a FCC (Federal Communication Commission) supported program that offers 1 benefit per household and it is managed through trusted and approved service providers to ensure the accessibility for people in different states.
          </p>

          <div className="micro-list">
            <div className="micro">
              <strong>Federal Support:</strong> Backed by the FCC and USAC Universal Service Fund to bridge the digital divide.
            </div>
            <div className="micro">
              <strong>Approved Providers:</strong> Delivered via certified national wireless carriers who manage device inventory and fulfillment.
            </div>
            <div className="micro">
              <strong>Comprehensive Package:</strong> Includes free or discounted monthly talk, text, high-speed data, and emergency 911 access.
            </div>
          </div>
        </div>

        <div className="photo-wrap reveal">
          <img
            className="photo"
            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1100&auto=format&fit=crop&q=85"
            alt="Person using a laptop and communication tools"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
