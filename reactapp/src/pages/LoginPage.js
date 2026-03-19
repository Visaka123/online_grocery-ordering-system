
import React, { useState, useContext } from "react";  // ⬅️ add useContext
import { AuthContext } from "../context/AuthContext"; // ⬅️ import AuthContext

import { useNavigate, Link } from "react-router-dom"; // ✅ use real router

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState({ text: "", type: "" });

  const navigate = useNavigate(); // ✅ real navigation
  const { login } = useContext(AuthContext); // ✅ get login from context

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: "", type: "" });

    if (isLogin) {
      const success = await login(username, password);
      if (success) {
      
        setMessage({ text: "Login successful!", type: "success" });
        navigate("/products"); // ✅ go to products page
      } else {
        setMessage({ text: "Invalid username or password", type: "error" });
      }
    } else {
      try {
        const res = await fetch("http://localhost:8080/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ username, email, password }),
        });

        if (res.ok) {
          setMessage({
            text: "Registration successful! Please login.",
            type: "success",
          });
          setIsLogin(true);
        } else {
          setMessage({ text: "Registration failed.", type: "error" });
        }
      } catch (err) {
        console.error("Signup error:", err);
        setMessage({ text: "Error signing up.", type: "error" });
      }
    }
  };

  return (
    <div className="auth-container">
      {/* TOP NAVIGATION */}
      <div className="auth-top-nav">
        <Link to="/home">Home</Link>
        <Link to="/services">Services</Link>
        <Link to="/about">About Us</Link>
        <Link to="/categories">Categories</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* LOGIN/REGISTER FORM */}
      <div className="auth-content">
        <div className="auth-form-container">
          <h1 className="brand">🥬 Grocery App</h1>
          <h2>{isLogin ? "Welcome Back!" : "Create an Account"}</h2>
          <p className="subtitle">
            {isLogin
              ? "Login to explore fresh groceries near you."
              : "Sign up and enjoy fast grocery delivery at your doorstep."}
          </p>

          {message.text && (
            <div className={`message-box ${message.type}`}>
              {message.text}
            </div>
          )}

          <form className="auth-form" onSubmit={handleSubmit}>
            {!isLogin && (
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            )}
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">{isLogin ? "Login" : "Sign Up"}</button>
          </form>

          <p className="toggle-text">
            {isLogin ? "Not a member?" : "Already have an account?"}{" "}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? "Sign Up" : "Login"}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

// CSS for the component

const style = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap');

body {
  font-family: 'Inter', sans-serif;
  margin: 0;
}

.auth-container {
  min-height: 90vh; /* reduced to leave room above */
  background-image: url("/images/images.png");
  background-size: cover;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  color: white;
  position: relative;
  padding-top: 4rem; /* space for categories/navigation above */
}

/* Dark overlay */
.auth-container::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  pointer-events: none;  /* ✅ overlay won't block clicks */
  z-index: 0;
}

/* Top Navigation */
.auth-top-nav {
  position: absolute;
  top: 1rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 1.5rem;
  z-index: 2;
}

.auth-top-nav a {
  text-decoration: none;
  color: white;
  font-weight: 500;
  transition: color 0.2s;
}

.auth-top-nav a:hover {
  color: #facc15;
}

/* Content */
.auth-content {
  position: relative;
  z-index: 1; /* form above overlay */
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.auth-form-container {
  background: rgba(22, 101, 52, 0.85);
  padding: 2rem 4rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  width: 100%;
  max-width: 450px;
  text-align: center;
}

.brand {
  font-size: 2.5rem;
  margin-bottom: 20px;
  color: #facc15;
}

.auth-form-container h2 {
  font-size: 2rem;
  margin-bottom: 15px;
}

.subtitle {
  margin-bottom: 30px;
  font-size: 1.1rem;
  color: #e5e5e5;
}

.auth-form {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 400px;
  gap: 20px;
}

.auth-form input {
  padding: 16px;
  border-radius: 8px;
  border: none;
  font-size: 1.1rem;
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.auth-form input::placeholder {
  color: rgba(255, 255, 255, 0.7);
}

.auth-form button {
  padding: 16px;
  background: #facc15;
  border: none;
  border-radius: 8px;
  font-weight: bold;
  font-size: 1.1rem;
  cursor: pointer;
  transition: 0.2s;
}

.auth-form button:hover {
  background: #eab308;
}

.toggle-text {
  margin-top: 20px;
  font-size: 1rem;
  text-align: center;
}

.toggle-text span {
  color: #facc15;
  cursor: pointer;
  font-weight: bold;
}

/* Message Box */
.message-box {
  padding: 1rem;
  border-radius: 8px;
  margin-bottom: 1rem;
  font-weight: bold;
  text-align: center;
}

.message-box.success {
  background: #d4edda;
  color: #155724;
}

.message-box.error {
  background: #f8d7da;
  color: #721c24;
}


`;

const styleTag = document.createElement('style');
styleTag.innerHTML = style;
document.head.appendChild(styleTag);
