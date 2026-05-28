import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// Custom icons to closely replicate figma line icons
const SpiralIcon = () => (
  <svg className="h-10 w-10 text-slate-400 mb-4 stroke-[1.25]" viewBox="0 0 40 40" fill="none" stroke="currentColor">
    <circle cx="20" cy="20" r="10" />
    <path d="M20 5 A15 15 0 0 1 35 20 A15 15 0 0 1 20 35 A15 15 0 0 1 5 20 Z" />
    <path d="M20 10 A10 10 0 0 1 30 20 A10 10 0 0 1 20 30" />
  </svg>
);

const LoopsIcon = () => (
  <svg className="h-10 w-10 text-slate-400 mb-4 stroke-[1.25]" viewBox="0 0 40 40" fill="none" stroke="currentColor">
    <circle cx="14" cy="14" r="5" />
    <circle cx="26" cy="14" r="5" />
    <circle cx="14" cy="26" r="5" />
    <circle cx="26" cy="26" r="5" />
    <path d="M19 14 H21 M19 26 H21 M14 19 V21 M26 19 V21" />
  </svg>
);

const DiamondIcon = () => (
  <svg className="h-10 w-10 text-slate-400 mb-4 stroke-[1.25]" viewBox="0 0 40 40" fill="none" stroke="currentColor">
    <rect x="10" y="10" width="20" height="20" />
    <rect x="14" y="14" width="12" height="12" />
    <line x1="10" y1="10" x2="30" y2="30" />
    <line x1="30" y1="10" x2="10" y2="30" />
  </svg>
);

const CrosshairsIcon = () => (
  <svg className="h-10 w-10 text-slate-400 mb-4 stroke-[1.25]" viewBox="0 0 40 40" fill="none" stroke="currentColor">
    <circle cx="20" cy="20" r="12" />
    <path d="M20 4 V10 M20 30 V36 M4 20 H10 M30 20 H36" />
    <circle cx="20" cy="20" r="4" />
  </svg>
);

const CrissCrossIcon = () => (
  <svg className="h-10 w-10 text-slate-400 mb-4 stroke-[1.25]" viewBox="0 0 40 40" fill="none" stroke="currentColor">
    <path d="M8 8 L32 32 M32 8 L8 32" />
    <circle cx="20" cy="20" r="6" />
    <circle cx="8" cy="8" r="3" />
    <circle cx="32" cy="8" r="3" />
    <circle cx="8" cy="32" r="3" />
    <circle cx="32" cy="32" r="3" />
  </svg>
);

const SolutionsSection = () => {
  const solutions = [
    {
      icon: <SpiralIcon />,
      title: "Core Banking CB7",
      description: "CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations for your employees, improve risk management, increase productivity, and ensure full regulatory compliance."
    },
    {
      icon: <LoopsIcon />,
      title: "Digital Banking N7",
      description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients"
    },
    {
      icon: <DiamondIcon />,
      title: "Open Banking",
      description: "Our API banking helps you to gain actionable insights, enable account aggregation, streamline customer onboarding, KYC, and payment initiation, offer predictive budgeting tools, and introduce enhanced credit scoring."
    },
    {
      icon: <CrosshairsIcon />,
      title: "Loan Origination System",
      badge: "NBFC",
      description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients"
    },
    {
      icon: <CrissCrossIcon />,
      title: "Loan Management System",
      badge: "NBFC",
      description: "N7 brings full capabilities across strategy, human-centred design, operations, engineering and data science to create and deliver disruptive innovation. Our approach to building digital banks is specifically designed to help clients"
    }
  ];

  return (
    <section id="solutions" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#020817] select-none text-left">
      
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col items-start lg:sticky lg:top-36">
          <h2 className="text-white text-3xl md:text-4.5xl font-sans font-medium tracking-tight leading-tight mb-10 max-w-md">
            All of our solutions are tailor-made to your needs
          </h2>
          
          <a 
            href="#contact"
            className="border border-slate-800 hover:border-slate-700 bg-transparent text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-widest px-8 py-3.5 rounded-lg transition-all duration-300"
          >
            Request Demo
          </a>
        </div>

        {/* Right Column: Minimalist Services List */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
          {solutions.map((sol, index) => (
            <div key={sol.title} className="flex flex-col items-start">
              {/* Icon */}
              {sol.icon}
              
              {/* Title & Badge */}
              <div className="flex items-center justify-between w-full mb-3">
                <h3 className="text-white text-lg font-bold tracking-wide">
                  {sol.title}
                </h3>
                {sol.badge && (
                  <span className="text-[10px] font-mono tracking-widest text-slate-500 font-medium">
                    {sol.badge}
                  </span>
                )}
              </div>

              {/* Description */}
              <p className="text-slate-400 text-xs sm:text-sm font-normal leading-relaxed mb-4 text-slate-400">
                {sol.description}
              </p>

              {/* Learn More link */}
              <a 
                href="#contact"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-colors"
              >
                Learn More
                <span className="text-sm">→</span>
              </a>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default SolutionsSection;
