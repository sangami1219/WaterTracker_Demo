const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema({
  name: String,
  phone: String,
  message: String,
  date: { type: Date, default: Date.now }
});

// MUST BE EXACTLY THIS 👇
module.exports = mongoose.model("Contact", contactSchema);
