import React from "react";
import "./about.css";
import { Link } from "react-router-dom";   // ⭐ IMPORTANT: Link imported

const AboutUs = () => {
  return (
    <div className="about-container">

      {/* HEADER SECTION */}
      <div className="about-header">
        <h1 className="about-title">About Lakshmi Agency Supply</h1>
        <p className="about-subtitle">
          Pure • Safe • Trusted Drinking Water Delivered to Your Home & Office
        </p>
      </div>

      {/* MAIN CONTENT */}
      <div className="about-content">

        <div className="about-box">
          <h2>Who We Are</h2>
          <p>
            We are a trusted water supply company delivering high-quality drinking
            water across the city for more than <b>10+ years</b>.  
            Our mission is simple: to provide pure, safe and affordable water 
            for every family.
          </p>
        </div>

        <div className="about-box">
          <h2>What We Provide</h2>
          <ul>
            <li>✔ 300ml – 2L Water Bottles</li>
            <li>✔ 20 Litres Water Cans for Home & Office</li>
            <li>✔ Mineral, RO & Pure Drinking Water</li>
            <li>✔ Soft Drinks & Fresh Juices</li>
            <li>✔ Bulk Orders for Events & Functions</li>
          </ul>
        </div>

        <div className="about-box">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>💧 100% Purified & Tested Drinking Water</li>
            <li>🚚 Fast & Reliable Door Delivery</li>
            <li>💰 Best Price Guaranteed</li>
            <li>⭐ Trusted by 5000+ Happy Customers</li>
            <li>📦 Same Day Delivery for 20L Water Cans</li>
          </ul>
        </div>

        {/* 20 LITRE SECTION */}
        <div className="about-box">
          <h2>20 Litres Water Can – Available!</h2>
          <p>
            We also supply 20L Water Cans for homes, hostels, PGs, 
            offices & shops.  
            If you need daily/weekly supply, we provide subscription plans as well.
          </p>
        </div>

        {/* CONTACT SECTION WITH LINK */}
        <Link 
          to="/contact" 
          style={{ textDecoration: "none", color: "inherit" }}   // 👈 No underline, same color
        >
          <div className="contact-box" style={{ cursor: "pointer" }}>
            <h2>📞 Contact Us</h2>
            <p>For any water orders or enquiries:</p>
            <p className="contact-info">📱 Phone: <b>+91 9976924046</b></p>
            <p className="contact-info">📧 Email: <b>support@lakshmiewater.com</b></p>
            <p className="contact-info">📍 Location: Tamil Nadu, India</p>
          </div>
        </Link>

      </div>
    </div>
  );
};

export default AboutUs;
