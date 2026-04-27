import { useEffect, useState } from "react";
import "./Career.css";

function Career() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJobs = async () => {
    try {
      const res = await fetch("http://localhost:5000/jobs");

      if (!res.ok) throw new Error("Server error");

      const data = await res.json();
      setJobs(data);

    } catch (err) {
      console.log("❌ Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();   // ✅ ONLY ONCE
  }, []);

  return (
    <div className="career-container">
      <h1 className="career-title">Careers at AQI</h1>

      {loading ? (
        <p className="no-jobs">Loading jobs...</p>
      ) : jobs.length === 0 ? (
        <p className="no-jobs">No jobs available</p>
      ) : (
        jobs.map((job) => (
          <div key={job._id} className="job-card">

            <h2 className="job-title">{job.title}</h2>

            <p><b>Job ID:</b> {job.jobId}</p>
            <p>{job.desc}</p>
            <p><b>Pay:</b> {job.pay || "Not disclosed"}</p>

            <a href={`/apply/${job.jobId}`}>
              <button className="apply-btn">Apply Now</button>
            </a>

          </div>
        ))
      )}
    </div>
  );
}

export default Career;