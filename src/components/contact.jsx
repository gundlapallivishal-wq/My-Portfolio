
import React from "react";

function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="section-title">Contact Me</h2>

      <p className="section-subtitle">
        Feel free to connect with me for opportunities
        and collaborations.
      </p>

      <div className="contact-info">
        <p>
          Email: 25011cseai0129@aiml.suh.edu.in
        </p>

        <p>
          GitHub: github.com/gundlapallivishal-wq
        </p>

        <p>
          LinkedIn: linkedin.com/in/vishal
        </p>
      </div>

      <a
        href="mailto:your.email@example.com"
        className="btn"
      >
        Send Me an Email
      </a>
    </section>
  );
}

export default Contact;
