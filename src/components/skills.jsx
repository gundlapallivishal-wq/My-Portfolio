
import React from "react";

function Skills() {
  const skills = [
    "Python",
    "Java",
    "JavaScript",
    "HTML",
    "CSS",
    "React.js",
    "Machine Learning",
    "Pandas",
    "NumPy",
    "Git & GitHub"
  ];

  return (
    <section id="skills" className="section">
      <h2 className="section-title">My Skills</h2>

      <p className="section-subtitle">
        Technologies and tools I am learning and working with.
      </p>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
