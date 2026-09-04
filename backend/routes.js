const express = require("express");
const router = express.Router();
const db = require("./db");


// ================= LOGIN =================

// LOGIN
router.post("/login", (req, res) => {
  console.log("Login data received:", req.body);

  const { usn, department, semester } = req.body;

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

  db.query(query, [usn, department, semester], (err, result) => {
    if (err) {
      console.log("Database error:", err);
      return res.status(500).json({
        success: false,
        message: "Database error"
      });
    }

    console.log("Login result:", result);

    if (result.length === 0) {
      return res.json({
        success: false,
        message: "Invalid details"
      });
    }

    res.json({
      success: true,
      student_id: result[0].student_id,
      name: result[0].name,
      usn: result[0].usn,
      department: result[0].dept_name,
      semester: result[0].semester
    });
  });
});


// ================= GET STUDENT RESULT =================

// GET STUDENT RESULT
router.get("/student-result/:id", (req, res) => {
  const student_id = req.params.id;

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


// ================= TEST ROUTE =================

router.get("/", (req, res) => {

  res.send("API Working");

});


module.exports = router;