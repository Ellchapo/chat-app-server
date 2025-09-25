import Message from "../models/Message.js";

export const getMessages = async (req, res) => {
  const { roomId } = req.params;
  try {
    const messages = await Message.find({ roomId }).populate("sender", "username");
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const postMessage = async (req, res) => {
  const { roomId, text } = req.body;
  try {
    const message = await Message.create({
      roomId,
      text,
      sender: req.user._id,
    });
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
