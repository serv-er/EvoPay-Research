import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import MarketInsights from "./components/MarketInsights";
import SolutionOverview from "./components/SolutionOverview";
import EvoPayCircularFlow from "./components/EvoPayCircularFlow"; // 🔹 Added
import UIMockups from "./components/UIMockups";
import MerchantDashboard from "./components/products/MerchantDashboard";
import EcosystemFlow from "./components/EcosystemFlow";
import EvoTogether from "./components/products/EvoTogether";
import EvoBridge from "./components/products/EvoBridge";
import CrossBorder from "./components/products/EvoRemit";
import TechArchitecture from "./components/TechArchitecture";
import Roadmap from "./components/Roadmap";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen font-inter">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6">
        <Hero />
        <ProblemSection />
        <MarketInsights />
        <SolutionOverview />
        {/* 🔹 Inserted Here: After Solution, Before UI */}
        <EvoPayCircularFlow />
        <EvoTogether/>
          <MerchantDashboard />
        <EvoBridge/>
     <CrossBorder />
        <UIMockups />
      
       
        <EcosystemFlow />
        <TechArchitecture />
        <Roadmap />
        <Footer />
      </main>
    </div>
  );
}
