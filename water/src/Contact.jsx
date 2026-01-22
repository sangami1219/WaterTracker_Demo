import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [status, setStatus] = useState("");
  const [mapUrl, setMapUrl] = useState(
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3910.434510498355!2d77.03228087480548!3d11.017363889129154!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba859e7b1a5f06d%3A0x50a6ae39b2182ec1!2sKongu%20Engineering%20College!5e0!3m2!1sen!2sin!4v1702812345678"
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
  
    const name = e.target[0].value;
    const phone = e.target[1].value;
    const message = e.target[2].value;
  
    try {
      const res = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, phone, message }),
      });
  
      const data = await res.json();
  
      if (data.message) {
        setStatus("Message Sent Successfully!");
  
        // clear form inputs
        e.target.reset();
  
        setTimeout(() => setStatus(""), 3000);
      }
    } catch (error) {
      console.log("Error:", error);
      setStatus("Failed to send message");
      setTimeout(() => setStatus(""), 3000);
    }
  };
  

  // ⭐ SEARCH LOCATION LOGIC ⭐
  const handleSearch = (event) => {
    const query = event.target.value.toLowerCase();

    if (query === "perundurai") {
      setMapUrl(
        "https://www.google.com/maps?q=Perundurai&output=embed"
      );
    } else if (query === "erode") {
      setMapUrl(
        "https://www.google.com/maps?q=Erode&output=embed"
      );
    } else if (query === "aval poondurai") {
      setMapUrl(
        "https://www.google.com/maps?q=Aval+Poondurai&output=embed"
      );
    } else if (query === "vellodu") {
      setMapUrl(
        "https://www.google.com/maps?q=Vellodu&output=embed"
      );
    }
  };

  return (
    <div className="contact-wrapper">

      <h1 className="main-title">Contact Us</h1>

      <div className="contact-container">

        {/* CONTACT INFO */}
        <div className="contact-info">
          <h2>Agency Information</h2>

          <div className="info-item"><span>📍</span> Address: Aval poondurai, Erode</div>
          <div className="info-item"><span>🏢</span> Agency Name: Laksmi Agency</div>
          <div className="info-item"><span>📞</span> Phone: +91 9876543210</div>
          <div className="info-item"><span>🚨</span> Emergency: 7395812737</div>
          <div className="info-item"><span>📮</span> Pincode: 638115</div>
        </div>

        {/* SEND MESSAGE FORM */}
        <div className="contact-form">
          <h2>Send a Message</h2>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="text" placeholder="Phone Number" required />
            <textarea placeholder="Enter your message..." required></textarea>
            <button type="submit">Send Message</button>
          </form>

          {status && <p className="success-msg">{status}</p>}
        </div>
      </div>

      {/* MAP */}
      <div className="map-box">
        <iframe src={mapUrl} allowFullScreen="" loading="lazy"></iframe>
      </div>

      {/* SEARCH BOX */}
      <div className="map-search">
        <h3>Search Location</h3>
        <input
          type="text"
          placeholder="Type: perundurai, erode, aval poondurai, vellodu"
          onChange={handleSearch}
        />
      </div>

    </div>
  );
};

export default Contact;
