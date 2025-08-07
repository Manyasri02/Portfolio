import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "N-Queen Visualizer",
    description: "Solves the N-Queens problem using JavaScript with dynamic visual output.",
    link: "https://manyasri02.github.io/N-Queens-Visualizer/",
    tech: ["JavaScript", "HTML", "CSS"],
    category: "Algorithm"
  },
  {
    title: "Speech-to-Text Converter",
    description: "Converts real-time voice input to text using Web Speech API.",
    link: "https://manyasri02.github.io/Speech-to-Text-Converter/",
    tech: ["JavaScript", "Web Speech API", "CSS"],
    category: "Web App"
  },
  {
    title: "Text-to-Voice App",
    description: "Reads typed text aloud using the Speech Synthesis API.",
    link: "https://manyasri02.github.io/Text-To-Voice/",
    tech: ["JavaScript", "Speech Synthesis", "HTML"],
    category: "Web App"
  },
  {
    title: "Piano Application",
    description: "Interactive piano built with JavaScript audio features.",
    link: "https://manyasri02.github.io/Piano/",
    tech: ["JavaScript", "Web Audio API", "CSS"],
    category: "Interactive"
  },
  {
    title: "Image Gallery",
    description: "Responsive image layout for smooth browsing across devices.",
    link: "https://manyasri02.github.io/Image_gallery/",
    tech: ["HTML", "CSS", "Responsive Design"],
    category: "UI/UX"
  },
  {
    title: "Calculator",
    description: "Basic calculator with responsive UI built using HTML, CSS, and JS.",
    link: "https://manyasri02.github.io/Calculator/",
    tech: ["JavaScript", "HTML", "CSS"],
    category: "Utility"
  },
];

// Animation variants
const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.2
    }
  }
};

const card = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const Projects = () => {
  return (
    <motion.section 
      className="section projects"
      id="projects"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={container}
    >
      <div className="section-header">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">
          A showcase of my recent work and technical capabilities
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            variants={card}
          >
            <div className="project-header">
              <span className="project-category">{project.category}</span>
              <div className="project-number">{index + 1}</div>
            </div>

            <h3 className="project-title">{project.title}</h3>
            
            <p className="project-description">{project.description}</p>

            <div className="project-tech">
              {project.tech.map((tech, idx) => (
                <span key={idx} className="tech-tag">
                  {tech}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

export default Projects;
