
import React, { useState } from "react";
import ProductCard from "./ProductCard.jsx";

import image1 from "./images/image1.png";
import image2 from "./images/image2.png";
import image3 from "./images/image3.png";
import image4 from "./images/image4.png";
import image5 from "./images/image5.png";
import image6 from "./images/image6.png";
import image7 from "./images/image7.png";
import image8 from "./images/image8.png";
import image9 from "./images/image9.png";
import image10 from "./images/image10.png";
import image11 from "./images/image11.png";
import image12 from "./images/image12.png";
import image13 from "./images/image13.png";
import image14 from "./images/image14.png";
import image15 from "./images/image15.png";

// Dummy products with category
export const dummyProducts = [
  { id: 1, name: "iPhone 15", price: 1200, image: image1, description: "Latest Apple iPhone 15", category: "phone" },
  { id: 2, name: "Samsung Galaxy S23", price: 999, image: image2, description: "Latest Samsung phone", category: "phone" },
  { id: 3, name: "MacBook Pro 16", price: 2500, image: image3, description: "Powerful laptop from Apple", category: "laptop" },
  { id: 4, name: "Dell XPS 13", price: 1500, image: image4, description: "Compact and powerful laptop", category: "laptop" },
  { id: 5, name: "iPad Pro", price: 1100, image: image5, description: "Apple tablet with M2 chip", category: "tablet" },
  { id: 6, name: "Samsung Galaxy Tab S8", price: 850, image: image6, description: "High-end Samsung tablet", category: "tablet" },
  { id: 7, name: "Google Pixel 8", price: 900, image: image7, description: "Latest Google phone", category: "phone" },
  { id: 8, name: "OnePlus 11", price: 700, image: image8, description: "Fast and smooth Android phone", category: "phone" },
  { id: 9, name: "HP Spectre x360", price: 1600, image: image9, description: "Convertible laptop", category: "laptop" },
  { id: 10, name: "Lenovo ThinkPad X1", price: 1800, image: image10, description: "Business laptop with durability", category: "laptop" },
  { id: 11, name: "Sony Xperia 1 V", price: 950, image: image11, description: "High-res camera phone", category: "phone" },
  { id: 12, name: "Asus ROG Phone 7", price: 1200, image: image12, description: "Gaming smartphone", category: "phone" },
  { id: 13, name: "Microsoft Surface Pro 9", price: 1300, image: image13, description: "Tablet-laptop hybrid", category: "tablet" },
  { id: 14, name: "Xiaomi 13 Pro", price: 850, image: image14, description: "Feature-rich Android phone", category: "phone" },
  { id: 15, name: "MacBook Air M2", price: 1400, image: image15, description: "Lightweight Apple laptop", category: "laptop" },
];

export default function ProductList() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [category, setCategory] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
    alert(`${product.name} added to cart`);
  };

  // Filtering logic
  const filteredProducts = dummyProducts
    .filter((p) => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter((p) => (category === "all" ? true : p.category === category))
    .filter((p) => (minPrice ? p.price >= parseInt(minPrice, 10) : true))
    .filter((p) => (maxPrice ? p.price <= parseInt(maxPrice, 10) : true));

  // Sorting logic
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === "priceLowHigh") return a.price - b.price;
    if (sortBy === "priceHighLow") return b.price - a.price;
    if (sortBy === "nameAZ") return a.name.localeCompare(b.name);
    return 0;
  });

  // Clear filters
  const clearFilters = () => {
    setSearchTerm("");
    setCategory("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("default");
  };

  return (
    <div className="product-list-container">
      {/* Filters Section */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All Categories</option>
          <option value="phone">Phones</option>
          <option value="laptop">Laptops</option>
          <option value="tablet">Tablets</option>
        </select>

        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="default">Sort By</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
          <option value="nameAZ">Name: A-Z</option>
        </select>

        <button onClick={clearFilters} className="clear-bth">
          Clear Filters
        </button>
      </div>

      {/* Products Grid */}
      <div className="product-grid">
        {sortedProducts.length > 0 ? (
          sortedProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
          ))
        ) : (
          <p className="no-results">No products found.</p>
        )}
      </div>
    </div>
  );
}
