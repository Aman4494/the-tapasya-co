// src/components/Footer/Footer.jsx
export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <div>
          <div className="footer-brand-name">
            The Tapasya <span>Co.</span>
          </div>
          <p className="footer-tagline">
            Mindful living, rooted in the ancient wisdom of Ayurveda. Made in
            India, for the world.
          </p>
        </div>
        <div>
          <div className="footer-col-title">Shop</div>
          <ul className="footer-links">
            <li><a href="#products">Skincare</a></li>
            <li><a href="#products">Wellness</a></li>
            <li><a href="#products">Aromatherapy</a></li>
            <li><a href="#products">Nutrition</a></li>
            <li><a href="#products">Yoga</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Company</div>
          <ul className="footer-links">
            <li><a href="#brand">Our Story</a></li>
            <li><a href="#journey">Ingredients</a></li>
            <li><a href="#journey">Sustainability</a></li>
            <li><a href="#">Careers</a></li>
          </ul>
        </div>
        <div>
          <div className="footer-col-title">Help</div>
          <ul className="footer-links">
            <li><a href="#">Shipping</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 The Tapasya Co. All rights reserved.</span>
        <span>Made with intention in Mumbai 🪷</span>
      </div>
    </footer>
  );
}
