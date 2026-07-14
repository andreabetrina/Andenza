import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/product";
import "../styles/Women.css";

function Women() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  // Filter logic
  const filteredProducts = products.filter((product) => {
    if (product.gender !== "women") return false;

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

      <main className="women-page">
        <header className="women-header">
          <h1>Women's Collection</h1>
          <p>Elegant styles for every occasion. Curated with premium fabrics and timeless tailoring.</p>
        </header>

        <div className="women-content">
          <FilterSidebar 
            selectedCategories={selectedCategories}
            selectedSizes={selectedSizes}
            onCategoryChange={setSelectedCategories}
            onSizeChange={setSelectedSizes}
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

export default Women;