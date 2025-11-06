import React from 'react';
import './css/Contact.css'

const Contact = () => {
  return (
    <div className="contact-container">
      <h2>Contact Me</h2>
      <p>
        Hello, I'm <strong>Rekha</strong> — a B.Tech IT student passionate about
        Artificial Intelligence, Machine Learning, and Coding.
      </p>

      <p>Let’s connect on:</p>

      <div className="social-links">
        <a
          href="https://www.linkedin.com/feed/"
          target="_blank"
          rel="noopener noreferrer"
          className="linkedin"
        >
          LinkedIn
        </a>
        

        <a
          href="https://github.com/RekhaRaja25"
          target="_blank"
          rel="noopener noreferrer"
          className="github"
        >
          GitHub
        </a>
      </div>

      <p className="email">
        📧 Email:{' '}
        <a href="rekharaja765@gmail.com">
          your.email@example.com
        </a>
      </p>
    </div>
  );
};

export default Contact;
