CREATE DATABASE IF NOT EXISTS student_system;
USE student_system;

CREATE TABLE IF NOT EXISTS departments (
  dept_id INT AUTO_INCREMENT PRIMARY KEY,
  dept_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS students (
  student_id INT AUTO_INCREMENT PRIMARY KEY,
  usn VARCHAR(20) NOT NULL UNIQUE,
  name VARCHAR(100) NOT NULL,
  dept_id INT,
  semester INT,
  CONSTRAINT fk_students_department
    FOREIGN KEY (dept_id) REFERENCES departments(dept_id)
);

CREATE TABLE IF NOT EXISTS courses (
  course_id INT AUTO_INCREMENT PRIMARY KEY,
  course_code VARCHAR(20) NOT NULL UNIQUE,
  course_name VARCHAR(100) NOT NULL,
  credits INT NOT NULL
);

CREATE TABLE IF NOT EXISTS results (
  result_id INT AUTO_INCREMENT PRIMARY KEY,
  student_id INT,
  course_id INT,
  marks_obtained INT,
  grade VARCHAR(2),
  result_date DATE,
  remarks VARCHAR(100),
  CONSTRAINT fk_results_student
    FOREIGN KEY (student_id) REFERENCES students(student_id),
  CONSTRAINT fk_results_course
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);

CREATE TABLE IF NOT EXISTS faculty (
  faculty_id INT AUTO_INCREMENT PRIMARY KEY,
  faculty_name VARCHAR(100) NOT NULL,
  course_id INT,
  CONSTRAINT fk_faculty_course
    FOREIGN KEY (course_id) REFERENCES courses(course_id)
);
