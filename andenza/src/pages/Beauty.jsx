import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/product";
import "../styles/Beauty.css";

function Beauty() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  // Beauty categories and sizes
  const beautyCategories = ["Skincare", "Makeup", "Fragrance"];
  const beautySizes = ["Standard", "Travel"];

  // Filter logic
  const filteredProducts = products.filter((product) => {
    if (product.gender !== "beauty") return false;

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

      <main className="beauty-page">
        <header className="beauty-header">
          <h1>Beauty & Self-Care</h1>
          <p>Clean formulas and sensory scents. Premium wellness curated for daily skin indulgence.</p>
        </header>

        <div className="beauty-content">
          <FilterSidebar 
            selectedCategories={selectedCategories}
            selectedSizes={selectedSizes}
            onCategoryChange={setSelectedCategories}
            onSizeChange={setSelectedSizes}
            availableCategories={beautyCategories}
            availableSizes={beautySizes}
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

export default Beauty;
