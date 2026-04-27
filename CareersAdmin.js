import { useState, useEffect } from "react";

function CareersAdmin() {
  const [form, setForm] = useState({
    jobId: "",
    title: "",
    desc: "",
    pay: ""
  });

  const [jobs, setJobs] = useState([]);
  const [editId, setEditId] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:5000/jobs");
      const data = await res.json();
      setJobs(data);
    } catch (err) {
      console.log("❌ Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        await fetch(`http://localhost:5000/jobs/${editId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Job Updated ✏️");
        setEditId(null);
      } else {
        await fetch("http://localhost:5000/jobs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });

        alert("Job Added 🚀");
      }

      setForm({ jobId: "", title: "", desc: "", pay: "" });
      fetchJobs();

    } catch (err) {
      console.log(err);
      alert("Error");
    }
  };

  const deleteJob = async (id) => {
    if (!window.confirm("Delete this job?")) return;

    await fetch(`http://localhost:5000/jobs/${id}`, {
      method: "DELETE"
    });

    fetchJobs();
  };

  const editJob = (job) => {
    setForm(job);
    setEditId(job._id);
  };

  return (
    <div className="container">
      <h1>Careers Admin</h1>

      <form onSubmit={handleSubmit}>
        <input name="jobId" placeholder="Job ID" value={form.jobId} onChange={handleChange} required />
        <input name="title" placeholder="Job Title" value={form.title} onChange={handleChange} required />
        <textarea name="desc" placeholder="Description" value={form.desc} onChange={handleChange} required />
        <input name="pay" placeholder="Pay" value={form.pay} onChange={handleChange} />

        <button type="submit">
          {editId ? "Update Job ✏️" : "Add Job 🚀"}
        </button>
      </form>

      <h2>Jobs List</h2>

      {jobs.length === 0 ? (
        <p>No jobs added yet</p>
      ) : (
        jobs.map((job) => (
          <div key={job._id} className="job-card">
            <p><b>{job.title}</b> ({job.jobId})</p>
            <p>{job.desc}</p>
            <p>{job.pay}</p>

            <button onClick={() => editJob(job)}>Edit</button>
            <button onClick={() => deleteJob(job._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
}

export default CareersAdmin;