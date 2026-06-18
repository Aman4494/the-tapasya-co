// src/components/Testimonials/Testimonials.jsx
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const TESTIMONIALS = [
  {
    text: 'The Kumkumadi Serum has completely transformed my skin. My hyperpigmentation has faded by at least 60% in just two months. Worth every rupee.',
    name: 'Priya Sharma',
    loc: 'Mumbai, Maharashtra',
    rating: 5,
    initial: 'P',
  },
  {
    text: 'I was skeptical about Ayurvedic supplements, but the Ashwagandha Elixir genuinely changed my sleep and stress levels. I feel grounded again.',
    name: 'Arjun Menon',
    loc: 'Bengaluru, Karnataka',
    rating: 5,
    initial: 'A',
  },
  {
    text: 'The packaging is as beautiful as the products. Sustainable, thoughtful, and the sandalwood attar smells like a temple in the best possible way.',
    name: 'Kavita Nair',
    loc: 'Kochi, Kerala',
    rating: 5,
    initial: 'K',
  },
  {
    text: 'Brahmi oil has brought my hairfall completely under control. My mother introduced me to this brand and now my whole family uses Tapasya.',
    name: 'Deepika Verma',
    loc: 'Delhi, NCR',
    rating: 5,
    initial: 'D',
  },
  {
    text: 'Absolutely love the Triphala blend. Been using it for 3 months, my digestion is so much better. Tastes good too — earthy and slightly sweet.',
    name: 'Rohit Agarwal',
    loc: 'Jaipur, Rajasthan',
    rating: 4,
    initial: 'R',
  },
  {
    text: 'The meditation mat is perfect — firm grip, natural smell, exactly the right thickness. It feels like a proper ritual every time I roll it out.',
    name: 'Sneha Iyer',
    loc: 'Chennai, Tamil Nadu',
    rating: 5,
    initial: 'S',
  },
];

function TestimonialCard({ t }) {
  const [ref, visible] = useRevealOnScroll();
  return (
    <div ref={ref} className={`testimonial-card${visible ? ' visible' : ''}`}>
      <div className="testimonial-stars">{'★'.repeat(t.rating)}</div>
      <div className="testimonial-text">"{t.text}"</div>
      <div className="testimonial-author">
        <div className="author-avatar">{t.initial}</div>
        <div>
          <div className="author-name">{t.name}</div>
          <div className="author-loc">{t.loc}</div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [headerRef, headerVisible] = useRevealOnScroll();

  return (
    <section className="testimonials-section" id="testimonials">
      <div ref={headerRef} className={`reveal-up${headerVisible ? ' visible' : ''}`} style={{ textAlign: 'center' }}>
        <div className="section-eyebrow" style={{ marginBottom: 10 }}>
          What people say
        </div>
        <h2 className="section-title">
          Loved across <em>India</em>
        </h2>
      </div>
      <div className="testimonials-grid">
        {TESTIMONIALS.map((t) => (
          <TestimonialCard key={t.name} t={t} />
        ))}
      </div>
    </section>
  );
}
