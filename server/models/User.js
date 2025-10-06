const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String }, // Only for normal register/login
  phone: { type: String },
  age: { type: Number },
  fatherNumber: { type: String },
  googleId: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);
