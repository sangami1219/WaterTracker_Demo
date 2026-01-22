import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Username cannot be empty ❌";
    const gmailRegex = /^[a-z0-9._]+@gmail\.com$/;
    if (!gmailRegex.test(email)) newErrors.email = "Only lowercase Gmail allowed ❌";
    if (!/^\d{10}$/.test(phone)) newErrors.phone = "Phone must be 10 digits ❌";
    const passRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{6,}$/;
    if (!passRegex.test(password)) newErrors.password = "Password must have: One Capital Letter, One Number, One Special Symbol, 6+ chars ❌";
    if (password !== confirmPassword) newErrors.confirmPassword = "Passwords do not match ❌";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // Save data
    localStorage.setItem("savedUsername", name);
    localStorage.setItem("savedEmail", email);
    localStorage.setItem("savedPassword", password);

    // Show toast
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
      navigate("/login");
    }, 2000);
  };

  return (
    <div className="signup-container">
      <h1>Laksmi Agency Website</h1>
      <h2>Sign Up</h2>

      <form onSubmit={handleSignup}>
        <input type="text" placeholder="Username" value={name} onChange={e => setName(e.target.value)} />
        {errors.name && <p className="error">{errors.name}</p>}

        <input type="text" placeholder="Email (only gmail.com)" value={email} onChange={e => setEmail(e.target.value)} />
        {errors.email && <p className="error">{errors.email}</p>}

        <input type="number" placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} />
        {errors.phone && <p className="error">{errors.phone}</p>}

        <div className="password-box">
          <input type={showPassword ? "text" : "password"} placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
          <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "👁️" : "🙈"}
          </span>
        </div>
        {errors.password && <p className="error">{errors.password}</p>}

        <input type="password" placeholder="Confirm Password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
        {errors.confirmPassword && <p className="error">{errors.confirmPassword}</p>}

        <button type="submit" disabled={!name || !email || !phone || !password || !confirmPassword}>
          Register ✔
        </button>
      </form>

      {/* Toast rendered via React state */}
      {showToast && <div className="toast-success">Sign Up Successfully ✔</div>}
    </div>
  );
};

export default Signup;
