
import React from "react";

function Projects() {
  const projects = [
    {
      title: "AI Study Assistant",
      description:
        "An AI-based application that helps students understand topics, create short notes and practice questions.",
      tech: "Python, AI, Machine Learning"
    },
    {
      title: "Student Performance Predictor",
      description:
        "A machine learning project that predicts student performance using academic information.",
      tech: "Python, Pandas, NumPy, Scikit-learn"
    },
    {
      title: "Personal Portfolio Website",
      description:
        "A responsive personal website to showcase my skills, education and projects.",
      tech: "React.js, JavaScript, CSS"
    }
  ];

  return (
    <section id="projects" className="section">
      <h2 className="section-title">My Projects</h2>

      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span>{project.tech}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
