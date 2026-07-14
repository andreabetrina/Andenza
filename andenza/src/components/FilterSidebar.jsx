import "../styles/FilterSidebar.css";

function FilterSidebar({ 
  selectedCategories = [], 
  selectedSizes = [], 
  onCategoryChange, 
  onSizeChange,
  availableCategories = ["Dresses", "Tops", "Jeans"],
  availableSizes = ["S", "M", "L"]
}) {
  
  const handleCategoryToggle = (category) => {
    if (selectedCategories.includes(category)) {
      onCategoryChange(selectedCategories.filter(c => c !== category));
    } else {
      onCategoryChange([...selectedCategories, category]);
    }
  };

  const handleSizeToggle = (size) => {
    if (selectedSizes.includes(size)) {
      onSizeChange(selectedSizes.filter(s => s !== size));
    } else {
      onSizeChange([...selectedSizes, size]);
    }
  };

  return (
    <aside className="filter-sidebar">
      <h3>Category</h3>
      {availableCategories.map((category) => (
        <label key={category}>
          <input 
            type="checkbox" 
            checked={selectedCategories.includes(category)} 
            onChange={() => handleCategoryToggle(category)} 
          /> 
          {category}
        </label>
      ))}

      <hr className="sidebar-divider" />

      <h3>Size</h3>
      {availableSizes.map((size) => (
        <label key={size}>
          <input 
            type="checkbox" 
            checked={selectedSizes.includes(size)} 
            onChange={() => handleSizeToggle(size)} 
          /> 
          {size}
        </label>
      ))}
    </aside>
  );
}

export default FilterSidebar;