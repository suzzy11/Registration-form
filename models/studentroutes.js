
// const express = require("express");
// const router = express.Router();

// const Student = require("../models/Student");

// // GET: Retrieve all students
// router.get("/", async (req, res) => {
//     try {
//         const students = await Student.find().sort({ createdAt: -1 });
//         res.json(students);
//     } catch (error) {
//         res.status(500).json({ message: "Failed to fetch students" });
//     }
// });

// // POST: Save a new student
// router.post("/", async (req, res) => {
//     try {
//         const { name, dob, subject } = req.body;

//         if (!name?.trim() || !dob || !subject) {
//             return res.status(400).json({
//                 message: "All fields are required"
//             });
//         }

//         const student = await Student.create({
//             name: name.trim(),
//             dob,
//             subject
//         });

//         res.status(201).json(student);

//     } catch (error) {
//         res.status(400).json({
//             message: "Could not save student"
//         });
//     }
// });

// // DELETE: Delete a student
// router.delete("/:id", async (req, res) => {
//     try {
//         const student = await Student.findByIdAndDelete(req.params.id);

//         if (!student) {
//             return res.status(404).json({
//                 message: "Student not found"
//             });
//         }

//         res.json({ message: "Student deleted successfully" });

//     } catch (error) {
//         res.status(400).json({
//             message: "Invalid student ID"
//         });
//     }
// });

// module.exports = router;
