import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Personal from "./components/Personal";
import Business from "./components/Buisness";
import Company from "./components/Company";
import LearnMore from "./components/Learnmore";
import Career from "./components/Career";
import SignUp from "./components/SignUp";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path="/personal" element={<Personal />} />
        <Route path="/business" element={<Business />} />
        <Route path="/company" element={<Company />} />
        <Route path="/LearnMore" element={<LearnMore/>}/>
        <Route path="/Career" element={<Career/>}/>
      </Routes>
    </Router>
  );
}
