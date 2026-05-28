import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="hero-tag">Desarrollador de Software / Full Stack</p>

        <h1>
          Desarrollo soluciones de software completas
        </h1>

        <p className="hero-description">
          Estudiante activo de la Escuela Politécnica Nacional del Ecuador y desarrollador con 3 años de experiencia. Me especializo en la construcción de aplicaciones web responsivas, limpias y funcionales utilizando React, JavaScript, Node.js y bases de datos.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            Ver proyectos
          </a>
          <a href="#contact" className="btn secondary">
            Contacto
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;