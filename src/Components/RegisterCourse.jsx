import React from 'react'
import { Link } from "react-router-dom";
function RegisterCourse() {
  const API_URL = import.meta.env.VITE_API_URL;
  return (
    <>
    <h1>Course Register Page</h1>

    <h3>Kickstart with an existing course</h3>
    <form action={`${API_URL}/courses/register`} method='post'>

        <label htmlFor="name">Enter Your name:</label><br/>
        <input type='text' name="name"/><br/><br/>

        <label htmlFor="email">Enter Your EmailId:</label><br/>
        <input type='text' name="emailId"/><br/><br/>

        <label htmlFor="course">Choose a Course</label><br/>
        <select name="coursename" id="course">
            <option value="Java Essentials"> Java Essentials</option>
            <option value="Python for Ml">Python for ML</option>
            <option value="Spring Boot">Spring Boot</option> 
        </select><br/><br/>

        <button type='submit'className='submit-btn'>Submit</button> <br/><br/>
    </form>
    <Link to="/">
          <button className="common-btn">Back To Main Menu</button>
    </Link>
    </>
  )
}

export default RegisterCourse