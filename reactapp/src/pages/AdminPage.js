import React, { useState, useContext } from "react";
import { ProductContext } from "../context/ProductContext";
import "./AdminPage.css";

function AdminPage() {
  const { frontendProducts, setFrontendProducts } = useContext(ProductContext);

  const [form, setForm] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    discount: "",
    imageUrl: "",
    description: "",
    time: "", // e.g., "5 MINS"
  });

  const [editId, setEditId] = useState(null);

  // Dummy users/vendors (local)
  const [users] = useState([
    { id: 1, name: "Visaka", role: "User" },
    { id: 2, name: "John", role: "Vendor" },
  ]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddOrUpdateProduct = (e) => {
    e.preventDefault();

    if (editId) {
      setFrontendProducts(
        frontendProducts.map((p) =>
          p.id === editId
            ? {
                ...p,
                ...form,
                price: parseFloat(form.price),
                stock: parseInt(form.stock),
                discount: parseInt(form.discount || 0),
              }
            : p
        )
      );
      setEditId(null);
    } else {
      const newProduct = {
        ...form,
        id: Date.now(),
        price: parseFloat(form.price),
        stock: parseInt(form.stock),
        discount: parseInt(form.discount || 0),
      };
      setFrontendProducts([...frontendProducts, newProduct]);
    }

    setForm({
      name: "",
      category: "",
      price: "",
      stock: "",
      discount: "",
      imageUrl: "",
      description: "",
      time: "",
    });
  };

  const handleEdit = (product) => {
    setForm(product);
    setEditId(product.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setFrontendProducts(frontendProducts.filter((p) => p.id !== id));
    }
  };

  return (
    <div className="admin-container">
      <h1 className="admin-title">Admin Dashboard</h1>
      <p className="admin-subtitle">Manage users, vendors, and products dynamically from here.</p>

      {/* Users Section */}
      <section className="admin-section">
        <h2>Manage Users</h2>
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td>
                <td>{u.name}</td>
                <td>{u.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Vendors Section */}
      <section className="admin-section">
        <h2>Manage Vendors</h2>
        <ul>
          <li>Vendor 1 - Active</li>
          <li>Vendor 2 - Pending</li>
        </ul>
      </section>

      {/* Product Form */}
      <section className="admin-section">
        <h2>Manage Products</h2>
        <form className="admin-form" onSubmit={handleAddOrUpdateProduct}>
          <input
            type="text"
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="category"
            placeholder="Category"
            value={form.category}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price (₹)"
            value={form.price}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="stock"
            placeholder="Stock Quantity"
            value={form.stock}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="discount"
            placeholder="Discount (%)"
            value={form.discount}
            onChange={handleChange}
          />
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            value={form.imageUrl}
            onChange={handleChange}
          />
          <input
            type="text"
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
          />
          <input
            type="text"
            name="time"
            placeholder="Time (e.g., 5 MINS)"
            value={form.time}
            onChange={handleChange}
          />
          <button type="submit" className="add-btn">
            {editId ? "Update Product" : "Add Product"}
          </button>
        </form>

        {/* Product Table */}
        {frontendProducts.length === 0 ? (
          <p>No products added yet.</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Description</th>
                <th>Time</th>
                <th>Price (₹)</th>
                <th>Stock</th>
                <th>Discount</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {frontendProducts.map((p) => (
                <tr key={p.id}>
                  <td>
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="product-img" />
                    ) : (
                      "No Image"
                    )}
                  </td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{p.description}</td>
                  <td>{p.time}</td>
                  <td>₹{p.price}</td>
                  <td>{p.stock}</td>
                  <td>{p.discount}%</td>
                  <td>
                    <button className="btn-edit" onClick={() => handleEdit(p)}>
                      Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(p.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}

export default AdminPage;
