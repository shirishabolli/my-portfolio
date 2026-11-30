
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="tag">WELCOME TO MY PORTFOLIO ✨</p>

        <h1>
          Hi, I'm <span>Shirisha Bolli</span>
        </h1>

        <h2>Frontend Developer</h2>

        <p className="hero-description">
          I am an aspiring IT professional passionate about creating
          beautiful, creative and user-friendly websites.
          I love learning new technologies and building projects.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            Explore My Work
          </a>
          <a href="#contact" className="outline-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer"
             aria-label="GitHub"><Github /></a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer"
             aria-label="LinkedIn"><Linkedin /></a>
          <a href="mailto:your-email@example.com"
             aria-label="Email"><Mail /></a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="profile-circle">
          <div className="profile-inner">
            <span>SB</span>
            <p>Creative Developer</p>
          </div>
        </div>
        <div className="floating-card card-one">💻 Web Developer</div>
        <div className="floating-card card-two">✨ Creative Thinker</div>
      </div>

      <a href="#about" className="scroll-down">
        <ArrowDown /> Scroll Down
      </a>
    </section>
  );
}

export default Hero;
