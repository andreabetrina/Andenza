import ProductCard from "./ProductCard";
import "../styles/ProductGrid.css";

function ProductGrid({ products = [] }) {
  if (products.length === 0) {
    return (
      <div className="no-products">
        <h3>No Products Found</h3>
        <p>Try adjusting your filters to find what you are looking for.</p>
      </div>
    );
  }

  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default ProductGrid;