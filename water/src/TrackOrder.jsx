import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./trackorder.css";

const TrackOrder = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { orderData } = state || {};

  const steps = ["Packed", "Shipped", "Out for Delivery", "Delivered"];
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    // Auto progress every 2.5s
    const interval = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  if (!orderData) return <h2>No order found!</h2>;

  return (
    <div className="track-container">
      <h2>🚚 Track My Order</h2>
      <p>Order for: <b>{orderData.name}</b></p>
      <p>Product: <b>{orderData.product.title}</b></p>

      {/* Delivery Animation */}
      <div className="delivery-animation">
        <div
          className="delivery-person"
          style={{ left: `${(currentStep / (steps.length - 1)) * 100}%` }}
        >
          🏃‍♂️
        </div>
      </div>

      <div className="timeline">
        {steps.map((step, index) => (
          <div
            key={index}
            className={`step ${index <= currentStep ? "completed" : ""}`}
          >
            {index < currentStep ? "✅" : "⏳"} {step}
          </div>
        ))}
      </div>

      <div className="delivery-info">
        <p><b>Address:</b> {orderData.address}</p>
        <p><b>Phone:</b> {orderData.phone}</p>
        <p><b>Estimated Delivery:</b> {orderData.deliveryDate}</p>
      </div>

      <button className="back-home-btn" onClick={() => navigate("/home")}>
        Back to Home 🏠
      </button>
    </div>
  );
};

export default TrackOrder;
   