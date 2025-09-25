import express from "express";
import { getAllUsers } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Secure endpoint with JWT middleware
router.get("/", protect, getAllUsers);

export default router;
