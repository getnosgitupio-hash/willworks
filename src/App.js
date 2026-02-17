import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ThankYou from "./components/Thankyoupage"; // make sure this path correct
import First from './components/First';
import Attend from './components/Attend';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import ProductIntroSection from './components/ProductIntroSection';
import MetricsSection from './components/MetricsSection';
import WhyStockountSection from './components/WhyStockountSection';
import SocialProofSection from './components/SocialProofSection';
import Footer from "./components/Footer";
import MouseAnimation from './components/Mouse';
import Testmonial from './components/Testmoinal';
import SpeedLoader from "./components/Speed";
import Audit from "./components/AuditLanding";
import Leader from "./components/Leader";
import Empire from "./components/Empire";
import Main from "./components/Main";
import FAQ from "./components/Faq";
import Auditpro from "./components/Demo";
import Mainfooter from "./components/Mainfooter";

function App() {
  return (
    <Router>
      <Routes>
        {/* Main landing page */}
        <Route path="/Will" element={
          <>
            <First />
            <Attend />
            <HeroSection />
            <ProblemSection />
            <ProductIntroSection />
            <Auditpro />
            <MetricsSection />
            <Testmonial />
            <SocialProofSection />
            <Audit />
            <WhyStockountSection />
            <Leader />
            <Empire />
            <Main />
            <FAQ />
            <Footer />
            <MouseAnimation />
            <Mainfooter />
          </>
        } />

        {/* Thank You Page */}
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>
    </Router>
  );
}

export default App;