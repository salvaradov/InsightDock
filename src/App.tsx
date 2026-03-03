
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Dashboard from './Components/Dashboard'
import LoginPage from "./pages/Registro_Login/LoginPage";
import SignUpPage from "./pages/Registro_Login/SignUpPage";


function App() {
  

  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Dashboard/>} />
        <Route path="/login" element={<LoginPage/>} />
        <Route path="/register" element={<SignUpPage/>} />
        
      </Routes>

    </Router>
  );
}

export default App
