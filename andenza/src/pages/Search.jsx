import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import FilterSidebar from "../components/FilterSidebar";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/product";
import "../styles/Search.css";

function Search() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);

  // Step 1: Filter products by search query
  const matchedSearchProducts = products.filter((product) => {
    if (!query) return false;
    const lowerQuery = query.toLowerCase();
    return (
      product.name.toLowerCase().includes(lowerQuery) ||
      product.category.toLowerCase().includes(lowerQuery) ||
      (product.description && product.description.toLowerCase().includes(lowerQuery))
    );
  });

  // Step 2: Extract available categories and sizes from search results to show in sidebar
  const matchedCategories = [...new Set(matchedSearchProducts.map((p) => p.category))];
  const matchedSizes = [...new Set(matchedSearchProducts.flatMap((p) => p.size))].sort();

  // Step 3: Apply sidebar filters to search results
  const filteredProducts = matchedSearchProducts.filter((product) => {
    const matchesCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(product.category);

    const matchesSize =
      selectedSizes.length === 0 ||
      product.size.some((size) => selectedSizes.includes(size));

    return matchesCategory && matchesSize;
  });

  return (
    <div className="page-wrapper" key={query}>
      <Navbar />

      <main className="search-page">
        <header className="search-header">
          <h1>Search Results</h1>
          <p>
            Showing results for <strong>"{query}"</strong>
          </p>
        </header>

        {matchedSearchProducts.length === 0 ? (
          <div className="no-search-results">
            <div className="no-search-icon">🔍</div>
            <h2>No Results Found</h2>
            <p>We couldn't find any products matching "{query}". Try checking your spelling or searching for another term like "shirt" or "jeans".</p>
          </div>
        ) : (
          <div className="search-content">
            <FilterSidebar 
              selectedCategories={selectedCategories}
              selectedSizes={selectedSizes}
              onCategoryChange={setSelectedCategories}
              onSizeChange={setSelectedSizes}
              availableCategories={matchedCategories}
              availableSizes={matchedSizes}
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
        )}
      </main>

      <Footer />
    </div>
  );
}

export default Search;
