import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getMessages, postMessage } from "../controllers/chatController.js";

const router = express.Router();

router.get("/messages/:roomId", protect, getMessages);
router.post("/", protect, postMessage);

export default router;
