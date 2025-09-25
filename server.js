import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import threadRoutes from "./routes/threadRoutes.js";
import userRoutes from "./routes/userRoutes.js";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/threads", threadRoutes);
app.use("/api/users", userRoutes);

const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Real-time messaging
io.on("connection", (socket) => {
  console.log("Socket connected", socket.id);
  socket.on("joinRoom", (roomId) => socket.join(roomId));
  socket.on("chatMessage", (msg) => io.to(msg.roomId).emit("chatMessage", msg));
});

const PORT = process.env.PORT || 4000;
server.listen(PORT, () => console.log(`Server running on ${PORT}`));
