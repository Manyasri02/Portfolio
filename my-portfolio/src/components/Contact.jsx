import React from "react";

const Contact = () => {
  const socialLinks = [
    {
      name: "GitHub",
      url: "https://github.com/manyasri02",
      icon: "GH"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/manya-srivastava-6b0948255/",
      icon: "LI"
    },
    {
      name: "Gmail",
      url: "mailto:manyasrivastava4@gmail.com",
      icon: "✉"
    }
  ];

  return (
    <section className="section contact">
      <div className="section-header">
        <h2 className="section-title">Let's Connect</h2>
        <p className="section-subtitle">
          I'm always open to discussing new opportunities, interesting projects, or just having a chat about technology.
        </p>
      </div>

      <div className="contact-grid">
        <div className="contact-info">
          <h3>Get In Touch</h3>
          <p>
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-icon">✉</div>
              <div className="contact-text">
                <h4>Gmail</h4>
                <p>manyasrivastava4@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <div className="contact-icon">📍</div>
              <div className="contact-text">
                <h4>Location</h4>
                <p>India</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3>Connect With Me</h3>
          <div className="social-links">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="social-link"
              >
                <div className="social-icon">
                  {social.icon}
                </div>
                <div className="social-text">
                  <h4>{social.name}</h4>
                  <p>Let's connect on {social.name}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
