// src/components/StatsBar/StatsBar.jsx
import { useEffect, useRef, useState } from 'react';

const STATS = [
  { count: 48000, suffix: '+', label: 'Happy customers' },
  { count: 120, suffix: '+', label: 'Curated products' },
  { count: 96, suffix: '%', label: 'Natural ingredients' },
  { count: 4, suffix: '+', label: 'Years of mastery' },
];

function formatValue(current) {
  return current >= 1000 ? (current / 1000).toFixed(1) + 'k' : String(current);
}

function Counter({ target, suffix }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState('0');
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            setStarted(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1800;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      setDisplay(formatValue(current) + suffix);
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }, [started, target, suffix]);

  return (
    <span className="stat-num" ref={ref}>
      {display}
    </span>
  );
}

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map((stat) => (
        <div className="stat-item" key={stat.label}>
          <Counter target={stat.count} suffix={stat.suffix} />
          <span className="stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
}
