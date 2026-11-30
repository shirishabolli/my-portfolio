
import { GraduationCap } from "lucide-react";

function Education() {
  return (
    <section id="education" className="section education-section">
      <div className="section-heading">
        <p>MY JOURNEY</p>
        <h2>My <span>Education</span></h2>
      </div>

      <div className="education-card">
        <div className="education-icon"><GraduationCap /></div>
        <div>
          <span className="education-year">2026</span>
          <h3>Bachelor of Science in Information Technology</h3>
          <p>Mansi Bharat Gada Degree College of Commerce</p>
          <p>Academic background in Information Technology.</p>
        </div>
      </div>

      <div className="education-card">
        <div className="education-icon"><GraduationCap /></div>
        <div>
          <span className="education-year">2026 – 2027</span>
          <h3>Master of Computer Applications</h3>
          <p>Late Bhausaheb Hiray S.S. Trust Institute of Computer Application</p>
          <p>Currently pursuing MCA.</p>
        </div>
      </div>
    </section>
  );
}

export default Education;
