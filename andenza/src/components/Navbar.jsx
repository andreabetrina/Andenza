import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegUser, FaRegHeart, FaShoppingBag, FaSearch } from "react-icons/fa";
import { useCart } from "../context/CartContext";
import { products } from "../data/product";
import "../styles/Navbar.css";

function Navbar() {
  const { cart, wishlist } = useCart();
  const [searchQuery, setSearchQuery] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef(null);

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const wishlistCount = wishlist.length;

  // Filter products based on search query — matches name, category, or description
  const filteredProducts = searchQuery.trim().length > 0
    ? products.filter((product) => {
        const q = searchQuery.toLowerCase();
        return (
          product.name.toLowerCase().includes(q) ||
          product.category.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.gender.toLowerCase().includes(q)
        );
      })
    : [];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    setSearchQuery(e.target.value);
    setShowDropdown(true);
  };

  const handleSearchSubmit = (e) => {
    if (e.key === "Enter" && searchQuery.trim() !== "") {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowDropdown(false);
    }
  };

  const handleResultClick = (product) => {
    navigate(`/search?q=${encodeURIComponent(product.name)}`);
    setSearchQuery("");
    setShowDropdown(false);
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="logo">
          <h1>ANDENZA</h1>
          <p>STYLE THAT SPEAKS</p>
        </div>
      </Link>

      <div className="nav-links">
        <ul>
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/men">MEN</Link></li>
          <li><Link to="/women">WOMEN</Link></li>
          <li><Link to="/kids">KIDS</Link></li>
          <li><Link to="/beauty">BEAUTY</Link></li>
        </ul>
      </div>

      <div className="search" ref={searchRef}>
        <div className="search-input-wrapper">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search for products..."
            value={searchQuery}
            onChange={handleInputChange}
            onFocus={() => { if (searchQuery.trim().length > 0) setShowDropdown(true); }}
            onKeyDown={handleSearchSubmit}
          />
        </div>

        {showDropdown && searchQuery.trim().length > 0 && (
          <div className="search-dropdown">
            {filteredProducts.length > 0 ? (
              <>
                <div className="search-dropdown-header">
                  <span>{filteredProducts.length} result{filteredProducts.length !== 1 ? "s" : ""} found</span>
                </div>
                {filteredProducts.slice(0, 6).map((product) => (
                  <div
                    key={product.id}
                    className="search-dropdown-item"
                    onClick={() => handleResultClick(product)}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="search-item-image"
                    />
                    <div className="search-item-info">
                      <span className="search-item-category">{product.category}</span>
                      <span className="search-item-name">{product.name}</span>
                      <span className="search-item-price">₹{product.price.toLocaleString("en-IN")}</span>
                    </div>
                  </div>
                ))}
                {filteredProducts.length > 6 && (
                  <div
                    className="search-dropdown-footer"
                    onClick={() => {
                      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
                      setSearchQuery("");
                      setShowDropdown(false);
                    }}
                  >
                    View all {filteredProducts.length} results →
                  </div>
                )}
              </>
            ) : (
              <div className="search-dropdown-empty">
                <span>No products found for "<strong>{searchQuery}</strong>"</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="icons">
        <div className="icon-wrapper">
          <FaRegUser />
        </div>
        <Link to="/wishlist" className="icon-wrapper">
          <FaRegHeart />
          {wishlistCount > 0 && <span className="icon-badge">{wishlistCount}</span>}
        </Link>
        <Link to="/cart" className="icon-wrapper">
          <FaShoppingBag />
          {cartCount > 0 && <span className="icon-badge">{cartCount}</span>}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;