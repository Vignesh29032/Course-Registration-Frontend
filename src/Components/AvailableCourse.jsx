import React from 'react'
import  { useEffect, useState } from "react";
import { Link } from "react-router-dom";
function AvailableCourse() {
    const [courses, setCourses] = useState([]);
    const API_URL = import.meta.env.VITE_API_URL;
  useEffect(() => {
    fetch(`${API_URL}/courses`)
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.log(err));
  }, []);

  return (
     <>

     <div className="course-container">
      <h2>Available Courses</h2>

      <table className="course-table">
        <thead>
          <tr >
            <th>Course ID</th>
            <th>Course Name</th>
            <th>Duration (Weeks)</th>
            <th>Trainer</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.courseId}>
              <td>{course.courseId}</td>
              <td>{course.courseName}</td>
              <td>{course.durationIntWeeks}</td>
              <td>{course.trainer}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

        <Link to="/">
              <button className="common-btn">Back To Main Menu</button>
        </Link>
        </>
  )
}

export default AvailableCourse