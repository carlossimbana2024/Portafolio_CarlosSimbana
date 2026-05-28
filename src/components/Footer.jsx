import "./Footer.css";

function Footer() {
  return (
    <footer id="contact" className="footer">
      <h2>Trabajemos juntos</h2>

      <p>
        Puedes contactarme por correo o revisar mis proyectos en GitHub y
        LinkedIn.
      </p>

      <div className="footer-links">
        <a href="mailto:carlos.simbana.dev@gmail.com">carlos.simbana.dev@gmail.com</a>
        <a href="https://github.com/carlossimbana2024" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/carlos-gabriel-simba%C3%B1a-amagua%C3%B1a-08793a408/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3B7TnrioxQREG5nbPorbqpmw%3D%3D"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
      </div>

      <span>© 2026 Carlos Simbaña. Todos los derechos reservados.</span>
    </footer>
  );
}

export default Footer;