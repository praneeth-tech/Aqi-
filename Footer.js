import { Link } from "react-router-dom";
import { useState } from "react";

function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = async () => {
    if (!email) {
      alert("Please enter email");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/subscribe", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });

      const msg = await res.text();

      if (res.ok) {
        alert("Subscribed Successfully 📩");
        setEmail("");
      } else {
        alert(msg);
      }

    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  return (
    <div className="footer">

      <div className="footer-logo">AQI</div>

      <div className="footer-links">
        <Link to="/aqi">AQI</Link>
        <Link to="/career">Careers</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">About Us</Link>
      </div>

      <p>Signup for AQI Emails</p>

      <div className="footer-input">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={handleSubscribe}>
          Subscribe
        </button>
      </div>

      <p>© 2026 AQI Corp</p>
    </div>
  );
}

export default Footer;