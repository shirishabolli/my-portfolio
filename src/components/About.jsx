
import { UserRound, Code, Lightbulb } from "lucide-react";

function About() {
  return (
    <section id="about" className="section">
      <div className="section-heading">
        <p>GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
      </div>

      <div className="about-container">
        <div className="about-card">
          <div className="about-icon"><UserRound /></div>
          <h3>Who Am I?</h3>
          <p>
            Hello! I'm Shirisha Bolli, an aspiring Frontend Developer
            with a background in Information Technology. I enjoy
            designing websites and turning ideas into reality.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon"><Code /></div>
          <h3>What I Do</h3>
          <p>
            I work with HTML, CSS and JavaScript to create responsive
            websites. I am also exploring ReactJS and modern web
            development technologies.
          </p>
        </div>

        <div className="about-card">
          <div className="about-icon"><Lightbulb /></div>
          <h3>My Goal</h3>
          <p>
            My goal is to become a skilled software developer,
            improve my technical knowledge and build useful
            real-world applications.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
