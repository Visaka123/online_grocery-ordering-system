import React, { useState, useEffect } from "react";
import Header from "./Header";
import "./ProductsPage.css";

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [location, setLocation] = useState("");

  const categories = ["All", "fruit", "vegetable", "baby care"];

  // Fetch products from backend API
  useEffect(() => {
    fetch("http://localhost:8080/api/products") // 🔥 adjust API if needed
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Filter products based on search + category
  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" ||
      p.category.toLowerCase() === selectedCategory.toLowerCase();
    return matchesSearch && matchesCategory;
  });

  return (
    <div>
      {/* ✅ Header only on product page */}
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        location={location}
        setLocation={setLocation}
      />

      <div className="products-container">
        <h2>Our Products</h2>
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="discount">{product.discount}% OFF</div>
              <img src={product.imageUrl} alt={product.name} className="product-img" />
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <p>⏱ {product.time}</p>
              <p>{product.pieces ? `${product.pieces} pcs` : product.weight}</p>
              <p>
                ₹{product.price}{" "}
                <span className="original-price">₹{product.originalPrice}</span>
              </p>
              <button>Add to Cart</button>
            </div>
          ))}
        </div>
      </div>

      <footer>© 2025 My Grocery</footer>
    </div>
  );
}

export default ProductsPage;
