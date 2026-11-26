import React from "react";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h2>Portfolio</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      <section id="home" className="home">
        <div>
          <h3>Hello, I'm</h3>
          <h1>Prabakaran G</h1>
          <h2>Java Full Stack Developer</h2>
          <p>
            I am a passionate developer learning modern
            web technologies and building creative projects.
            I am a pursuing by ENgineering degree B.E.ece
          </p>
          <a href="#contact" className="btn">Contact Me</a>
        </div>
        <div className="profile">
          <img src="/prabaxx.jpg" className="profile-img" />
        </div>
      </section>

      <section id="about" className="section">
        <h1>About Me</h1>
        <p>
          I completed my learning in HTML, CSS and JavaScript
          and currently learning Java Full Stack Development.
          I have completed BE Electronics and Communication
          Engineering at SRM Valliammai Engineering College.
        </p>
      </section>

     <section id="skills" className="section">
  <h1>My Skills</h1>
  <div className="cards">
    <div className="card">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" className="skill-img" />
      HTML
    </div>
    <div className="card">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" className="skill-img" />
      CSS
    </div>
    <div className="card">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" className="skill-img" />
      JavaScript
    </div>
    <div className="card">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" className="skill-img" />
      React JS
    </div>
    <div className="card">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" className="skill-img" />
      Java
    </div>
    <div className="card">
      <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg" className="skill-img" />
      Bootstrap
    </div>
  </div>
</section>

      <section id="projects" className="section">
        <h1>My Projects</h1>
        <div className="cards">
          <div className="project">
            <h2>Portfolio Website</h2>
            <p>Personal responsive portfolio using React</p>
          </div>
          <div className="project">
            <h2>Billing System</h2>
            <p>Billing page using HTML, CSS and JavaScript.</p>
          </div>
          <div className="project">
            <h2>Login Form</h2>
            <p>Login and validation using JavaScript</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h1>Contact Me</h1>
        <p>Email: sgpraba28@gmail.com</p>
        <p>Phone:9345213961</p>
        <a href="mailto:yourmail@gmail.com" className="btn">
          Send Email
        </a>
      </section>

      <footer>
        <p>© 2026 Prabakaran G | All Rights Reserved</p>
      </footer>
    </div>
  );
}

export default App;