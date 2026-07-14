import { useState } from "react";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import "../styles/ProductCard.css";

function ProductCard({ product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const isWishlisted = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img src={product.image} alt={product.name} className="product-card-image" />
        <div className="product-card-badge">{product.category}</div>
        
        <button 
          className="wishlist-btn" 
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? <FaHeart className="heart-solid" /> : <FaRegHeart className="heart-outline" />}
        </button>

        <button 
          className={`add-to-cart-overlay ${isAdded ? "added" : ""}`}
          onClick={handleAddToCart}
          disabled={isAdded}
        >
          {isAdded ? "Added ✓" : "Add to Cart"}
        </button>
      </div>

      <div className="product-info">
        <div className="product-sizes">
          Sizes: {product.size.join(", ")}
        </div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">₹{product.price.toLocaleString("en-IN")}</p>
      </div>
    </div>
  );
}

export default ProductCard;