import React from "react";

const skills = {
  "Programming Languages": ["Python", "Java", "C", "JavaScript"],
  "Web Technologies": ["HTML", "CSS", "React", "Node.js"],
  "Development Tools": ["Visual Studio", "GitHub", "VS Code"],
  "Office Tools": ["MS Word", "MS Excel", "MS PowerPoint"],
  "Soft Skills": ["Teamwork", "Emotional Intelligence", "Problem Solving"],
};

const Skills = () => {
  return (
    <section className="section skills">
      <div className="section-header">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">
          A comprehensive overview of my technical and soft skills
        </p>
      </div>

      <div className="skills-grid">
        {Object.entries(skills).map(([category, items], index) => (
          <div key={index} className="skill-card">
            <div className="skill-header">
              <div className="skill-icon">
                {category.charAt(0)}
              </div>
              <h3 className="skill-title">{category}</h3>
            </div>
            
            <div className="skill-items">
              {items.map((item, idx) => (
                <div key={idx} className="skill-item">
                  <div className="skill-dot"></div>
                  <span className="skill-name">{item}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
