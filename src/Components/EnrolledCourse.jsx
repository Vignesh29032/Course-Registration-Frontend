import React from 'react'
import { Link } from "react-router-dom";
import  { useEffect, useState } from "react";
function EnrolledCourse() {
      const [courses, setCourses] = useState([]);
    const API_URL = import.meta.env.VITE_API_URL;
      useEffect(() => {
        fetch(`${API_URL}/courses/enrolled`)
          .then((res) => res.json())
          .then((data) => setCourses(data))
          .catch((err) => console.log(err));
      }, []);

  return (
     <>
        <div className="Enrolledcourse-container">
      <h2>Enrolled Courses</h2>

      <table className="course-table">
        <thead>
          <tr >
            <th>Person ID</th>
            <th>Person Name</th>
            <th>Email Id</th>
            <th>Course Name</th>
          </tr>
        </thead>

        <tbody>
          {courses.map((course) => (
            <tr key={course.id}>
              <td>{course.id}</td>
              <td>{course.name}</td>
              <td>{course.emailId}</td>
              <td>{course.coursename}</td>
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

export default EnrolledCourse