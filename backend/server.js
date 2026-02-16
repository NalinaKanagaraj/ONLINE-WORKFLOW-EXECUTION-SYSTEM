import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import http from "http";
import { Server } from "socket.io";

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import activityRoutes from "./routes/activityRoutes.js";

dotenv.config();

const app = express();
const server = http.createServer(app); // important

// Socket.IO setup
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

export { io }; // export to use inside routes

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
  res.send("✅ CourseFlow Backend Running 🚀");
});

app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/activity", activityRoutes);

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
