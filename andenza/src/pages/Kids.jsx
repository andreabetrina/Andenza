import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/product";
import "../styles/Kids.css";

function Kids() {
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  // Kids categories and sizes
  const kidsCategories = ["Tees", "Shorts", "Sets"];
  const kidsSizes = ["2Y", "4Y", "6Y"];

  // Filter logic
  const filteredProducts = products.filter((product) => {
    if (product.gender !== "kids") return false;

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

      <main className="kids-page">
        <header className="kids-header">
          <h1>Kids' Collection</h1>
          <p>Soft fabrics and playful styles. Designed with comfort and easy care in mind.</p>
        </header>

        <div className="kids-content">
          <FilterSidebar 
            selectedCategories={selectedCategories}
            selectedSizes={selectedSizes}
            onCategoryChange={setSelectedCategories}
            onSizeChange={setSelectedSizes}
            availableCategories={kidsCategories}
            availableSizes={kidsSizes}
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

export default Kids;
