import Landing from "../components/Landing";
import Home from "../components/Home";
import About from "../components/About";
import Login from "../components/Login";
import Signup from "../components/Signup";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from "../components/Contact";
import Courses from "../components/Courses";
import Facilities from "../components/Facilities";
import { useState } from "react";

export default function AppRouter() {
  const [user,setUser]=useState(null);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Home" element={<Home/>}/>
        <Route path="/About" element={<About/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/courses" element={<Courses/>}/>
        <Route path="/login" element={<Login setUser={setUser}/>}/>
        <Route path="/signup" element={<Signup/>}/>
        <Route path="/facilities" element={<Facilities/>}/>
      </Routes>
    </BrowserRouter>
  );
}
