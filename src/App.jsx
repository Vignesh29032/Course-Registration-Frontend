import { useState } from 'react'
import './App.css'
import CourseMenu from './Components/CourseMenu'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RegisterCourse from './Components/RegisterCourse';
import AvailableCourse from './Components/AvailableCourse';
import EnrolledCourse from './Components/EnrolledCourse';

function App() {


  return (
   <>
  <BrowserRouter>
      <Routes>
        <Route path="/" element={<CourseMenu />} />
        <Route path="/register-course" element={<RegisterCourse/>} />
        <Route path="/available-courses" element={<AvailableCourse/>} />
        <Route path="/enrolled-courses" element={<EnrolledCourse/>} />
      </Routes>
    </BrowserRouter>
   </>
  )
}

export default App
