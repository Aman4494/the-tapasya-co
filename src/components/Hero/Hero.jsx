// src/components/Hero/Hero.jsx
import { useEffect, useRef } from 'react';

const HERO_FRAME_COUNT = 50;

function heroFramePath(i) {
  return `/images/hero-frames/frame-${String(i).padStart(3, '0')}.jpg`;
}

export default function Hero() {
  const heroBgRef = useRef(null);
  const canvasRef = useRef(null);
  const contentRef = useRef(null);
  const scrollCueRef = useRef(null);

  useEffect(() => {
    const heroBg = heroBgRef.current;
    const canvas = canvasRef.current;
    const heroContent = contentRef.current;
    const scrollCue = scrollCueRef.current;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const frames = [];
    let currentFrame = 0;
    let renderedFrame = -1;
    let fallback = false;

    function drawFrame(index) {
      const img = frames[index];
      if (!img || !img.complete || img.naturalWidth === 0) return;
      if (renderedFrame === index) return;
      const canvasW = canvas.width;
      const canvasH = canvas.height;
      const imgRatio = img.naturalWidth / img.naturalHeight;
      const canvasRatio = canvasW / canvasH;
      let drawW, drawH, dx, dy;
      if (imgRatio > canvasRatio) {
        drawH = canvasH;
        drawW = drawH * imgRatio;
        dx = (canvasW - drawW) / 2;
        dy = 0;
      } else {
        drawW = canvasW;
        drawH = drawW / imgRatio;
        dx = 0;
        dy = (canvasH - drawH) / 2;
      }
      ctx.clearRect(0, 0, canvasW, canvasH);
      ctx.drawImage(img, dx, dy, drawW, drawH);
      renderedFrame = index;
    }

    function resizeCanvas() {
      const rect = heroBg.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      renderedFrame = -1;
      drawFrame(currentFrame);
    }

    function preloadFrames() {
      for (let i = 1; i <= HERO_FRAME_COUNT; i++) {
        const img = new Image();
        img.onload = () => {
          if (i === 1) {
            resizeCanvas();
            drawFrame(0);
          }
        };
        img.onerror = () => {
          if (!fallback) {
            fallback = true;
            heroBg.classList.add('hero-bg-image-fallback');
          }
        };
        img.src = heroFramePath(i);
        frames.push(img);
      }
    }

    let ticking = false;
    function updateOnScroll() {
      const wrap = heroBg.closest('.hero-pin-wrap');
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const scrolled = Math.min(Math.max(-rect.top, 0), Math.max(total, 1));
      const progress = total > 0 ? scrolled / total : 0;

      if (!prefersReducedMotion && !fallback) {
        const frameIndex = Math.min(
          HERO_FRAME_COUNT - 1,
          Math.floor(progress * HERO_FRAME_COUNT)
        );
        currentFrame = frameIndex;
        drawFrame(frameIndex);
      }

      const textProgress = Math.min(progress / 0.55, 1);
      if (heroContent) {
        heroContent.style.opacity = 1 - textProgress;
        heroContent.style.transform = `translateY(${-textProgress * 50}px)`;
      }
      if (scrollCue) {
        scrollCue.style.opacity = Math.max(0, 1 - progress * 6);
      }
      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    }

    function onResize() {
      resizeCanvas();
      updateOnScroll();
    }

    if (!prefersReducedMotion) {
      preloadFrames();
      window.addEventListener('scroll', onScroll);
    }
    window.addEventListener('resize', onResize);
    updateOnScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="hero-pin-wrap">
      <section className="hero">
        <div className="hero-bg" ref={heroBgRef}>
          <canvas ref={canvasRef} id="heroCanvas" />
        </div>
        <div className="hero-content" ref={contentRef}>
          <div className="hero-eyebrow">Mumbai · Est. 2021 · Mindful Living</div>
          <h1 className="hero-title">
            Rituals for <br />a <em>conscious</em>
            <br />
            life.
          </h1>
          <p className="hero-desc">
            Rooted in ancient Ayurvedic wisdom. Crafted for the modern soul. Every
            product is a ritual, every ritual a return to yourself.
          </p>
          <div className="hero-ctas">
            <a href="#products" className="btn-primary">
              Explore Collection <span className="arrow">→</span>
            </a>
            <a href="#brand" className="btn-outline">
              Our Story
            </a>
          </div>
        </div>
        <div className="hero-scroll-cue" ref={scrollCueRef}>
          <span>Scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </section>
    </section>
  );
}
