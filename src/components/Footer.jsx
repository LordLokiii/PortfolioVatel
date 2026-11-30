
function Footer() {
    return (
      <footer className="footer">
        <div className="footer-container">
  
          <a href="#home" className="footer-logo">
            LG.
          </a>
  
          <p className="footer-text">
            Hospitality, Management & Technology.
          </p>
  
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
  
        </div>
  
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Leonpold Gilbert.
            All rights reserved.
          </p>
  
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    );
  }
  
  export default Footer;
  