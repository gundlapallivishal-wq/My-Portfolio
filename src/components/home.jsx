
import React from "react";

function Home() {
  return (
    <section id="home" className="home">
      <div className="home-content">
        <p className="intro">HELLO, I'M</p>

        <h1>Gundlapalli Vishal</h1>

        <h2>Aspiring AI Analyst</h2>

        <p>
          I am an engineering graduate passionate about
          Artificial Intelligence, Machine Learning and
          Data Analytics. I enjoy building projects and
          learning new technologies.
        </p>

        <div className="home-buttons">
          <a href="#projects" className="btn">View Projects</a>
          <a href="#contact" className="btn secondary">Contact Me</a>
        </div>
      </div>
    </section>
  );
}

export default Home;
