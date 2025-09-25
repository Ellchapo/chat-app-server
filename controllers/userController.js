import User from "../models/User.js";

// GET /api/users  →  returns all users (minus password)
export const getAllUsers = async (req, res) => {
  try {
    // Optionally you can exclude the currently logged-in user:
    // const users = await User.find({ _id: { $ne: req.user._id } }).select("-password");

    const users = await User.find().select("-password"); // exclude password field
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
