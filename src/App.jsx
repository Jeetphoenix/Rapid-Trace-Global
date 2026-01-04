import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
// import Services from "./pages/Services";
import Industries from "./pages/Industries";
import Contact from "./pages/Contact";
import TrainingAwareness from "./pages/training/TrainingAwareness";
import InternalAuditorTraining from "./pages/training/InternalAuditorTraining";
import LeadAuditorTraining from "./pages/training/LeadAuditorTraining";

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/services" element={<Services />} /> */}
        <Route path="/industries" element={<Industries />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/training/awareness" element={<TrainingAwareness />} />
        <Route path="/training/internal-auditor" element={<InternalAuditorTraining />} />
        <Route path="/training/lead-auditor" element={<LeadAuditorTraining />} />
      </Routes>
      <Footer />
    </>
  );
}