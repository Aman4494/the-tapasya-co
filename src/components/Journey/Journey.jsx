// src/components/Journey/Journey.jsx
import { useEffect, useRef, useState } from 'react';

const JOURNEY_STEPS = [
  {
    num: '01 — Sourced',
    title: 'Grown with',
    em: 'reverence',
    img: '/images/Ingredients_flatlay.png',
    alt: 'Raw Ayurvedic ingredients',
    desc: 'Turmeric, saffron, ashwagandha and neem are hand-selected from small family farms across Kerala, Rajasthan, and the Himalayan foothills.',
  },
  {
    num: '02 — Refined',
    title: 'Cold-pressed,',
    em: 'slow-infused',
    img: '/images/brahmi_hair_oil.png',
    alt: 'Brahmi hair oil being prepared',
    desc: 'Every batch is extracted using traditional methods, infused over fourteen days under the guidance of our in-house Ayurvedic practitioners.',
  },
  {
    num: '03 — Bottled',
    title: 'Poured',
    em: 'by hand',
    img: '/images/kumkadi.png',
    alt: 'Kumkumadi serum bottled',
    desc: 'No factory lines. Each formula is hand-poured into amber and frosted glass, sealed and labelled one bottle at a time.',
  },
  {
    num: '04 — Delivered',
    title: 'Wrapped',
    em: 'with care',
    img: '/images/Packaging__unboxing_shot.png',
    alt: 'Tapasya Co order packaged for delivery',
    desc: 'Packaged in recycled paper and kraft boxes, with a handwritten note — sent straight from our Mumbai studio to your door.',
  },
];

export default function Journey() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      if (total <= 0) return;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = scrolled / total;
      setProgress(p);

      const stepCount = JOURNEY_STEPS.length;
      let idx = Math.floor(p * stepCount);
      if (idx >= stepCount) idx = stepCount - 1;
      if (idx < 0) idx = 0;
      setActiveIndex(idx);
    }

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="journey-section" id="journey" ref={sectionRef}>
      <div className="journey-inner">
        <div className="journey-visual">
          <div className="journey-visual-inner">
            <div className="journey-progress">
              <div
                className="journey-progress-fill"
                style={{ height: `${progress * 100}%` }}
              />
            </div>
            {JOURNEY_STEPS.map((step, i) => (
              <img
                key={step.num}
                className={`journey-img${i === activeIndex ? ' active' : ''}`}
                src={step.img}
                alt={step.alt}
              />
            ))}
          </div>
        </div>
        <div className="journey-steps">
          {JOURNEY_STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`journey-step${i === activeIndex ? ' active' : ''}`}
            >
              <div className="journey-step-num">{step.num}</div>
              <h3 className="journey-step-title">
                {step.title}
                <br />
                <em>{step.em}</em>
              </h3>
              <p className="journey-step-desc">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
