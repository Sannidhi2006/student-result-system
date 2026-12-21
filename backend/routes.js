const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();
const db = require("./db");

// LOGIN
router.post("/login", (req, res) => {
  const { usn, department, semester } = req.body;

  const normalizedUsn = typeof usn === "string" ? usn.trim().toUpperCase() : "";
  const normalizedDepartment = typeof department === "string"
    ? department.trim().toUpperCase()
    : "";
  const normalizedSemester = Number(semester);

  if (!normalizedUsn || !normalizedDepartment
      || !Number.isInteger(normalizedSemester)
      || normalizedSemester < 1 || normalizedSemester > 8) {
    return res.status(400).json({
      success: false,
      message: "USN, department, and semester (1-8) are required"
    });
  }

  const query = `
    SELECT
      students.student_id,
      students.name,
      students.usn,
      departments.dept_name,
      students.semester
    FROM students
    JOIN departments
    ON students.dept_id = departments.dept_id
    WHERE LOWER(students.usn) = LOWER(?)
    AND LOWER(departments.dept_name) = LOWER(?)
    AND students.semester = ?
  `;

  db.query(
    query,
    [normalizedUsn, normalizedDepartment, normalizedSemester],
    (err, result) => {
    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({
        success: false,
        message: "Database error"
      });
    }

    if (result.length === 0) {
      return res.status(401).json({
        success: false,
        message: "Invalid details"
      });
    }

    // Create secure login token
    const token = jwt.sign(
      {
        student_id: result[0].student_id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h"
      }
    );

    res.json({
      success: true,
      token: token,
      student_id: result[0].student_id,
      name: result[0].name,
      usn: result[0].usn,
      department: result[0].dept_name,
      semester: result[0].semester
    });
    }
  );
});


// GET STUDENT RESULT
router.get("/student-result", (req, res) => {

  // Check Authorization header
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      success: false,
      message: "Authentication required"
    });
  }

  // Get token
  const token = authHeader.split(" ")[1];

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }

  // Get student ID from the verified token
  const student_id = decoded.student_id;

  const query = `
    SELECT
      courses.course_code,
      courses.course_name,
      courses.credits,
      results.marks_obtained,
      results.grade,
      results.result_date,
      results.remarks
    FROM results
    JOIN courses
    ON results.course_id = courses.course_id
    WHERE results.student_id = ?
  `;

  db.query(query, [student_id], (err, result) => {
    if (err) {
      console.log("Result error:", err);
      return res.status(500).json({
        success: false,
        message: "Error fetching results"
      });
    }

    let total = 0;

    result.forEach(r => {
      total += r.marks_obtained;
    });

    const percentage =
      result.length > 0
        ? (total / (result.length * 100)) * 100
        : 0;

    res.json({
      success: true,
      data: result,
      percentage: percentage.toFixed(2)
    });
  });
});


// TEST ROUTE
router.get("/", (req, res) => {
  res.send("API Working");
});

module.exports = router;
