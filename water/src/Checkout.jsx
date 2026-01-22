// // import React, { useState } from "react";
// // import { useLocation, useNavigate } from "react-router-dom";
// // import "./checkout.css";

// // const Checkout = () => {
// //   const { state } = useLocation();
// //   const navigate = useNavigate();
// //   const { product } = state || {};

// //   const [name, setName] = useState("");
// //   const [address, setAddress] = useState("");
// //   const [pincode, setPincode] = useState("");
// //   const [phone, setPhone] = useState("");
// //   const [payment, setPayment] = useState("COD");
// //   const [upiId, setUpiId] = useState("");

// //   if (!product) return <h2>No product selected</h2>;

// //   const handlePlaceOrder = async () => {
// //     if (!name || !address || !pincode || !phone) {
// //       alert("Please fill all fields ❌");
// //       return;
// //     }

// //     const orderData = {
// //       product,
// //       name,
// //       address,
// //       pincode,
// //       phone,
// //       payment: payment === "COD" ? "Cash on Delivery" : payment + " - " + upiId,
// //       quantity: 1,
// //       deliveryDate: new Date(Date.now() + 3*24*60*60*1000).toLocaleDateString()
// //     };

// //     // Backend save
// //     try {
// //       const response = await fetch("http://localhost:5000/api/order", {
// //         method: "POST",
// //         headers: { "Content-Type": "application/json" },
// //         body: JSON.stringify(orderData)
// //       });

// //       const result = await response.json();
// //       console.log("Backend Response:", result);

// //       if (response.ok) {
// //         // Toast
// //         const toast = document.createElement("div");
// //         toast.className = "order-toast";
// //         toast.innerText = "🎉 Order Placed Successfully!";
// //         document.body.appendChild(toast);

// //         setTimeout(() => {
// //           toast.remove();
// //           navigate("/order-confirmation", { state: { orderData } });
// //         }, 2000);
// //       } else {
// //         alert("❌ Failed to place order");
// //       }

// //     } catch(err) {
// //       console.log("❌ Error:", err);
// //       alert("Server error ❌");
// //     }
// //   };

// //   return (
// //     <div className="checkout-container">
// //       <h2>Checkout</h2>

// //       <div className="checkout-product">
// //         <img src={product.image} alt={product.title} />
// //         <h3>{product.title}</h3>
// //         <p>Price: {product.price}</p>
// //       </div>

// //       <div className="checkout-form">
// //         <input type="text" placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
// //         <input type="text" placeholder="Address" value={address} onChange={e=>setAddress(e.target.value)} />
// //         <input type="text" placeholder="Pincode" value={pincode} onChange={e=>setPincode(e.target.value)} />
// //         <input type="text" placeholder="Phone Number" value={phone} onChange={e=>setPhone(e.target.value)} />

// //         <h4>Payment Method:</h4>
// //         <div className="payment-options">
// //           <label>
// //             <input type="radio" name="payment" value="COD" checked={payment==="COD"} onChange={e=>setPayment(e.target.value)} />
// //             Cash on Delivery
// //           </label>
// //           <label>
// //             <input type="radio" name="payment" value="GPay" checked={payment==="GPay"} onChange={e=>setPayment(e.target.value)} />
// //             Google Pay
// //           </label>
// //           <label>
// //             <input type="radio" name="payment" value="PhonePe" checked={payment==="PhonePe"} onChange={e=>setPayment(e.target.value)} />
// //             PhonePe
// //           </label>
// //         </div>

// //         {(payment==="GPay" || payment==="PhonePe") &&
// //           <input type="text" placeholder="Enter UPI ID / Account Number" value={upiId} onChange={e=>setUpiId(e.target.value)} />
// //         }

// //         <button className="place-order-btn" onClick={handlePlaceOrder}>
// //           Place Order ✅
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Checkout;
// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import "./checkout.css";

// const Checkout = () => {
//   const { state } = useLocation();
//   const navigate = useNavigate();
//   const { product } = state || {};

//   const [name, setName] = useState("");
//   const [address, setAddress] = useState("");
//   const [pincode, setPincode] = useState("");
//   const [phone, setPhone] = useState("");
//   const [payment, setPayment] = useState("COD");
//   const [upiId, setUpiId] = useState("");

//   if (!product) return <h2>No product selected</h2>;

//   const handlePlaceOrder = async () => {
//     if (!name || !address || !pincode || !phone) {
//       alert("Please fill all fields ❌");
//       return;
//     }

//     if ((payment === "GPay" || payment === "PhonePe") && !upiId) {
//       alert("Please enter your UPI ID / Account Number ❌");
//       return;
//     }

//     const orderData = {
//       product,
//       name,
//       address,
//       pincode,
//       phone,
//       payment: payment === "COD" ? "Cash on Delivery" : payment + " - " + upiId,
//       quantity: 1,
//       deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
//     };

//     try {
//       const response = await fetch("http://localhost:5000/api/order", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(orderData),
//       });

//       const result = await response.json();
//       console.log("Backend Response:", result);

//       if (response.ok) {
//         // Toast
//         const toast = document.createElement("div");
//         toast.className = "order-toast";
//         toast.innerText = "🎉 Order Placed Successfully!";
//         document.body.appendChild(toast);

//         setTimeout(() => {
//           toast.remove();
//           navigate("/order-confirmation", { state: { orderData } });
//         }, 2000);
//       } else {
//         alert("❌ Failed to place order");
//       }
//     } catch (err) {
//       console.log("❌ Error:", err);
//       alert("Server error ❌");
//     }
//   };

//   return (
//     <div className="checkout-container">
//       <h2>Checkout</h2>

//       <div className="checkout-product">
//         <img src={product.image} alt={product.title} />
//         <h3>{product.title}</h3>
//         <p>Price: {product.price}</p>
//       </div>

//       <div className="checkout-form">
//         <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
//         <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
//         <input type="text" placeholder="Pincode" value={pincode} onChange={e => setPincode(e.target.value)} />
//         <input type="text" placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} />

//         <h4>Payment Method:</h4>
//         <div className="payment-options">
//           <label>
//             <input type="radio" name="payment" value="COD" checked={payment === "COD"} onChange={e => setPayment(e.target.value)} />
//             Cash on Delivery
//           </label>
//           <label>
//             <input type="radio" name="payment" value="GPay" checked={payment === "GPay"} onChange={e => setPayment(e.target.value)} />
//             Google Pay
//           </label>
//           <label>
//             <input type="radio" name="payment" value="PhonePe" checked={payment === "PhonePe"} onChange={e => setPayment(e.target.value)} />
//             PhonePe
//           </label>
//         </div>

//         {(payment === "GPay" || payment === "PhonePe") && 
//           <input type="text" placeholder="Enter UPI ID / Account Number" value={upiId} onChange={e => setUpiId(e.target.value)} />
//         }

//         {/* Place Order button with same style as other buttons */}
//         <button className="btn place-order-btn" onClick={handlePlaceOrder}>
//           Place Order ✅
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Checkout;

import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./checkout.css";

const Checkout = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { product } = state || {};

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState("COD");
  const [upiId, setUpiId] = useState("");
  const [quantity, setQuantity] = useState(1); // <-- new quantity state

  if (!product) return <h2>No product selected</h2>;

  const handlePlaceOrder = async () => {
    if (!name || !address || !pincode || !phone) {
      alert("Please fill all fields ❌");
      return;
    }

    if ((payment === "GPay" || payment === "PhonePe") && !upiId) {
      alert("Please enter your UPI ID / Account Number ❌");
      return;
    }

    const orderData = {
      product,
      name,
      address,
      pincode,
      phone,
      payment: payment === "COD" ? "Cash on Delivery" : payment + " - " + upiId,
      quantity, // <-- use the selected quantity
      deliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString(),
    };

    try {
      const response = await fetch("http://localhost:5000/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();
      console.log("Backend Response:", result);

      if (response.ok) {
        const toast = document.createElement("div");
        toast.className = "order-toast";
        toast.innerText = "🎉 Order Placed Successfully!";
        document.body.appendChild(toast);

        setTimeout(() => {
          toast.remove();
          navigate("/order-confirmation", { state: { orderData } });
        }, 2000);
      } else {
        alert("❌ Failed to place order");
      }
    } catch (err) {
      console.log("❌ Error:", err);
      alert("Server error ❌");
    }
  };

  const increment = () => setQuantity(quantity + 1);
  const decrement = () => setQuantity(quantity > 1 ? quantity - 1 : 1);

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>

      <div className="checkout-product">
        <img src={product.image} alt={product.title} />
        <h3>{product.title}</h3>
        <p>Price: {product.price}</p>
      </div>

      <div className="checkout-form">
        <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} />
        <input type="text" placeholder="Address" value={address} onChange={e => setAddress(e.target.value)} />
        <input type="text" placeholder="Pincode" value={pincode} onChange={e => setPincode(e.target.value)} />
        <input type="text" placeholder="Phone Number" value={phone} onChange={e => setPhone(e.target.value)} />

        <h4>Payment Method:</h4>
        <div className="payment-options">
          <label>
            <input type="radio" name="payment" value="COD" checked={payment === "COD"} onChange={e => setPayment(e.target.value)} />
            Cash on Delivery
          </label>
          <label>
            <input type="radio" name="payment" value="GPay" checked={payment === "GPay"} onChange={e => setPayment(e.target.value)} />
            Google Pay
          </label>
          <label>
            <input type="radio" name="payment" value="PhonePe" checked={payment === "PhonePe"} onChange={e => setPayment(e.target.value)} />
            PhonePe
          </label>
        </div>

        {(payment === "GPay" || payment === "PhonePe") && 
          <input type="text" placeholder="Enter UPI ID / Account Number" value={upiId} onChange={e => setUpiId(e.target.value)} />
        }

        {/* Quantity Selector */}
        <div className="quantity-container">
          <button onClick={decrement} className="quantity-btn">−</button>
          <span className="quantity">{quantity}</span>
          <button onClick={increment} className="quantity-btn">+</button>
        </div>

        <button className="btn place-order-btn" onClick={handlePlaceOrder}>
          Place Order ✅
        </button>
      </div>
    </div>
  );
};

export default Checkout;
