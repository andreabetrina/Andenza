import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "../styles/Wishlist.css";

function Wishlist() {
  const { wishlist } = useCart();

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="wishlist-page">
        <header className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>Your favorite pieces curated in one place.</p>
        </header>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <div className="empty-wishlist-icon">♡</div>
            <h2>Your Wishlist is Empty</h2>
            <p>Save items that you love here to easily find and buy them later.</p>
            <Link to="/women" className="shop-btn">
              Explore Women's Collection
            </Link>
            <Link to="/men" className="shop-btn secondary">
              Explore Men's Collection
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Wishlist;
