const express = require("express");
const router = express.Router();
const {
  updateProfile,
  deleteResume,
  getPublicProfile,
} = require("../controllers/userController");

const { protect } = require("../middlewares/authMiddleware");



// Protected routes
router.put("/profile", protect, updateProfile);
router.delete("/resume", protect, deleteResume);

// Public route
router.get("/:id", getPublicProfile);

module.exports = router;
