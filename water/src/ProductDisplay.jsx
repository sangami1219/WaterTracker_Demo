// import React, { useState } from "react";
// import { useParams } from "react-router-dom";
// import "./product.css";

// const productData = {
//   // Water products
//   300: {
//     title: "300ml Fresh Water Bottle",
//     price: "₹150",
//     discount: "5%",
//     stock: "Available",
//     expiry: "12 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Water+300ml",
//     rating: 4.2,
//     quality: "High"
//   },
//   500: {
//     title: "500ml Mineral Water",
//     price: "₹200",
//     discount: "10%",
//     stock: "Available",
//     expiry: "10 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Water+500ml",
//     rating: 4.5,
//     quality: "High"
//   },
//   1000: {
//     title: "1 Litre Pure Water",
//     price: "₹100",
//     discount: "12%",
//     stock: "Limited Stock",
//     expiry: "8 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Water+1L",
//     rating: 4.0,
//     quality: "Medium"
//   },
//   2000: {
//     title: "2 Litre Family Water Pack",
//     price: "₹200",
//     discount: "15%",
//     stock: "In Stock",
//     expiry: "6 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Water+2L",
//     rating: 4.8,
//     quality: "High"
//   },

//   // Juice / Soft drink products
//   3001: {
//     title: "Orange Juice 300ml",
//     price: "₹120",
//     discount: "5%",
//     stock: "Available",
//     expiry: "6 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Orange+Juice",
//     rating: 4.5,
//     quality: "High"
//   },
//   3002: {
//     title: "Blackcurrant Juice 300ml",
//     price: "₹130",
//     discount: "8%",
//     stock: "Limited Stock",
//     expiry: "6 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Blackcurrant+Juice",
//     rating: 4.2,
//     quality: "High"
//   },
//   3003: {
//     title: "7Up 300ml",
//     price: "₹60",
//     discount: "5%",
//     stock: "Available",
//     expiry: "12 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=7Up",
//     rating: 4.0,
//     quality: "Medium"
//   },
//   3004: {
//     title: "Paneer Juice 300ml",
//     price: "₹140",
//     discount: "10%",
//     stock: "Available",
//     expiry: "6 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Paneer+Juice",
//     rating: 4.3,
//     quality: "High"
//   },
//   3005: {
//     title: "Mango Juice 300ml",
//     price: "₹150",
//     discount: "12%",
//     stock: "Limited Stock",
//     expiry: "6 Months",
//     packing: "Plastic Bottle",
//     returnPolicy: "Return accepted within 1 month",
//     image: "https://via.placeholder.com/260?text=Mango+Juice",
//     rating: 4.6,
//     quality: "High"
//   }
// };

// const ProductDisplay = () => {
//   const { id } = useParams();
//   const product = productData[id];

//   const [cartAdded, setCartAdded] = useState(false);
//   const [wishlistAdded, setWishlistAdded] = useState(false);
//   const [message, setMessage] = useState("");

//   if (!product) {
//     return (
//       <h2 style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
//         Product Not Found
//       </h2>
//     );
//   }

//   const handleSubmit = () => {
//     if (message.trim() !== "") {
//       alert(`Message Sent: ${message}`);
//       setMessage("");
//     } else {
//       alert("Please write a message before submitting!");
//     }
//   };

//   return (
//     <div className="product-container">
//       <img src={product.image} alt="Product" className="product-image" />

//       <h2 className="product-title">{product.title}</h2>

//       <div className="product-details">
//         <p><b>Price:</b> {product.price}</p>
//         <p><b>Discount:</b> {product.discount}</p>
//         <p><b>Stock:</b> {product.stock}</p>
//         <p><b>Expiry Date:</b> {product.expiry}</p>
//         <p><b>Packing:</b> {product.packing}</p>
//         <p><b>Return Policy:</b> {product.returnPolicy}</p>
//         <p><b>Rating:</b> {product.rating} ⭐</p>
//         <p><b>Quality:</b> {product.quality}</p>
//       </div>

//       <div className="product-buttons">
//         <button
//           className="cart-btn"
//           onClick={() => setCartAdded(!cartAdded)}
//         >
//           {cartAdded ? "✅ Added" : "Add to Cart"}
//         </button>
//         <button
//           className="wishlist-btn"
//           onClick={() => setWishlistAdded(!wishlistAdded)}
//         >
//           {wishlistAdded ? "❤️ Added" : "Add to Wishlist"}
//         </button>
//       </div>

//       <textarea
//         className="message-box"
//         placeholder="Write your message here..."
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//       ></textarea>
//       <button className="Submit-btn" onClick={handleSubmit}>
//         Submit
//       </button>
//     </div>
//   );
// };

// export default ProductDisplay;
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./product.css";

const productData = {
  // Water products
  300: {
    title: "300ml Fresh Water Bottle",
    price: "₹150",
    discount: "5%",
    stock: "Available",
    expiry: "12 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://5.imimg.com/data5/SELLER/Default/2025/8/539142381/VW/AG/DC/42332280/300ml-bristo-packed-drinking-water-bottle.jpg",
    rating: 4.2,
    quality: "High"
  },
  500: {
    title: "500ml Mineral Water",
    price: "₹200",
    discount: "10%",
    stock: "Available",
    expiry: "10 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/8/QB/FW/RT/42069570/img-20210309-wa0025.jpg",
    rating: 4.5,
    quality: "High"
  },
  1000: {
    title: "1 Litre Pure Water",
    price: "₹100",
    discount: "12%",
    stock: "Limited Stock",
    expiry: "8 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/7/QO/QV/PY/4637409/oxygreen-mineral-water-bottle-500ml.jpeg",
    rating: 4.0,
    quality: "Medium"
  },
  2000: {
    title: "2 Litre Family Water Pack",
    price: "₹200",
    discount: "15%",
    stock: "In Stock",
    expiry: "6 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://5.imimg.com/data5/ANDROID/Default/2025/9/541439666/MC/NQ/ZM/160085480/product-jpeg-500x500.jpg",
    rating: 4.8,
    quality: "High"
  },

  // Juice / Soft drink products
  3001: {
    title: "Orange Juice 200ml",
    price: "₹230",
    discount: "5%",
    stock: "Available",
    expiry: "6 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "data:image/jpeg;base64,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",
    rating: 4.5,
    quality: "High"
  },
  3002: {
    title: "Cola Juice 200ml",
    price: "₹230",
    discount: "8%",
    stock: "Limited Stock",
    expiry: "6 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "data:image/jpeg;base64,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",
    rating: 4.2,
    quality: "High"
  },
  3003: {
    title: "7Up 200ml",
    price: "₹230",
    discount: "5%",
    stock: "Available",
    expiry: "12 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtEbgiPaVULEYWSA0vXOz6kF3uCEy8wk7mJg&s",
    rating: 4.0,
    quality: "Medium"
  },
  3004: {
    title: "Paneer Juice 200ml",
    price: "₹230",
    discount: "10%",
    stock: "Available",
    expiry: "6 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://img.thecdn.in/284860/1676079037403_SKU-0020_0.jpg?format=webp",
    rating: 4.3,
    quality: "High"
  },
  3005: {
    title: "Mango Juice 200ml",
    price: "₹230",
    discount: "12%",
    stock: "Limited Stock",
    expiry: "6 Months",
    packing: "Plastic Bottle",
    returnPolicy: "Return accepted within 1 month",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2eLhWMwpe2Gd_nhsDAq0_GTJYCjwE78bWKw&s",
    rating: 4.6,
    quality: "High"
  }
};

const ProductDisplay = () => {
  const { id } = useParams();
  const product = productData[id];
  const navigate = useNavigate();

  const [cartAdded, setCartAdded] = useState(false);
  const [message, setMessage] = useState("");
  

  if (!product) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px", color: "red" }}>
        Product Not Found
      </h2>
    );
  }

  const handleBuyNow = () => {
    navigate("/checkout", { state: { product } });
  };

  const handleSubmit = () => {
    if (message.trim() !== "") {
      alert(`Message Sent: ${message}`);
      setMessage("");
    } else {
      alert("Please write a message before submitting!");
    }
  };

  return (
    <div className="product-container">
      <img src={product.image} alt="Product" className="product-image" />

      <h2 className="product-title">{product.title}</h2>

      <div className="product-details">
        <p><b>Price:</b> {product.price}</p>
        <p><b>Discount:</b> {product.discount}</p>
        <p><b>Stock:</b> {product.stock}</p>
        <p><b>Expiry Date:</b> {product.expiry}</p>
        <p><b>Packing:</b> {product.packing}</p>
        <p><b>Return Policy:</b> {product.returnPolicy}</p>
        <p><b>Rating:</b> {product.rating} ⭐</p>
        <p><b>Quality:</b> {product.quality}</p>
      </div>

      <div className="product-buttons">
        <button
          className="cart-btn"
          onClick={() => setCartAdded(!cartAdded)}
        >
          {cartAdded ? "✅ Added" : "Add to Cart"}
        </button>

        <button className="buy-btn" onClick={handleBuyNow}>
          Buy Now 💳
        </button>
        <a href="/offers">
  <button className="offers-btn"> Offers 🎁</button>
</a>


      </div>
      

      <textarea
        className="message-box"
        placeholder="Write your message here..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      ></textarea>

      <button className="Submit-btn" onClick={handleSubmit}>
        Submit
      </button>
    </div>
  );
};

export default ProductDisplay;
