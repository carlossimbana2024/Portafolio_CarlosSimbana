import "./ProjectCard.css";

function ProjectCard({ project }) {
  return (
    <article className="project-card">

      <a
        href={project.url}
        target="_blank"
        rel="noreferrer"
        className="project-image"
      >
        <img src={project.image} alt={project.title} />
      </a>

      <div className="project-info">
        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <span>{project.tech}</span>

        <a href={project.url} target="_blank" rel="noreferrer">
          Ver proyecto
        </a>
      </div>

    </article>
  );
}

export default ProjectCard;