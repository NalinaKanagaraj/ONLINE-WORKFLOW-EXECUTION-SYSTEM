import express from "express"
import Course from "../models/Course.js"

const router = express.Router()

// CREATE COURSE
router.post("/", async (req, res) => {
  try {
    const course = await Course.create(req.body)
    res.status(201).json(course)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// GET ALL COURSES
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find()
    res.json(courses)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
