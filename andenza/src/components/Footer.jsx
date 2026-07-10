import "../styles/Footer.css";
import {
  FaInstagram,
  FaFacebookF,
  FaPinterestP,
  FaLinkedinIn,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Brand */}
        <div className="footer-section">
          <h2>ANDENZA</h2>
          <p className="tagline">STYLE THAT SPEAKS</p>

          <p className="description">
            Premium fashion crafted with elegance, confidence, and timeless style.
          </p>
        </div>

        {/* Shop */}
        <div className="footer-section">
          <h3>SHOP</h3>
          <a href="#">Men</a>
          <a href="#">Women</a>
          <a href="#">Kids</a>
          <a href="#">Beauty</a>
          <a href="#">Home</a>
        </div>

        {/* Support */}
        <div className="footer-section">
          <h3>SUPPORT</h3>
          <a href="#">Contact Us</a>
          <a href="#">FAQs</a>
          <a href="#">Shipping</a>
          <a href="#">Returns</a>
          <a href="#">Track Order</a>
        </div>

        {/* Newsletter */}
        <div className="footer-section">
          <h3>NEWSLETTER</h3>

          <p>Stay updated with our latest collections.</p>

          <input
            type="email"
            placeholder="Enter your email"
          />

          <button>Subscribe</button>
        </div>

      </div>

      {/* Social Icons */}

      <div className="social-icons">
        <FaInstagram />
        <FaFacebookF />
        <FaPinterestP />
        <FaLinkedinIn />
      </div>

      <hr />

      <div className="copyright">
        © 2026 ANDENZA. All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;