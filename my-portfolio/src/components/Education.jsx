import React from "react";

const Education = () => {
  return (
    <section className="section education" id="education">
      <div className="section-header">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My academic background</p>
      </div>

      <div className="education-timeline">
        <div className="edu-card">
          <h3>Bachelor of Technology in Computer Science</h3>
          <p className="edu-institute">BABU BANANRASI DAS ENGINEERING COLLEGE(AKTU)</p>
          <p className="edu-duration">2022 - 2026</p>
        </div>

        <div className="edu-card">
          <h3>XII-CBSE</h3>
          <p className="edu-institute">JB ACADEMY</p>
          <p className="edu-duration">2022</p>
          <p className="edu-desc">Percentage: 88.8%</p>
        </div>

        <div className="edu-card">
          <h3>X-CBSE</h3>
          <p className="edu-institute">JB ACADEMY</p>
          <p className="edu-duration">2020</p>
          <p className="edu-desc">Percentage: 94.33%</p>
        </div>
      </div>
    </section>
  );
};

export default Education;
