import "../styles/Hero.css";
import heroImage from "../assets/hero.png";
import { FaAward, FaTruck, FaShieldAlt } from "react-icons/fa";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <span className="tag">NEW COLLECTION</span>

        <h1 className="hero-title">
          Fashion that
          <br />
          <span>Defines You</span>
        </h1>

        <p className="hero-subtitle">
          Elevate your wardrobe with timeless pieces
          crafted for comfort, style and confidence.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            SHOP NOW →
          </button>

          <button className="secondary-btn">
            EXPLORE COLLECTIONS
          </button>
        </div>

      </div>

      <div className="hero-right">
        <img src={heroImage} alt="Fashion" />
      </div>

    </section>
  );
}

export default Hero;


