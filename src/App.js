// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';

// Import Pages
import Home from './pages/home.js';
import Skills from './pages/skills.js';
import Education from './pages/Education.js';
import Hobbies from './pages/Hobbies.js';

function App() {
  return (
    <Router>
      {/* Navbar is now here */}
      <nav className="navbar">
        <NavLink to="/" className="nav-link" end>Home</NavLink>
        <NavLink to="/education" className="nav-link">Education</NavLink>
        <NavLink to="/skills" className="nav-link">Skills</NavLink>
        <NavLink to="/hobbies" className="nav-link">Hobbies</NavLink>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/education" element={<Education />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/hobbies" element={<Hobbies />} />
        </Routes>
      </main>

      {/* Footer is now here */}
      <footer className="footer">
        <p>Connect with me:</p>
        <a href="https://www.linkedin.com/in/Shreyash-B-734939165/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="https://www.instagram.com/ShreyashB" target="_blank" rel="noopener noreferrer">Instagram</a>
      </footer>
    </Router>
  );
}

export default App;