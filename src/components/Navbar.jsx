
function Navbar() {
    return (
      <nav className="navbar">
        <a href="#" className="navbar-logo">
          LG.
        </a>
  
        <div className="navbar-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
  
        <button className="language-button">
          FR / EN
        </button>
      </nav>
    );
  }
  
  export default Navbar;
  