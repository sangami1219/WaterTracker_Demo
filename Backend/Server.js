// // const express = require("express");
// // const mongoose = require("mongoose");
// // const bodyParser = require("body-parser");
// // const cors = require("cors");

// // const app = express();
// // app.use(bodyParser.json());
// // app.use(cors());
// // mongoose.connect("mongodb://127.0.0.1:27017/waterbottleDB", {
// //     useNewUrlParser: true,
// //     useUnifiedTopology: true
// // })
// // .then(() => console.log("MongoDB Connected ✅"))
// // .catch(err => console.log("MongoDB Connection Error ❌", err));


// // // Order schema
// // const orderSchema = new mongoose.Schema({
// //   name: String,
// //   address: String,
// //   pincode: String,
// //   phone: String,
// //   waterType: String,
// //   quantity: Number,
// //   date: { type: Date, default: Date.now }
// // });

// // const Order = mongoose.model("Order", orderSchema);

// // // API to place order
// // app.post("/api/order", async (req, res) => {
// //   console.log("🔥 Received data from frontend:", req.body);

// //   try {
// //     const newOrder = new Order(req.body);
// //     const savedOrder = await newOrder.save();
// //     console.log("✅ Saved to MongoDB:", savedOrder);

// //     res.json({ message: "Order saved successfully!" });
// //   } catch (err) {
// //     console.log("❌ Error saving to database:", err);
// //     res.status(500).send("Error saving order");
// //   }
// // });

// // // API to get all orders
// // app.get("/api/orders", async (req, res) => {
// //   try {
// //     const orders = await Order.find();
// //     res.status(200).json(orders);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // // Start server
// // app.listen(5000, () => console.log("Server running on port 5000"));


// const express = require("express");
// const mongoose = require("mongoose");
// const bodyParser = require("body-parser");
// const cors = require("cors");

// const app = express();
// app.use(bodyParser.json());
// app.use(cors());

// // Connect MongoDB (fixed: remove unsupported options)
// mongoose.connect("mongodb://127.0.0.1:27017/waterbottleDB")
//     .then(() => console.log("MongoDB Connected ✅"))
//     .catch(err => console.log("MongoDB Connection Error ❌", err));

// // Order schema
// const orderSchema = new mongoose.Schema({
//   name: String,
//   address: String,
//   pincode: String,
//   phone: String,
//   waterType: String,
//   quantity: Number,
//   date: { type: Date, default: Date.now }
// });

// const Order = mongoose.model("Order", orderSchema);

// // API to place order
// app.post("/api/order", async (req, res) => {
//   console.log("🔥 Received data from frontend:", req.body);

//   try {
//     const newOrder = new Order(req.body);
//     const savedOrder = await newOrder.save();
//     console.log("✅ Saved to MongoDB:", savedOrder);

//     res.json({ message: "Order saved successfully!" });
//   } catch (err) {
//     console.log("❌ Error saving to database:", err);
//     res.status(500).send("Error saving order");
//   }
// });

// // API to get all orders
// app.get("/api/orders", async (req, res) => {
//   try {
//     const orders = await Order.find();
//     res.status(200).json(orders);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // Start server
// app.listen(5000, () => console.log("Server running on port 5000"));

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/waterbottleDB")
    .then(() => console.log("MongoDB Connected ✅"))
    .catch(err => console.log("MongoDB Connection Error ❌", err));

// ===== ORDER SCHEMA =====
const orderSchema = new mongoose.Schema({
  name: String,
  address: String,
  pincode: String,
  phone: String,
  waterType: String,
  quantity: Number,
  date: { type: Date, default: Date.now }
});

const Order = mongoose.model("Order", orderSchema);

// API to place order
app.post("/api/order", async (req, res) => {
  console.log("🔥 Received order from frontend:", req.body);

  try {
    const newOrder = new Order(req.body);
    const savedOrder = await newOrder.save();
    console.log("✅ Order saved to MongoDB:", savedOrder);

    res.json({ message: "Order saved successfully!" });
  } catch (err) {
    console.log("❌ Error saving order:", err);
    res.status(500).send("Error saving order");
  }
});

// API to get all orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find();
    res.status(200).json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ===== CONTACT SCHEMA =====
const contactSchema = new mongoose.Schema({
    name: String,
    phone: String,
    message: String,
    date: { type: Date, default: Date.now }
  });
  
  const Contact = mongoose.model("Contacts", contactSchema);
  
  // API to send contact message
  app.post("/api/contact", async (req, res) => {
    console.log("🔥 Received contact message:", req.body);
  
    try {
      const newContact = new Contact(req.body);
      const savedContact = await newContact.save();
      console.log("✅ Message saved to MongoDB:", savedContact);
  
      res.json({ message: "Message sent successfully!" });
    } catch (err) {
      console.log("❌ Error saving message:", err);
      res.status(500).send("Error saving message");
    }
  });
  
  // API to get all contact messages
  app.get("/api/contacts", async (req, res) => {
    try {
      const messages = await Contact.find();
      res.status(200).json(messages);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  


// Start server
app.listen(5000, () => console.log("Server running on port 5000"));
