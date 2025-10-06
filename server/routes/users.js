const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Middleware: verify token
const verify = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ msg: "Unauthorized" });
  const token = auth.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

// Get all users
router.get("/", verify, async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// Delete user
router.delete("/:id", verify, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

// Update user
router.put("/:id", verify, async (req, res) => {
  const { name, email, phone, age, fatherNumber } = req.body;
  await User.findByIdAndUpdate(req.params.id, { name, email, phone, age, fatherNumber });
  res.json({ msg: "Updated" });
});

module.exports = router;
