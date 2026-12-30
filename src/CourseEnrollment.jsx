
import React, { useState } from "react";
import "./CourseEnrollment.css";

function CourseEnrollment() {
  const [studentName, setStudentName] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const [enrolledCourses, setEnrolledCourses] = useState([]);

  const courses = [
    "Full Stack Development",
    "Data Science",
    "Cloud Computing",
    "Artificial Intelligence",
    "Cyber Security",
    "Web Development"
  ];

  const handleEnroll = (e) => {
    e.preventDefault();

    if (studentName.trim() === "" || selectedCourse === "") {
      alert("Please fill all the fields!");
      return;
    }

    const alreadyEnrolled = enrolledCourses.some(
      (item) =>
        item.studentName.toLowerCase() === studentName.trim().toLowerCase() &&
        item.course === selectedCourse
    );

    if (alreadyEnrolled) {
      alert("You are already enrolled in this course!");
      return;
    }

    const newEnrollment = {
      id: Date.now(),
      studentName: studentName.trim(),
      course: selectedCourse
    };

    setEnrolledCourses([...enrolledCourses, newEnrollment]);

    setStudentName("");
    setSelectedCourse("");

    alert("Course enrolled successfully!");
  };

  const removeCourse = (id) => {
    setEnrolledCourses(
      enrolledCourses.filter((item) => item.id !== id)
    );
  };

  return (
    <div className="enrollment-container">

      <div className="enrollment-card">
        <h1>Course Enrollment System</h1>

        <p className="subtitle">
          Register and enroll in your favourite courses
        </p>

        <form onSubmit={handleEnroll}>

          <label>Student Name</label>
          <input
            type="text"
            placeholder="Enter student name"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            required
          />

          <label>Select Course</label>
          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            required
          >
            <option value="">-- Choose a Course --</option>

            {courses.map((course, index) => (
              <option key={index} value={course}>
                {course}
              </option>
            ))}
          </select>

          <button type="submit" className="enroll-btn">
            Enroll Now
          </button>

        </form>
      </div>

      <div className="enrolled-list">
        <h2>Enrolled Students & Courses</h2>

        {enrolledCourses.length === 0 ? (
          <p className="empty-message">
            No students enrolled yet.
          </p>
        ) : (
          enrolledCourses.map((item) => (
            <div className="course-item" key={item.id}>

              <div>
                <h3>{item.studentName}</h3>
                <p>{item.course}</p>
              </div>

              <button
                className="remove-btn"
                onClick={() => removeCourse(item.id)}
              >
                Remove
              </button>

            </div>
          ))
        )}

        <h3 className="total-count">
          Total Enrollments: {enrolledCourses.length}
        </h3>
      </div>

    </div>
  );
}

export default CourseEnrollment;
