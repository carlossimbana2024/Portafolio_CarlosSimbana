import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import "./Projects.css";

function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-header">
        <p>Portafolio</p>
        <h2>Proyectos destacados</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <ProjectCard key={index} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;