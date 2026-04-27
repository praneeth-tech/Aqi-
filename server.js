const express = require("express");
const mongoose = require("mongoose");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const nodemailer = require("nodemailer");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= DB CONNECTION (FIXED) ================= */
mongoose.connect("mongodb://127.0.0.1:27017/aqiDB")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));

/* ================= UPLOAD SETUP ================= */
const uploadPath = "./uploads";

if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath);
}

app.use("/uploads", express.static("uploads"));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadPath),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname)
});

const upload = multer({ storage });

/* ================= MODELS ================= */
const Application = mongoose.model("Application", {
  name: String,
  email: String,
  phone: String,
  resume: String,
  jobId: String
});

const Subscriber = mongoose.model("Subscriber", {
  email: String
});

const Job = mongoose.model("Job", {
  jobId: String,
  title: String,
  desc: String,
  pay: String
});

/* ================= ROUTES ================= */

/* AQI */
app.get("/aqi", (req, res) => {
  res.json([
    { city: "Delhi", country: "India", aqi: 180, status: "Poor" },
    { city: "Mumbai", country: "India", aqi: 95, status: "Moderate" },
    { city: "New York", country: "USA", aqi: 60, status: "Good" },
    { city: "London", country: "UK", aqi: 70, status: "Good" },
    { city: "Tokyo", country: "Japan", aqi: 65, status: "Good" }
  ]);
});

/* APPLY */
app.post("/apply", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send("No file");

    const newApp = new Application({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      resume: req.file.filename,
      jobId: req.body.jobId
    });

    await newApp.save();
    res.send("Saved Successfully");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error");
  }
});

/* GET APPLICATIONS */
app.get("/applications", async (req, res) => {
  const data = await Application.find();
  res.json(data);
});

/* SUBSCRIBE */
app.post("/subscribe", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) return res.status(400).send("Email required");

    const newSub = new Subscriber({ email });
    await newSub.save();

    res.send("Subscribed Successfully");

  } catch (err) {
    res.status(500).send("Error saving email");
  }
});

/* GET SUBSCRIBERS */
app.get("/subscribers", async (req, res) => {
  const data = await Subscriber.find();
  res.json(data);
});

/* ================= JOB ROUTES ================= */

/* ADD JOB */
app.post("/jobs", async (req, res) => {
  try {
    console.log("📩 Incoming Job:", req.body);

    const { jobId, title, desc, pay } = req.body;

    if (!jobId || !title || !desc) {
      return res.status(400).send("Missing fields");
    }

    const newJob = new Job({ jobId, title, desc, pay });
    await newJob.save();

    console.log("✅ Saved Job:", newJob);

    res.send("Job Added Successfully");

  } catch (err) {
    console.log("❌ ERROR:", err);
    res.status(500).send("Error adding job");
  }
});

/* GET JOBS */
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find().sort({ _id: -1 });
    console.log("📦 Jobs fetched:", jobs.length);
    res.json(jobs);
  } catch (err) {
    console.log(err);
    res.status(500).send("Error fetching jobs");
  }
});

/* UPDATE JOB */
app.put("/jobs/:id", async (req, res) => {
  try {
    await Job.findByIdAndUpdate(req.params.id, req.body);
    res.send("Job Updated Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error updating job");
  }
});

/* DELETE JOB */
app.delete("/jobs/:id", async (req, res) => {
  try {
    await Job.findByIdAndDelete(req.params.id);
    res.send("Job Deleted Successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error deleting job");
  }
});

/* SEND MAIL */
app.post("/send-mail", async (req, res) => {
  try {
    const { subject, message } = req.body;

    const subscribers = await Subscriber.find();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: "yourgmail@gmail.com",
        pass: "your_app_password"
      }
    });

    for (let sub of subscribers) {
      await transporter.sendMail({
        from: "AQI Corp <yourgmail@gmail.com>",
        to: sub.email,
        subject,
        html: `
          <div style="font-family:sans-serif; padding:20px">
            <h2>${subject}</h2>
            <p>${message}</p>
            <hr/>
            <h3>AQI</h3>
          </div>
        `
      });
    }

    res.send("Emails Sent Successfully 🚀");

  } catch (err) {
    console.log(err);
    res.status(500).send("Error sending emails");
  }
});

/* START SERVER */
app.listen(5000, () => console.log("🚀 Server running on port 5000"));