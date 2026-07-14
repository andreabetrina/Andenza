import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/product";
import "../styles/Men.css";

function Men() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  // Men's categories and sizes
  const menCategories = ["Shirts", "T-shirts", "Jeans"];
  const menSizes = ["S", "M", "L", "XL"];

  // Filter logic
  const filteredProducts = products.filter((product) => {
    if (product.gender !== "men") return false;

    // Filter by category
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    // Filter by size
    const matchesSize =
      selectedSizes.length === 0 ||
      product.size.some((size) => selectedSizes.includes(size));

    return matchesCategory && matchesSize;
  });

  return (
    <div className="page-wrapper">
      <Navbar />

      <main className="men-page">
        <header className="men-header">
          <h1>Men's Collection</h1>
          <p>Modern style essentials. Expertly crafted for ease, confidence, and distinction.</p>
        </header>

        <div className="men-content">
          <FilterSidebar 
            selectedCategories={selectedCategories}
            selectedSizes={selectedSizes}
            onCategoryChange={setSelectedCategories}
            onSizeChange={setSelectedSizes}
            availableCategories={menCategories}
            availableSizes={menSizes}
          />
          <div className="grid-container">
            <div className="filter-summary">
              <span>Showing {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}</span>
              {(selectedCategories.length > 0 || selectedSizes.length > 0) && (
                <button 
                  className="clear-filters-btn" 
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedSizes([]);
                  }}
                >
                  Clear All Filters
                </button>
              )}
            </div>
            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Men;