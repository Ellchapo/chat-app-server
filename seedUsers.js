// seedUsers.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./models/User.js";

dotenv.config(); // loads MONGO_URI from .env

const MONGO_URI = process.env.MONGO_URI;

const seedUsers = async () => {
  try {
    await mongoose.connect(MONGO_URI);

    // Optional: clear existing demo users first
    await User.deleteMany({ email: /@demo\.com$/ });

    const demoUsers = Array.from({ length: 10 }).map((_, i) => ({
      username: `DemoUser${i + 1}`,
      email:    `demo${i + 1}@demo.com`,
      password: "password123",   // will be hashed by the pre-save hook
    }));

    await User.insertMany(demoUsers);

    console.log("✅ 10 demo users created successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding users:", err);
    process.exit(1);
  }
};

seedUsers();
