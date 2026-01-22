// // import React, { useState } from "react";
// // import { useNavigate } from "react-router-dom";
// // import "./ForgotPassword.css";

// // const ForgotPassword = () => {
// //   const [email, setEmail] = useState("");
// //   const [error, setError] = useState("");
  
// //   const navigate = useNavigate();

// //   const handleSubmit = (e) => {
// //     e.preventDefault();

// //     const savedEmail = localStorage.getItem("savedEmail");

// //     if (!savedEmail) {
// //       setError("No account found! Please Sign Up first ❌");
// //       return;
// //     }

// //     if (email !== savedEmail) {
// //       setError("Email does not match any account ❌");
// //       return;
// //     }

// //     // Store for OTP page
// //     localStorage.setItem("resetEmail", email);

// //     // Redirect to OTP page
// //     navigate("/otp");
// //   };

// //   return (
// //     <div className="login-container">
// //       <h2>Forgot Password</h2>

// //       <form onSubmit={handleSubmit}>
// //         <input
// //           type="email"
// //           className="glow-input"
// //           placeholder="Enter Registered Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //           required
// //         />

// //         {error && <p style={{ color: "red", fontSize: "14px" }}>{error}</p>}

// //         <button type="submit" className="login-btn glow-btn">
// //           Send OTP 📩
// //         </button>
// //       </form>

// //       <button className="signup-btn" onClick={() => navigate("/login")}>
// //         Back to Login
// //       </button>
// //     </div>
// //   );
// // };

// // export default ForgotPassword;


// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./ForgotPassword.css";

// const ForgotPassword = () => {
//   const [email, setEmail] = useState("");
//   const navigate = useNavigate();

//   const handleReset = (e) => {
//     e.preventDefault();

//     const savedEmail = localStorage.getItem("savedEmail");

//     if (email === savedEmail) {
//       alert("Email verified successfully! 🎉 Now reset your password.");
//       navigate("/reset-password");  // (if you create reset page next)
//     } else {
//       alert("Email not found ❌ Please enter the correct registered email.");
//     }
//   };

//   return (
//     <div className="forgot-container">
//       <h2>Forgot Password?</h2>

//       <form onSubmit={handleReset}>
//         <input
//           type="email"
//           placeholder="Enter Registered Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />

//         <button type="submit" className="reset-btn">
//           Verify Email
//         </button>
//       </form>

//       <button className="back-btn" onClick={() => navigate("/login")}>
//         ⬅ Back to Login
//       </button>
//     </div>
//   );
// };

// export default ForgotPassword;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleVerify = (e) => {
    e.preventDefault();

    const savedEmail = localStorage.getItem("savedEmail");

    if (email === savedEmail) {
      alert("Email verified ✔ Click OK to reset password");
      navigate("/reset-password");
    } else {
      alert("Email not found ❌ Please enter the email used during signup");
    }
  };

  return (
    <div className="forgot-container">
      <h1>Laksmi Agency Website</h1>
      <h2>Forgot Password</h2>

      <form onSubmit={handleVerify}>
        <input
          type="text"
          placeholder="Enter your registered email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Verify Email ✔</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
