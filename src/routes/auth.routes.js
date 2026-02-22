// routes/auth.routes.js

const express = require("express");
const router = express.Router();

const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middleware/auth.middleware");
const rbacMiddleware = require("../middleware/rbac.middleware");

// Register user (ADMIN only)
router.post(
  "/register",
  authMiddleware,
  rbacMiddleware("ADMIN"),
  authController.register
);

// Login
router.post("/login", authController.login);

// Get current user
router.get("/me", authMiddleware, authController.getMe);

module.exports = router;