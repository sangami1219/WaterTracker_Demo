import React, { useState } from "react";
import "./FAQ.css";

const FAQ = () => {
  const faqs = [
    {
      question: "How can I place an order?",
      answer: "You can place an order directly from our website by visiting the Product Display page, selecting your water pack, and completing checkout.",
    },
    {
      question: "What are your delivery timings?",
      answer: "We deliver from 8 AM to 8 PM, Monday to Saturday. Same-day delivery is available for orders placed before 5 PM.",
    },
    {
      question: "Can I cancel or change my order?",
      answer: "Yes, you can cancel or modify your order within 2 hours of placing it by contacting our customer support.",
    },
    {
      question: "Do you offer subscription plans?",
      answer: "Yes, we have weekly and monthly subscription plans for regular water delivery. Visit the Subscription page for details.",
    },
    {
      question: "How do I contact customer support?",
      answer: "You can contact us via the Live Chat button below, email, or phone. Our team is ready to assist you.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h1 className="faq-title">Frequently Asked Questions</h1>

      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div key={index} className="faq-item">
            <div
              className={`question ${openIndex === index ? "active" : ""}`}
              onClick={() => toggleFAQ(index)}
            >
              {faq.question}
              <span className="toggle-symbol">{openIndex === index ? "-" : "+"}</span>
            </div>
            {openIndex === index && <div className="answer">{faq.answer}</div>}
          </div>
        ))}
      </div>

      {/* WhatsApp Live Chat Button */}
      <a
  href="https://web.whatsapp.com/send?phone=919876543210&text=Hello%20I%20need%20support"
  target="_blank"
  rel="noopener noreferrer"
  className="floating-chat"
>
  💬 Live Chat
</a>
    </div>
  );
};

export default FAQ;
