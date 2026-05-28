import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <a href="#home" className="logo">
        Carlos Simbaña<span>.</span>
      </a>

      <nav className="nav-links">
        <a href="#home">Inicio</a>
        <a href="#projects">Proyectos</a>
        <a href="#contact">Contacto</a>
      </nav>
    </header>
  );
}

export default Navbar;