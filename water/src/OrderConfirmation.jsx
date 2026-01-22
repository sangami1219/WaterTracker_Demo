import React from "react";
import { useLocation, Link } from "react-router-dom";
import "./orderconfirmation.css";

const OrderConfirmation = () => {
  const { state } = useLocation();
  const { orderData } = state || {};

  if (!orderData) return <h2>No order found!</h2>;

  return (
    <div className="order-container">
      <h2>Order Confirmed ✅</h2>

      <div className="order-product">
        <img src={orderData.product.image} alt={orderData.product.title} />
        <div className="product-info">
          <h3>{orderData.product.title}</h3>
          <p><b>Price:</b> {orderData.product.price}</p>
          <p><b>Discount:</b> {orderData.product.discount}</p>
        </div>
      </div>

      <div className="delivery-info">
        <h4>Delivery Details:</h4>
        <p><b>Name:</b> {orderData.name}</p>
        <p><b>Address:</b> {orderData.address}</p>
        <p><b>Pincode:</b> {orderData.pincode}</p>
        <p><b>Phone:</b> {orderData.phone}</p>
        <p><b>Payment:</b> {orderData.payment}</p>
        <p><b>Estimated Delivery:</b> {orderData.deliveryDate}</p>
      </div>

      <div className="order-status">
        <h4>Order Status:</h4>
        <div className="status-timeline">
          <div className="status completed">✅ Packed</div>
          <div className="status completed">🚚 Shipped</div>
          <div className="status">📦 Delivered</div>
        </div>
      </div>

      <Link 
  to="/track-order" 
  state={{ orderData }}
  style={{ textDecoration: "none" }}  // ✨ Remove underline
>
  <button className="track-btn">Track My Order 🚚</button>
</Link>

<Link 
  to="/home"
  style={{ textDecoration: "none" }}  // ✨ Remove underline
>
  <button className="back-home-btn">Back to Home 🏠</button>
</Link>

    </div>
  );
};

export default OrderConfirmation;
