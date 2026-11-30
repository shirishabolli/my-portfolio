
import "./App.css";
import { useState } from "react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const skills = [
    ["🌐", "HTML5", "Building website structure"],
    ["🎨", "CSS3", "Creative and responsive styling"],
    ["⚡", "JavaScript", "Interactive web experiences"],
    ["⚛️", "ReactJS", "Modern frontend development"],
    ["💻", "C / C++", "Programming fundamentals"],
    ["🔥", "Firebase", "Authentication and database basics"],
  ];

  const projects = [
    {
      number: "01",
      icon: "🛡️",
      name: "SHE-SAFE",
      type: "Women Safety Application",
      description:
        "A women safety application designed to provide emergency assistance, safety information, medical support and helpful resources.",
      tech: ["Next.js", "React", "Firebase"],
    },
    {
      number: "02",
      icon: "👗",
      name: "StyleNest",
      type: "Fashion E-Commerce",
      description:
        "A fashion shopping website concept where users can explore clothing collections, add products to their cart and manage wishlists.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      number: "03",
      icon: "🌷",
      name: "BloomBasket",
      type: "Online Flower Shop",
      description:
        "An online flower shopping platform featuring beautiful flowers, bouquets, shopping cart functionality and an easy shopping experience.",
      tech: ["React", "CSS", "JavaScript"],
    },
  ];

  const navItems = ["Home", "About", "Skills", "Projects", "Education", "Contact"];

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">SHIRISHA<span>.</span></a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-text">
          <div className="available">
            <span className="status-dot"></span>
            ASPIRING FRONTEND DEVELOPER
          </div>

          <p className="hello">HELLO, WORLD! 👋</p>

          <h1>
            I'm <span>Shirisha</span><br />
            I create things<br />
            for the <span className="gradient-text">web.</span>
          </h1>

          <p className="hero-description">
            An enthusiastic IT graduate with a passion for frontend
            development, creative design and technology. I enjoy
            transforming ideas into beautiful digital experiences.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">
              Explore My Work ↗
            </a>
            <a href="#contact" className="btn-secondary">
              Let's Connect
            </a>
          </div>

          <div className="hero-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="mailto:your-email@example.com">Email ↗</a>
          </div>
        </div>

        <div className="hero-art">
          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-card">
            <div className="profile-avatar">SB</div>
            <h2>Shirisha Bolli</h2>
            <p>Frontend Developer</p>
            <div className="profile-line"></div>
            <span>Creative Mind · Curious Soul</span>
          </div>

          <div className="float-item float-one">💻 Code</div>
          <div className="float-item float-two">✨ Create</div>
          <div className="float-item float-three">🚀 Grow</div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span>↓</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="section-heading">
          <span className="eyebrow">A LITTLE ABOUT ME</span>
          <h2>More than just <span>code.</span></h2>
          <p>Get to know the person behind the screen.</p>
        </div>

        <div className="about-layout">
          <div className="about-visual">
            <div className="about-big-text">CREATIVE<br />MINDS<br />BUILD<br /><span>FUTURES.</span></div>
            <div className="about-sticker">✦ KEEP LEARNING ✦</div>
          </div>

          <div className="about-content">
            <h3>Hey there! I'm Shirisha 👋</h3>

            <p>
              I have a background in Information Technology and a
              strong interest in web development. I enjoy creating
              websites that are visually attractive, simple to use
              and useful in everyday life.
            </p>

            <p>
              My learning journey includes HTML, CSS, JavaScript and
              ReactJS. I also explore application development,
              programming concepts and modern technologies.
            </p>

            <p>
              I believe every project is an opportunity to learn
              something new, solve a problem and improve my skills.
            </p>

            <div className="about-facts">
              <div><strong>03+</strong><span>Project Ideas</span></div>
              <div><strong>05+</strong><span>Tech Skills</span></div>
              <div><strong>100%</strong><span>Learning Attitude</span></div>
            </div>

            <a href="#contact" className="text-link">Let's work together ↗</a>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills-section">
        <div className="section-heading">
          <span className="eyebrow">MY TOOLKIT</span>
          <h2>Skills & <span>Technologies.</span></h2>
          <p>Tools I use and technologies I am learning.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill[1]}>
              <span className="skill-icon">{skill[0]}</span>
              <h3>{skill[1]}</h3>
              <p>{skill[2]}</p>
              <span className="skill-arrow">↗</span>
            </div>
          ))}
        </div>

        <div className="learning-banner">
          <span>🌱</span>
          <div>
            <h3>Always learning, always growing.</h3>
            <p>Currently exploring new ways to build better web experiences.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects-section">
        <div className="section-heading">
          <span className="eyebrow">MY CREATIVE WORK</span>
          <h2>Projects that tell <span>my story.</span></h2>
          <p>A collection of ideas, experiments and learning experiences.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-visual">
                <span className="project-number">{project.number}</span>
                <span className="project-emoji">{project.icon}</span>
                <span className="project-decoration">✦</span>
              </div>

              <div className="project-info">
                <span className="project-type">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="tech-tags">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education-section">
        <div className="section-heading">
          <span className="eyebrow">MY LEARNING JOURNEY</span>
          <h2>Education & <span>Growth.</span></h2>
          <p>Every step takes me closer to my goals.</p>
        </div>

        <div className="timeline">
          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <span className="timeline-date">2026</span>
            <div className="timeline-card">
              <span>🎓</span>
              <h3>Bachelor of Science – Information Technology</h3>
              <p>Mansi Bharat Gada Degree College of Commerce</p>
              <small>Built a foundation in computer science and IT.</small>
            </div>
          </div>

          <div className="timeline-item">
            <span className="timeline-dot"></span>
            <span className="timeline-date">2026 – 2028</span>
            <div className="timeline-card">
              <span>🚀</span>
              <h3>Master of Computer Applications</h3>
              <p>Late Bhausaheb Hiray S.S. Trust Institute of Computer Application</p>
              <small>Continuing my journey in Master of Computer Applications.</small>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL INTERESTS */}
      <section className="section interests-section">
        <div className="section-heading">
          <span className="eyebrow">BEYOND THE SCREEN</span>
          <h2>Things I <span>love.</span></h2>
        </div>

        <div className="interest-list">
          <div>📚 Reading Books</div>
          <div>🎮 Playing Games</div>
          <div>💡 Learning Technology</div>
          <div>🎨 Creative Designing</div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact-section">
        <div className="contact-box">
          <span className="eyebrow">HAVE AN IDEA?</span>
          <h2>Let's create something <span>amazing.</span></h2>
          <p>
            I'm always excited to learn, collaborate and connect
            with people who love technology and creativity.
          </p>

          <a href="mailto:your-email@example.com" className="btn-primary">
            Say Hello ✉
          </a>

          <div className="contact-details">
            <span>📍 Bhiwandi, Maharashtra, India</span>
            <span>💻 Open to learning opportunities</span>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="#home" className="logo">SHIRISHA<span>.</span></a>
        <p>Designed & built with ❤️ by Shirisha Bolli</p>
        <a href="#home">Back to top ↑</a>
        <small>© 2026 Shirisha Bolli. All rights reserved.</small>
      </footer>
    </div>
  );
}

export default App;
