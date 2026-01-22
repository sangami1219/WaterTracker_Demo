import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./resetPassword.css";

const ResetPassword = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleReset = (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match ❌");
      return;
    }

    // Update password in localStorage
    localStorage.setItem("savedPassword", newPassword);
    alert("Password reset successful ✔ Please login with new password");
    navigate("/login");
  };

  return (
    <div className="reset-container">
      <h1>Laksmi Agency Website</h1>
      <h2>Reset Password</h2>

      <form onSubmit={handleReset}>
        <input
          type="password"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm New Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit">Reset Password ✔</button>
      </form>
    </div>
  );
};

export default ResetPassword;
