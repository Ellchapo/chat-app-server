// controllers/threadController.js
import Message from "../models/Message.js";

export const getThreads = async (req, res) => {
  try {
    const userId = req.user._id;

    // Find distinct roomIds where this user has messages
    const threads = await Message.find({ sender: userId })
      .populate("roomId")
      .populate("sender", "username email");

    res.json(threads);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
