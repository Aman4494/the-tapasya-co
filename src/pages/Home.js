// src/pages/Home.js
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Hero from '../components/Hero/Hero';
import Marquee from '../components/Marquee/Marquee';
import StatsBar from '../components/StatsBar/StatsBar';
import ProductList from '../components/ProductList/ProductList';
import BrandStory from '../components/BrandStory/BrandStory';
import Journey from '../components/Journey/Journey';
import Gallery from '../components/Gallery/Gallery';
import Testimonials from '../components/Testimonials/Testimonials';
import Newsletter from '../components/Newsletter/Newsletter';
import { useProducts } from '../hooks/useProducts';

export default function Home({ showToast }) {
  const { products, loading, error } = useProducts('all');
  const location = useLocation();

  // Show a confirmation toast if we just landed here after placing an order
  // (CheckoutPage navigates back with { state: { orderId } }).
  useEffect(() => {
    if (location.state?.orderId) {
      showToast(`Order placed! Confirmation: ${location.state.orderId}`);
      window.history.replaceState({}, document.title);
    }
  }, [location.state, showToast]);

  return (
    <>
      <Hero />
      <Marquee products={products} />
      <StatsBar />
      <ProductList products={products} loading={loading} error={error} />
      <BrandStory />
      <Journey />
      <Gallery />
      <Testimonials />
      <Newsletter onSubscribe={showToast} />
    </>
  );
}
