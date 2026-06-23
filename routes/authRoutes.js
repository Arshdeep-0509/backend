const express = require("express");
const {
  registerUser,
  loginUser,
  getProfile,
  getProfileLists,
  logoutUser,
} = require("../controllers/authController");

const { protect, adminOnly } = require("../middlewares/authMiddleware");

const router = express.Router();

// public routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);

// protected route
router.get("/profile", protect, getProfile);

// admin only route
router.get("/profilelists", protect, adminOnly, getProfileLists);

module.exports = router;