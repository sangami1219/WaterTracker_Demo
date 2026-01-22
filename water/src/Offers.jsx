import React, { useState } from "react";
import "./Offers.css";

const Offers = () => {
  const offersList = [
    {
      title: "💦 Buy 2 Bottles, Get 1 Free!",
      desc: "Perfect for families who buy water regularly.",
      details: `
        ✔ Offer Type: Buy 2, Get 1  
        ✔ Bottle Size: 1 Litre  
        ✔ Best For: Family use, office use  
        ✔ Extra Benefit: Free delivery included  
        ✔ Combo Details: 2 bottles purchase = 1 free bottle  
      `
    },
    {
      title: "🛒 Free Delivery Above ₹500",
      desc: "No delivery charges on bigger orders!",
      details: `
        ✔ Minimum Order Value: ₹500  
        ✔ Service Area: Within 10 KM  
        ✔ Delivery Time: 30 - 45 mins  
        ✔ Best For: Monthly stock-up  
        ✔ Bonus: Express delivery free  
      `
    },
    {
      title: "🎉 20% Off On Monthly Subscriptions",
      desc: "Save monthly by subscribing.",
      details: `
        ✔ Discount: Flat 20% off  
        ✔ Bottle Size Options: 1L, 5L, 20L  
        ✔ Best For: Apartments, offices  
        ✔ Refill Cycle: Weekly / Bi-weekly  
        ✔ Benefit: Extra 1 bottle free every month  
      `
    },
    {
      title: "🍹 Summer Special Pack",
      desc: "Stay cool with summer hydration packs.",
      details: `
        ✔ Pack Size: 6 bottles  
        ✔ Best For: Heat season  
        ✔ Bottle Feature: Extra chilled, insulated  
        ✔ Kids Safe: Yes  
        ✔ Bonus: Free cooling gel pack  
      `
    },
    {
      title: "💧 Eco-Friendly Bottles",
      desc: "Reusable bottles for green lovers.",
      details: `
        ✔ Bottle Material: 100% eco-friendly  
        ✔ Best For: Students, office workers  
        ✔ Durability: Long lasting  
        ✔ Free Gift: Stainless cap  
        ✔ Colours Available: Green, Blue, Grey  
      `
    },
    {
      title: "🎁 Free Gift On Orders Above ₹1000",
      desc: "Exciting gifts for higher value orders.",
      details: `
        ✔ Minimum Amount: ₹1000  
        ✔ Free Gift: Sipper bottle / Keychain  
        ✔ Best For: Bulk order  
        ✔ Gift Type: Random  
        ✔ Delivery Charge: Free  
      `
    },
    {
      title: "🥤 Kids Combo Pack",
      desc: "Cute bottles and healthy hydration for kids.",
      details: `
        ✔ For Age: 3 - 12 years  
        ✔ Bottle Capacity: 500ml  
        ✔ Special Feature: Anti-spill cap  
        ✔ Designs Available: Cartoon printed  
        ✔ Bonus: Free stickers  
      `
    },
    {
      title: "🌟 Premium Mineral Water",
      desc: "Best quality hydration.",
      details: `
        ✔ Purity Level: 99.9%  
        ✔ Suitable For: Gym, athletes  
        ✔ Bottle Size: 1L  
        ✔ Taste: Extra smooth  
        ✔ Bonus: Free cooler bag  
      `
    },
    {
      title: "🎊 Party Puff Discount",
      desc: "Perfect for parties and events.",
      details: `
        ✔ Pack: 24 bottles per box  
        ✔ Best For: Birthday/Marriage functions  
        ✔ Bottle Type: Chill-ready  
        ✔ Extra: Icebox available  
        ✔ Discount: 10% extra for bulk  
      `
    },
    {
      title: "🧊 Ice Cold Bottles",
      desc: "Instant cool refreshment.",
      details: `
        ✔ Temperature: 1°C cold  
        ✔ Best For: Outdoor work, travel  
        ✔ Bottle Size: 750 ml  
        ✔ Feature: Double insulated  
        ✔ Bonus: Free Ice pack  
      `
    },
    {
      title: "💛 Family Pack Deals",
      desc: "Enough water for the whole family.",
      details: `
        ✔ Pack Size: 12 bottles  
        ✔ Bottle Size: 1L  
        ✔ Best For: Homes with 3+ members  
        ✔ Extra: 1 sipper free  
        ✔ Delivery: Free  
      `
    },
    {
      title: "🌈 Rainbow Water Bottles",
      desc: "Colorful bottles for everyone.",
      details: `
        ✔ Colors: Red, Blue, Pink, Yellow  
        ✔ Best For: School, gym  
        ✔ Bottle Size: 600ml  
        ✔ Feature: UV-protection  
        ✔ Bonus: Free name sticker  
      `
    }
  ];

  const [selectedOffer, setSelectedOffer] = useState(null);

  const showParty = () => {
    const emoji = document.createElement("div");
    emoji.innerHTML = "🎉";
    emoji.className = "party-pop";
    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 1000);
  };

  const openOffer = (offer) => {
    setSelectedOffer(offer);
    showParty();
  };

  return (
    <div className="offers-container">
      <h1>💧 Special Water Offers 💧</h1>
      <p className="subtitle">Grab your refreshing deals now!</p>

      <div className="offers-grid">
        {offersList.map((offer, index) => (
          <div key={index} className="offer-card">
            <h3>{offer.title}</h3>
            <p>{offer.desc}</p>
            <button className="offers-btn" onClick={() => openOffer(offer)}>
              Grab Now
            </button>
          </div>
        ))}
      </div>

      {selectedOffer && (
        <div className="modal-overlay" onClick={() => setSelectedOffer(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedOffer.title}</h2>
            <p>{selectedOffer.desc}</p>

            <div className="offer-full-details">
              {selectedOffer.details.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>

            <button className="close-btn" onClick={() => setSelectedOffer(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Offers;
