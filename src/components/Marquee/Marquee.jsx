// src/components/Marquee/Marquee.jsx
import { useCart } from '../../contexts/CartContext';

const MARQUEE_ITEMS = [
  { id: 1, name: 'Kumkumadi Serum', price: '₹1,290', img: '/images/kumkadi.png', tag: 'Skincare' },
  { id: 2, name: 'Ashwagandha Elixir', price: '₹890', img: '/images/ashwsgandha.png', tag: 'Wellness' },
  { id: 3, name: 'Sandalwood Attar', price: '₹2,490', img: '/images/sandalwood.png', tag: 'Aroma' },
  { id: 5, name: 'Rose Clay Mask', price: '₹795', img: '/images/rose_clay_mask.png', tag: 'Skincare' },
  { id: 8, name: 'Tulsi Green Tea', price: '₹420', img: '/images/tea.png', tag: 'Nutrition' },
  { id: 6, name: 'Meditation Mat', price: '₹3,200', img: '/images/yoga_mat.png', tag: 'Yoga' },
  { id: 7, name: 'Brahmi Hair Oil', price: '₹545', img: '/images/brahmi_hair_oil.png', tag: 'Wellness' },
  { id: 4, name: 'Triphala Blend', price: '₹650', img: '/images/triphala.png', tag: 'Nutrition' },
];

function PhoneCard({ item, onAdd }) {
  return (
    <div className="phone-card" onClick={() => onAdd(item.id)}>
      <div className="phone-card-inner">
        <div className="pc-bg" style={{ backgroundImage: `url('${item.img}')` }} />
        <div className="pc-overlay" />
        <div className="pc-content">
          <div className="pc-tag">{item.tag}</div>
          <div className="pc-name">{item.name}</div>
          <div className="pc-price">{item.price}</div>
        </div>
      </div>
    </div>
  );
}

export default function Marquee({ products }) {
  const { addItem } = useCart();

  const handleAdd = (id) => {
    const product = products.find((p) => p.id === id);
    if (product) addItem(product, 1);
  };

  const row1 = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  const row2 = [...MARQUEE_ITEMS].reverse().concat([...MARQUEE_ITEMS].reverse());

  return (
    <section className="marquee-section">
      <p className="marquee-label">Beloved products · Crafted with intention</p>
      <div style={{ overflow: 'hidden' }}>
        <div className="marquee-track">
          {row1.map((item, i) => (
            <PhoneCard key={`a-${item.id}-${i}`} item={item} onAdd={handleAdd} />
          ))}
        </div>
      </div>
      <div style={{ overflow: 'hidden', marginTop: 20 }}>
        <div className="marquee-track-rev">
          {row2.map((item, i) => (
            <PhoneCard key={`b-${item.id}-${i}`} item={item} onAdd={handleAdd} />
          ))}
        </div>
      </div>
    </section>
  );
}
