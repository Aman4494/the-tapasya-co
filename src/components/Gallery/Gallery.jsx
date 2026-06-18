// src/components/Gallery/Gallery.jsx
import { useRevealOnScroll } from '../../hooks/useRevealOnScroll';

const GALLERY_ITEMS = [
  {
    img: '/images/Ingredients_flatlay.png',
    alt: 'Raw Ayurvedic ingredients including turmeric, ashwagandha, neem and saffron',
    title: 'Sourced from small farms',
    sub: 'Kerala · Rajasthan · Himalayas',
    className: 'gallery-main',
  },
  {
    img: '/images/Lifestyle_image_model_using_product.png',
    alt: 'Woman applying Kumkumadi facial oil in morning light',
    title: 'A daily ritual',
    sub: 'Morning · Self-care',
  },
  {
    img: '/images/Packaging__unboxing_shot.png',
    alt: 'Sustainable unboxing of Tapasya Co products with handwritten note',
    title: 'Packaged with care',
    sub: 'Zero plastic · Recycled paper',
  },
];

function GalleryItem({ item, stagger }) {
  const [ref, visible] = useRevealOnScroll();
  return (
    <div
      ref={ref}
      className={`gallery-item${item.className ? ` ${item.className}` : ''} reveal-scale${
        stagger ? ` stagger-${stagger}` : ''
      }${visible ? ' visible' : ''}`}
    >
      <img src={item.img} alt={item.alt} />
      <div className="gallery-caption">
        <div className="gallery-caption-title">{item.title}</div>
        <div className="gallery-caption-sub">{item.sub}</div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const [headerRef, headerVisible] = useRevealOnScroll();

  return (
    <section className="gallery-section">
      <div ref={headerRef} className={`section-header reveal-up${headerVisible ? ' visible' : ''}`}>
        <div>
          <div className="section-eyebrow">From source to skin</div>
          <h2 className="section-title">
            Every ingredient, <em>traced</em>
          </h2>
        </div>
      </div>
      <div className="gallery-grid">
        {GALLERY_ITEMS.map((item, i) => (
          <GalleryItem key={item.title} item={item} stagger={i} />
        ))}
      </div>
    </section>
  );
}
