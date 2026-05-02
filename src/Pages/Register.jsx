import { useState } from "react";
import "./Register.css";
import Topic from "../assets/Topic.png";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [dob, setDob] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [showPassword, setShowPassword] = useState(false); // ✅ NEW

  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    const user = { name, dob, phoneNumber, email, password };

    localStorage.setItem("user", JSON.stringify(user));

    alert("User Registered Successfully ✅");

    setName("");
    setDob("");
    setPhoneNumber("");
    setEmail("");
    setPassword("");

    navigate("/");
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

      <div className="reg-page">
        <form className="reg-card" onSubmit={handleRegister}>
          <h2 className="reg-title">Create Account</h2>

          <input className="reg-input" type="text" placeholder="Full Name"
            value={name} required onChange={(e) => setName(e.target.value)} />

          <input className="reg-input" type="date"
            value={dob} required onChange={(e) => setDob(e.target.value)} />

          <input className="reg-input" type="tel" placeholder="Phone Number"
            value={phoneNumber} maxLength={10} required
            onChange={(e) => setPhoneNumber(e.target.value.replace(/[^0-9]/g, ""))} />

          <input className="reg-input" type="email" placeholder="Email"
            value={email} required onChange={(e) => setEmail(e.target.value)} />

          {/* 🔥 PASSWORD WITH EYE */}
          <div className="password-field">
            <input
              className="reg-input"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              required
              onChange={(e) => setPassword(e.target.value)}
            />

            <span
              className="eye-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>

          <button type="submit" className="reg-btn">
            Register
          </button>

          <p className="reg-msg">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </form>
      </div>
    </>
  );
}