const express = require("express");
const router = express.Router();

const {
  register,
  login,
  logout,
  getMe,
  getUsers,
} = require("../controllers/authController");
const protect = require("../middlewares/authMiddleware");

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);
router.get("/getMe", protect, getMe);
router.get("/getUsers", protect, getUsers);

module.exports = router;
