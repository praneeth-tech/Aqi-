import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Career from "./pages/Career";
import AQI from "./pages/AQI";
import Contact from "./pages/Contact";
import Survey from "./pages/Survey";

import ApplyForm from "./pages/ApplyForm";
import Admin from "./pages/Admin";
import MailAdmin from "./pages/MailAdmin";

/* 🔥 ADD THIS IMPORT */
import Subscribers from "./pages/Subscribers";
import CareersAdmin from "./pages/CareersAdmin";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/career" element={<Career />} />
        <Route path="/aqi" element={<AQI />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/survey" element={<Survey />} />

        <Route path="/apply/:jobId" element={<ApplyForm />} />

        <Route path="/admin" element={<Admin />} />
<Route path="/mail-admin" element={<MailAdmin />} />
        {/* 🔥 ADD THIS ROUTE JUST BELOW ADMIN */}
        <Route path="/subscribers-admin" element={<Subscribers />} />
<Route path="/careers-admin" element={<CareersAdmin />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;