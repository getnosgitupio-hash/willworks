import React from 'react';
import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import ProductIntroSection from './components/ProductIntroSection';
import MetricsSection from './components/MetricsSection';
import WhyStockountSection from './components/WhyStockountSection';
import SocialProofSection from './components/SocialProofSection';
import Footer from "./components/Footer"
import Attend from './components/Attend';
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
import First  from './components/First';

function App() {
 

 

  return (
    <div className="App">
     <First/>
      <Attend />
      <HeroSection />
      <ProblemSection />
     
      <ProductIntroSection />
       <Auditpro/>
      <MetricsSection />
      <Testmonial/>
      <SocialProofSection />
      <Audit/>
      <WhyStockountSection />
      <Leader/>
      <Empire/>
      <Main/>
      
      <FAQ/>
      <Footer/>
      <MouseAnimation />
      <Mainfooter/>
      
    </div>
  );
}

export default App;