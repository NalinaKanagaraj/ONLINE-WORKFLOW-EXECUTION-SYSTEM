import express from "express";
import Activity from "../models/Activity.js";

const router = express.Router();

// GET all activity logs
router.get("/", async (req, res) => {
  try {
    const logs = await Activity.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 });

    res.json(logs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
