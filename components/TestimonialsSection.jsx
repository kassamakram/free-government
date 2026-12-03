'use client';

const testimonials = [
  {
    quote:
      'This website truly helped me understand every aspect of the program, and they really helped me smoothly get a free phone. Thank you guys, you guys really deserve appreciation.',
    author: 'Linda William',
    location: 'West Virginia',
  },
  {
    quote:
      'I heard about the program but I was so confused about the information out there on the internet, But they really put it all together for everyone. Their determination is unreal. Thank you guys.',
    author: 'Paul Joshua',
    location: 'Oklahoma',
  },
  {
    quote:
      'I’m a student and I wanted to know if I can get discounted services and the information on this website is just so clear, easy to understand that it helped me get my free monthly services. You guys are amazing keep up the good work.',
    author: 'Ryan Jacob',
    location: 'Ohio',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="section soft">
      <div className="wrap">
        <div className="title-center reveal">
          <span className="eyebrow">Testimonials</span>
          <h2>What People have to say about us?</h2>
        </div>

        <div className="testimonials">
          {testimonials.map((t, idx) => (
            <div className="quote reveal" key={idx}>
              <div className="quote-mark">“</div>
              <p>{t.quote}</p>
              <strong>{t.author}</strong>
              <small>{t.location}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
