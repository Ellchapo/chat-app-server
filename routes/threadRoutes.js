// routes/threadRoutes.js
import express from "express";
import { getThreads } from "../controllers/threadController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.get("/", protect, getThreads);

export default router;
