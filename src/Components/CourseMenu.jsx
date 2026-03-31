import React from "react";
import { Link } from "react-router-dom";


function CourseMenu() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Course Registration Menu</h2>

      <div style={{ display: "flex", gap: "20px", justifyContent: "center" }}>
        
        <Link to="/register-course">
          <button className="common-btn">Register Course</button>
        </Link>

        <Link to="/available-courses">
          <button className="common-btn">Available Courses</button>
        </Link>

        <Link to="/enrolled-courses">
          <button className="common-btn">Enrolled Courses</button>
        </Link>

      </div>
      </div>
  )
}

export default CourseMenu