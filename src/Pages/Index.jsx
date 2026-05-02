import { useState } from "react";
import "./Login.css";
import Topic from "../assets/Topic.png";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please register first ❌");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      localStorage.setItem("isLoggedIn", "true");
      alert("Login successful ✅");
      navigate("/Home");
    } else {
      alert("Invalid email or password ❌");
    }
  };

  return (
    <>
      <nav className="navbarr">
        <div className="logo-container">
          <img className="logo" src={Topic} alt="Logo" />
          <h1 className="brand">
            Cloth <span className="highlight">Hand</span>
          </h1>
        </div>

        <div className="nav-right">
          <input className="search" type="search" placeholder="Search..." />
          <Link to="/profile" className="login-btn">👤</Link>
        </div>
      </nav>

      <div className="login-container">
        <form className="login-box" onSubmit={handleLogin}>
          <h2>Login</h2>

          <input type="email" placeholder="Enter Email" value={email} required onChange={(e) => setEmail(e.target.value)} />

          <input type="password" placeholder="Enter Password" value={password} required onChange={(e) => setPassword(e.target.value)} />

        <button type="submit" className="login">Login</button> 

          <p>New User? <Link to="/register">Register</Link></p>
        </form>
      </div>
    </>
  );
}