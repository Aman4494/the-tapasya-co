// src/components/ProductList/ProductList.jsx
import { useEffect, useRef, useState } from 'react';
import ProductCard from '../ProductCard/ProductCard';
import './ProductList.css';

const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'skincare', label: 'Skincare' },
  { value: 'wellness', label: 'Wellness' },
  { value: 'aromatherapy', label: 'Aromatherapy' },
  { value: 'nutrition', label: 'Nutrition' },
  { value: 'yoga', label: 'Yoga' },
];

export default function ProductList({ products, loading, error }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const gridRef = useRef(null);
  const [visibleIds, setVisibleIds] = useState(new Set());

  const filtered =
    activeFilter === 'all' ? products : products.filter((p) => p.cat === activeFilter);

  // Reveal cards shortly after they render, mirroring the original
  // scroll-reveal feel without needing a real IntersectionObserver per card
  // (the grid itself is revealed once on mount/filter change).
  useEffect(() => {
    const ids = filtered.map((p) => p.id);
    setVisibleIds(new Set());
    const timeout = setTimeout(() => setVisibleIds(new Set(ids)), 50);
    return () => clearTimeout(timeout);
  }, [activeFilter, products]);

  return (
    <section className="products-section" id="products">
      <div className="section-header reveal-up">
        <div>
          <div className="section-eyebrow">The collection</div>
          <h2 className="section-title">
            Shop with <em>intention</em>
          </h2>
        </div>
      </div>

      <div className="filter-pills">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.value}
            className={`pill${activeFilter === cat.value ? ' active' : ''}`}
            onClick={() => setActiveFilter(cat.value)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {loading && <p className="products-status">Loading the collection…</p>}
      {error && <p className="products-status products-error">{error}</p>}

      {!loading && !error && (
        <div className="products-grid" ref={gridRef}>
          {filtered.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              visible={visibleIds.has(product.id)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
