import React from 'react';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import SolutionsSection from '../components/SolutionsSection';
import CoreBankingSection from '../components/CoreBankingSection';
import FeaturesSection from '../components/FeaturesSection';
import PaperlessBanner from '../components/PaperlessBanner';
import ScrollingTicker from '../components/ScrollingTicker';
import DigitalBankingSection from '../components/DigitalBankingSection';
import CaseStudiesSection from '../components/CaseStudiesSection';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <div className="relative min-h-screen bg-[#020817] text-slate-100 overflow-x-hidden selection:bg-blue-600 selection:text-white">
      {/* Global Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Solutions Grid */}
      <SolutionsSection />

      {/* Core Banking Console */}
      <CoreBankingSection />

      {/* Features Checklist */}
      <FeaturesSection />

      {/* Paperless Banner 1 */}
      <PaperlessBanner />

      {/* Repeating Scrolling Banner */}
      <ScrollingTicker />

      {/* Mobile Out-Of-The-Box App */}
      <DigitalBankingSection />

      {/* Paperless Curved Card Banner */}
      <PaperlessBanner variant="card" />

      {/* Case Studies & Network Segment */}
      <CaseStudiesSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Home;
