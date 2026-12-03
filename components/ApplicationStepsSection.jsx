'use client';

const steps = [
  {
    num: '01',
    text: 'Check the eligibility Criteria as per your area, and zip code.',
  },
  {
    num: '02',
    text: 'After confirming your eligibility you can select the provider of your choice that delivers in your state.',
  },
  {
    num: '03',
    text: 'Fill out the online application to provide the documents like National Identity, proof of income, and property information. Basically you have to showcase the proof of your eligibility.',
  },
  {
    num: '04',
    text: 'Once your application is approved you’ll get the device at your doorstep in a few days.',
  },
];

export default function ApplicationStepsSection() {
  return (
    <section className="section" id="steps">
      <div className="wrap">
        <div className="title-center reveal">
          <span className="eyebrow">Application steps</span>
          <h2>How to avail free government smartphones? easiest and simplest way</h2>
          <p className="sub">
            The best and the easiest way is to apply through a trusted service provider. Below is a simple step-by-step process for you to apply. Getting the benefits are just some steps away.
          </p>
        </div>

        <div className="steps">
          {steps.map((step, idx) => (
            <div className="step reveal" key={idx}>
              <b>{step.num}</b>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
