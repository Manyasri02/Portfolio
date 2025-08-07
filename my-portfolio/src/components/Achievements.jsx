import React from "react";
import { motion } from "framer-motion";

// Certificates and achievements data
const certifications = [
  { name: "Java Certified Foundations Associate", issuer: "Oracle", year: "2023" },
  { name: "HTML for Web Design and Development", issuer: "Udemy", year: "2023" },
  { name: "Mastering JavaScript Fundamentals", issuer: "Geekster", year: "2023" },
  { name: "Advance Diploma In Computer Application (A.D.C.A)", issuer: "Computer Institute", year: "2022" },
  { name: "Java Under IAIP", issuer: "Softpro India", year: "2022" },
];

const achievements = [
  {
    title: "Smart India Hackathon Selection",
    description: "Selected for Smart India Hackathon at college level via two inter-college hackathons.",
    icon: "🏆",
  },
  {
    title: "Coding Competitions",
    description: "Participated in coding competitions on Naukri and GeeksforGeeks.",
    icon: "💻",
  },
];

// Animation Variants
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

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 }
};

const Achievements = () => {
  return (
    <motion.section
      className="section"
      id="achievements"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={container}
    >
      <div className="section-header">
        <h2 className="section-title">Certifications & Achievements</h2>
        <p className="section-subtitle">
          Recognition of my skills and accomplishments in the tech world
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "48px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {/* Certifications */}
        <div>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "24px", color: "#333" }}>
            Certifications
          </h3>
          <motion.div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            variants={container}
          >
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                className="cert-card"
                variants={fadeUp}
                style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  border: "1px solid #f1f5f9"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div>
                    <h4 style={{ fontSize: "1rem", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>
                      {cert.name}
                    </h4>
                    <p style={{ color: "#666", fontSize: "0.9rem" }}>{cert.issuer}</p>
                  </div>
                  <span
                    style={{
                      padding: "4px 8px",
                      background: "#e0e7ff",
                      color: "#3730a3",
                      borderRadius: "12px",
                      fontSize: "0.75rem",
                      fontWeight: "600",
                    }}
                  >
                    {cert.year}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Achievements */}
        <div>
          <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", marginBottom: "24px", color: "#333" }}>
            Achievements
          </h3>
          <motion.div
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
            variants={container}
          >
            {achievements.map((achievement, idx) => (
              <motion.div
                key={idx}
                className="achievement-card"
                variants={fadeUp}
                style={{
                  background: "white",
                  padding: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
                  border: "1px solid #f1f5f9"
                }}
              >
                <div style={{ display: "flex", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "1.5rem", marginRight: "16px" }}>{achievement.icon}</div>
                  <div>
                    <h4 style={{ fontSize: "1rem", fontWeight: "bold", marginBottom: "8px", color: "#333" }}>
                      {achievement.title}
                    </h4>
                    <p style={{ color: "#666", fontSize: "0.9rem" }}>{achievement.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Achievements;
