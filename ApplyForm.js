import { useParams } from "react-router-dom";
import { useState } from "react";

function ApplyForm() {
  const { jobId } = useParams();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    resume: null
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("name", form.name);
    data.append("email", form.email);
    data.append("phone", form.phone);
    data.append("resume", form.resume);
    data.append("jobId", jobId);

    try {
      await fetch("http://localhost:5000/apply", {
        method: "POST",
        body: data
      });

      alert("Application Submitted 🚀");

      setForm({ name: "", email: "", phone: "", resume: null });
      e.target.reset();

    } catch (err) {
      console.error(err);
      alert("Error submitting form");
    }
  }; // ✅ THIS WAS MISSING

  return (
    <div className="container">
      <h1>Apply for Job ID: {jobId}</h1>

      <form className="apply-form" onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          required
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          required
        />

        <input
          type="file"
          name="resume"
          accept=".pdf,.doc,.docx"
          onChange={handleChange}
          required
        />

        <button type="submit">Submit Application</button>
      </form>
    </div>
  );
}

export default ApplyForm;