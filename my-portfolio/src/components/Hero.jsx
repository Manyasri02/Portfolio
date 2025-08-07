import React from "react";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-header">
          <h1 className="hero-name">Manya Srivastava</h1>
          <div className="profile-image">
            <img 
              src="/profile-photo.jpg" 
              alt="Manya Srivastava"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="profile-initials" style={{ display: 'none' }}>MS</div>
          </div>
        </div>
        
        <p className="hero-subtitle">
          Computer Science Undergraduate | Web Developer
        </p>
        
        <p className="hero-description">
          Passionate about creating innovative web solutions and turning ideas into reality through code.
        </p>
        
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn-secondary">
            Contact Me
          </a>
          <a
            href="/Myresume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-resume"
          >
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
