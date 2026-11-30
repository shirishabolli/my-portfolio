
import { Code2, Palette, Monitor, Database } from "lucide-react";

function Skills() {
  const skills = [
    { name: "HTML5", level: "90%", icon: <Code2 /> },
    { name: "CSS3", level: "85%", icon: <Palette /> },
    { name: "JavaScript", level: "75%", icon: <Code2 /> },
    { name: "ReactJS", level: "65%", icon: <Monitor /> },
    { name: "C / C++", level: "65%", icon: <Database /> },
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="section-heading">
        <p>WHAT I KNOW</p>
        <h2>My <span>Skills</span></h2>
      </div>

      <div className="skills-container">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <div className="skill-title">
              <span>{skill.icon}</span>
              <h3>{skill.name}</h3>
              <strong>{skill.level}</strong>
            </div>
            <div className="progress-bg">
              <div
                className="progress-fill"
                style={{ width: skill.level }}
              ></div>
            </div>
          </div>
        ))}
      </div>
      <p className="skill-note">
        Skill levels are self-assessments and represent my current learning progress.
      </p>
    </section>
  );
}

export default Skills;
