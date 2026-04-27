import { useState } from "react";
import emailjs from "emailjs-com";

function MailAdmin() {
  const [form, setForm] = useState({
    to_email: "",
    message: ""
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmail = async (e) => {
    e.preventDefault();

    if (!form.to_email || !form.message) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    try {
      const response = await emailjs.send(
        "service_2efql3d",      // ✅ Your Service ID
        "template_yz8ygwd",     // ✅ Your NEW Template ID
        {
          to_email: form.to_email,
          message: form.message,
          name: "AQI User"
        },
        "R9HI1zvdDcbEg4kh8"     // ✅ Your Public Key
      );

      console.log("SUCCESS:", response);
      alert("Email Sent Successfully 🚀");

      setForm({
        to_email: "",
        message: ""
      });

    } catch (error) {
      console.log("FULL ERROR:", error);
      alert("Failed to send email ❌");
    }

    setLoading(false);
  };

  return (
    <div className="container">
      <h1>Email Admin</h1>

      <form onSubmit={sendEmail} className="mail-form">

        {/* EMAIL INPUT */}
        <input
          type="email"
          name="to_email"
          placeholder="Enter receiver email"
          value={form.to_email}
          onChange={handleChange}
          required
        />

        {/* MESSAGE INPUT */}
        <textarea
          name="message"
          placeholder="Enter your message"
          value={form.message}
          onChange={handleChange}
          required
        />

        {/* BUTTON */}
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Email 🚀"}
        </button>

      </form>
    </div>
  );
}

export default MailAdmin;