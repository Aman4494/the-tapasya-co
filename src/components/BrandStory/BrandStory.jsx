// src/components/BrandStory/BrandStory.jsx
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

export default function BrandStory() {
  const [visualRef, visualVisible] = useRevealOnScroll();
  const [textRef, textVisible] = useRevealOnScroll();

  return (
    <section className="brand-section" id="brand">
      <div
        ref={visualRef}
        className={`brand-visual reveal-left${visualVisible ? ' visible' : ''}`}
      >
        <div className="brand-visual-inner">
          <p className="brand-visual-quote">
            "Tapasya — the Sanskrit word for disciplined effort towards a higher
            purpose."
          </p>
        </div>
      </div>
      <div
        ref={textRef}
        className={`brand-text reveal-right${textVisible ? ' visible' : ''}`}
      >
        <div className="section-eyebrow">Our philosophy</div>
        <h2 className="section-title">
          Rooted in <em>ancient</em>
          <br />
          wisdom
        </h2>
        <p className="brand-desc">
          Born in Mumbai, The Tapasya Co. was founded on a simple belief: that the
          best care comes from the earth itself. We source our ingredients from
          small family farms across Kerala, Rajasthan, and the Himalayas — places
          where plants are grown with reverence.
        </p>
        <p className="brand-desc" style={{ marginTop: -12 }}>
          Every formula is developed by our in-house Ayurvedic practitioners,
          tested for purity, and packaged in recycled glass and paper. No
          shortcuts. No compromises.
        </p>
        <div className="brand-values">
          <span className="brand-val">Ayurvedic</span>
          <span className="brand-val">Cruelty-free</span>
          <span className="brand-val">Zero plastic</span>
          <span className="brand-val">Small-batch</span>
        </div>
      </div>
    </section>
  );
}
