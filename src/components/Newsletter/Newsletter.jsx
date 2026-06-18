// src/components/Newsletter/Newsletter.jsx
import { useState } from 'react';
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function Newsletter({ onSubscribe }) {
  const [ref, visible] = useRevealOnScroll();
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email.includes('@')) {
      onSubscribe?.('Please enter a valid email');
      return;
    }
    onSubscribe?.('Welcome to The Tapasya Journal ✓');
    setEmail('');
  };

  return (
    <section className="newsletter-section" id="newsletter">
      <div ref={ref} className={`reveal-up${visible ? ' visible' : ''}`}>
        <div className="section-eyebrow">The Tapasya Journal</div>
        <h2 className="newsletter-title">
          Wellness wisdom,
          <br />
          <em>delivered weekly</em>
        </h2>
        <p className="newsletter-desc">
          Seasonal rituals, Ayurvedic recipes, and early access to new launches.
        </p>
        <div className="newsletter-form">
          <input
            className="newsletter-input"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn-primary" onClick={handleSubscribe}>
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}
