import React, { useEffect, useState, useContext } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CartModal from "./CartModal";
import { AuthContext } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { ProductContext } from "../context/ProductContext"; 
import "./ProductsPage.css";

const HeroSlider = ({ slides }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section className="hero-slider">
      {slides.map((slide, idx) => (
        <div
          key={idx}
          className={`slide ${idx === current ? "active" : ""}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        >
          <div className="slide-text">{slide.text}</div>
        </div>
      ))}
    </section>
  );
};

export default function ProductsPage() {
  const { token, user } = useContext(AuthContext);
  const { cart, addToCart } = useCart();
  const { frontendProducts } = useContext(ProductContext); 

  const [backendProducts, setBackendProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantities, setQuantities] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [location, setLocation] = useState("");
  const [showCart, setShowCart] = useState(false);

  const heroSlides = [
    { image: "/images/first.png" },
    { image: "/images/sec.png" },
    { image: "/images/third.png" },
  ];

  useEffect(() => {
    if (!token) return;

    fetch("http://localhost:8080/api/products", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setBackendProducts(data);

        const initialQuantities = {};
        data.forEach((p) => (initialQuantities[p.id] = 1));
        setQuantities(initialQuantities);

        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        setError("Failed to load products. Please try again later.");
        setLoading(false);
      });
  }, [token]);

  const allProducts = [...frontendProducts, ...backendProducts];

  const filteredProducts = allProducts.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleQuantityChange = (productId, value) => {
    const product = allProducts.find((p) => p.id === productId);
    if (!product) return;
    if (value < 1) value = 1;
    if (value > (product.stockQuantity || product.stock)) value = product.stockQuantity || product.stock;
    setQuantities({ ...quantities, [productId]: value });
  };

  const handleAddToCart = async (productId) => {
    if (!user) {
      alert("⚠️ You must be logged in to add items to the cart.");
      return;
    }
    try {
      const qty = quantities[productId] || 1;
      const product = allProducts.find((p) => p.id === productId);

      if (product.id < 1000000000000) {
        await fetch(
          `http://localhost:8080/api/cart/add?username=${user.username}&productId=${product.id}&qty=${qty}`,
          { method: "POST", headers: { Authorization: `Bearer ${token}` } }
        );
      }

      addToCart({ ...product, qty });
      setShowCart(true);
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("❌ Could not add item to cart. Please try again.");
    }
  };

  if (loading) return <p className="p-6">Loading products...</p>;
  if (error) return <p className="p-6 text-red-600">{error}</p>;

  const categories = ["All", ...new Set(allProducts.map((p) => p.category))];

  // ✅ Best Sellers: top 5 by stock
  const bestSellers = [...allProducts]
    .sort((a, b) => (b.stockQuantity || b.stock) - (a.stockQuantity || a.stock))
    .slice(0, 5);

  return (
    <div className="flex flex-col min-h-screen">
      <Header
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        location={location}
        setLocation={setLocation}
      />

      <HeroSlider slides={heroSlides} />

      {/* Products Section */}
      <section className="products-section">
        <h2>Our Products</h2>
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="discount">{product.discount || 0}% OFF</div>
              <img
                src={product.imageUrl || "/images/orange.png"}
                alt={product.name}
                className="product-img"
              />
              <h3>{product.name}</h3>
              {product.description && <p>{product.description}</p>}
              {product.time && <p>⏱ {product.time}</p>}
              {product.pieces && <p>Pieces: {product.pieces}</p>}
              <p>
                ₹{product.price}{" "}
                <span className="original-price">
                  ₹{Math.round(product.price / (1 - (product.discount || 0) / 100))}
                </span>
              </p>

              <div className="quantity-section">
                <label>Qty:</label>
                <input
                  type="number"
                  min="1"
                  max={product.stockQuantity || product.stock || 100}
                  value={quantities[product.id]}
                  onChange={(e) => handleQuantityChange(product.id, parseInt(e.target.value))}
                />
              </div>

              <button onClick={() => handleAddToCart(product.id)}>Add to Cart</button>
            </div>
          ))}
        </div>
      </section>

      {/* Best Sellers Section */}
      <section className="best-sellers-section">
        <h2>Best Sellers</h2>
        <div className="products-grid">
          {bestSellers.map((product) => (
            <div key={product.id} className="product-card">
              <div className="discount">{product.discount || 0}% OFF</div>
              <img
                src={product.imageUrl || "/images/orange.png"}
                alt={product.name}
                className="product-img"
              />
              <h3>{product.name}</h3>
              {product.description && <p>{product.description}</p>}
              {product.time && <p>⏱ {product.time}</p>}
              {product.pieces && <p>Pieces: {product.pieces}</p>}
              <p>
                ₹{product.price}{" "}
                <span className="original-price">
                  ₹{Math.round(product.price / (1 - (product.discount || 0) / 100))}
                </span>
              </p>
            </div>
          ))}
        </div>
      </section>

      {showCart && <CartModal cartItems={cart} onClose={() => setShowCart(false)} />}

      <Footer />
    </div>
  );
}
