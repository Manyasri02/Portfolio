import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import './index.css'; // Make sure this is included

function App() {
  const [darkMode, setDarkMode] = useState(false);

  // Toggle dark class on body
  useEffect(() => {
    document.body.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <>
      {/* Toggle Button */}
      {/* Dark Mode Toggle */}
<div className="dark-toggle-container">
  <label className="toggle-switch">
    <input
      type="checkbox"
      checked={darkMode}
      onChange={() => setDarkMode(!darkMode)}
    />
    <span className="slider"></span>
  </label>
</div>


      {/* Portfolio Sections */}
      <div>
        <Navbar />
        <section id="home">
          <Hero />
        </section>
        <section id="about" className="section about">
          <About />
        </section>
        <section id="education" className="section education">
        <Education />
        </section>

        <section id="projects" className="section projects">
          <Projects />
        </section>
        <section id="skills" className="section skills">
          <Skills />
        </section>
        <section id="achievements" className="section">
          <Achievements />
        </section>
        <section id="contact" className="section contact">
          <Contact />
        </section>
      </div>
    </>
  );
}

export default App;
