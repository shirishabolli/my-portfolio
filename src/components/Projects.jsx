
import { ExternalLink, ShieldCheck, ShoppingBag, Flower2 } from "lucide-react";

function Projects() {
  const projects = [
    {
      title: "SHE-SAFE",
      category: "Women Safety Application",
      description:
        "A women safety application concept featuring emergency assistance, safety information and useful resources.",
      icon: <ShieldCheck />,
      number: "01",
      tech: "Next.js • React • Firebase",
    },
    {
      title: "StyleNest",
      category: "E-Commerce Website",
      description:
        "A fashion shopping website concept with product browsing, wishlist, cart and shopping features.",
      icon: <ShoppingBag />,
      number: "02",
      tech: "HTML • CSS • JavaScript",
    },
    {
      title: "BloomBasket",
      category: "Online Flower Shop",
      description:
        "An online flower shopping project where users can explore flowers, bouquets and place orders.",
      icon: <Flower2 />,
      number: "03",
      tech: "React • CSS • JavaScript",
    },
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="section-heading">
        <p>MY RECENT WORK</p>
        <h2>Featured <span>Projects</span></h2>
      </div>

      <div className="projects-container">
        {projects.map((project) => (
          <div className="project-card" key={project.number}>
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <span className="project-icon">{project.icon}</span>
            </div>

            <p className="project-category">{project.category}</p>
            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>
            <p className="project-tech">{project.tech}</p>
            <a href="#contact" className="project-link">
              Know More <ExternalLink size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
