import React from "react";

function Contact() {
  return (
    <div className="container">

      <h1 className="contact-title">Contact Us</h1>

      <div className="contact-grid">

        <div className="contact-card">
          <h2>Corporate</h2>
          <p><strong>Email:</strong> corporate@aqicorp.com</p>
          <p><strong>Global Support:</strong> +91 (98480-32919)</p>
        </div>

        <div className="contact-card">
          <h2>Careers</h2>
          <p><strong>Email:</strong> hr@aqicorp.com</p>
          <p><strong>Global Support:</strong> +91 (12000-13000)</p>
        </div>

      </div>

    </div>
  );
}

export default Contact;