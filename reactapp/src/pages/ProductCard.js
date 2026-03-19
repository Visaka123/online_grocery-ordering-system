import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState("1 kg");

  const discountPercent = product.discount || 20; 
  const oldPrice = Math.round(product.price / (1 - discountPercent / 100));

  return (
    <div className="bg-white shadow rounded-xl p-4 hover:shadow-lg transition relative">
      {/* Discount badge */}
      <div className="absolute top-2 left-2 bg-green-700 text-white text-xs font-bold px-2 py-1 rounded">
        {discountPercent}% OFF
      </div>

      {/* Product Image */}
      <div className="h-40 flex justify-center items-center mb-3">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-full object-contain"
        />
      </div>

      {/* Product Info */}
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-500">{product.description}</p>

      {/* Delivery badge */}
      <div className="flex items-center text-xs text-yellow-700 font-semibold mt-1">
        <span className="bg-yellow-100 px-2 py-1 rounded-full">⏱ 5 MINS</span>
      </div>

      {/* Quantity Dropdown */}
      <select
        className="mt-3 w-full border rounded p-2 text-sm"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
      >
        <option>1 kg</option>
        <option>500 g</option>
        <option>250 g</option>
      </select>

      {/* Price Section */}
      <div className="mt-2">
        <span className="font-bold text-lg text-gray-900">₹{product.price}</span>{" "}
        <span className="text-gray-400 line-through">₹{oldPrice}</span>
      </div>

      {/* Add to Cart Button */}
      <button
        onClick={() => addToCart({ ...product, quantity })}
        className="mt-3 w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
      >
        Add to Cart
      </button>
    </div>
  );
}
