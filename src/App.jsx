
import React from "react";

import Navbar from "./components/Navbar";
import Home from "./components/home";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Education from "./components/education";
import Contact from "./components/contact";

function App() {
  return (
    <>
      <Navbar />

      <Home />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Contact />

      <footer className="footer">
        <p>© 2026 Your Name. All Rights Reserved.</p>
      </footer>
    </>
  );
}

export default App;
