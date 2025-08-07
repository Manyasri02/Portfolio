import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <motion.section 
      className="section"
      id="about"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="section-header">
        <h2 className="section-title">About Me</h2>
      </div>
      <p className="about-text">
        Hello! I'm <strong>Manya Srivastava</strong>, a Computer Science undergraduate passionate about web development, building clean UIs, and solving real-world problems through code. 
        <br />
        I love learning new technologies and continuously improving my skills in front-end development, especially using React, JavaScript, and modern tools like Tailwind and Git.
        <br />
        My goal is to create user-friendly, responsive, and accessible web applications that make a difference.
      </p>
    </motion.section>
  );
};

export default About;
