import React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CaseStudiesSection = () => {
  // Geometric 4x4 Loop Grid
  const GeometricGrid = () => (
    <div className="grid grid-cols-2 gap-4 w-32 h-32 mx-auto">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex items-center justify-center relative">
          <svg className="h-14 w-14 text-blue-500 stroke-[2] fill-none" viewBox="0 0 24 24">
            <path d="M12 2 A4 4 0 0 1 16 6 A4 4 0 0 1 12 10 A4 4 0 0 1 8 6 A4 4 0 0 1 12 2 Z" />
            <path d="M12 14 A4 4 0 0 1 16 18 A4 4 0 0 1 12 22 A4 4 0 0 1 8 18 A4 4 0 0 1 12 14 Z" />
            <path d="M6 8 A4 4 0 0 1 10 12 A4 4 0 0 1 6 16 A4 4 0 0 1 2 12 A4 4 0 0 1 6 8 Z" />
            <path d="M18 8 A4 4 0 0 1 22 12 A4 4 0 0 1 18 16 A4 4 0 0 1 14 12 A4 4 0 0 1 18 8 Z" />
          </svg>
        </div>
      ))}
    </div>
  );

  return (
    <section id="case-studies" className="relative py-24 bg-[#020817] overflow-hidden select-none text-left space-y-32">
      
      {/* 1. Fintech Insights Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-start relative z-10 px-6 md:px-12">
        <div className="lg:col-span-4 flex flex-col items-start">
          <h2 className="text-white text-3xl md:text-4.5xl font-sans font-medium tracking-tight leading-tight mb-8 max-w-sm">
            Get yourself up-to-speed on all the things happening in fintech
          </h2>
          <a 
            href="#contact"
            className="border border-slate-800 hover:border-slate-700 bg-transparent text-slate-300 hover:text-white text-xs font-semibold uppercase tracking-widest px-8 py-3 rounded-lg transition-all duration-300"
          >
            Insights
          </a>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Card 1 */}
          <div className="w-full rounded-2xl border border-slate-900 bg-slate-950/45 p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center glass-panel">
            <div className="w-full md:w-1/3 bg-[#070d1e] rounded-xl py-8 flex items-center justify-center shrink-0 border border-slate-900">
              <GeometricGrid />
            </div>
            <div className="flex-grow flex flex-col justify-between text-left h-full">
              <div>
                <span className="text-[9px] font-bold text-slate-500 tracking-widest uppercase block mb-2">Getting Started</span>
                <h3 className="text-white text-lg md:text-xl font-bold leading-snug mb-3">
                  How to transition from a traditional to a digital bank
                </h3>
                <p className="text-[10px] text-slate-500 font-medium">
                  David Grohl <span className="mx-1.5">•</span> 17/08/24
                </p>
              </div>
              <a 
                href="#contact"
                className="mt-6 border border-slate-850 hover:border-slate-800 bg-transparent text-slate-400 hover:text-white text-[10px] font-bold uppercase tracking-wider py-2 px-6 rounded-lg text-center transition-all duration-300 max-w-[140px]"
              >
                Read More
              </a>
            </div>
          </div>

          {/* Cards 2 & 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2].map((card) => (
              <div key={card} className="rounded-2xl border border-slate-900 bg-slate-950/45 p-6 flex flex-col justify-between glass-panel text-left min-h-[220px]">
                <div>
                  <span className="text-[9px] font-bold text-slate-500 tracking-widest uppercase block mb-2">Getting Started</span>
                  <h3 className="text-white text-base md:text-lg font-bold leading-snug mb-3">
                    How to transition from a traditional to a digital bank
                  </h3>
                  <p className="text-[10px] text-slate-500 font-medium mb-6">
                    David Grohl <span className="mx-1.5">•</span> 17/08/24
                  </p>
                </div>
                <a 
                  href="#contact"
                  className="border border-slate-850 hover:border-slate-800 bg-transparent text-slate-400 hover:text-white text-[10px] font-bold uppercase tracking-wider py-2 px-6 rounded-lg text-center transition-all duration-300 max-w-[140px]"
                >
                  Read More
                </a>
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-4">
            <a 
              href="#contact" 
              className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-colors"
            >
              Read All Insights <span className="text-sm">→</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Our Case Studies Carousel Section */}
      <div className="max-w-7xl mx-auto w-full relative z-10 px-6 md:px-12 flex flex-col items-center">
        <h2 className="text-white text-3xl md:text-4.5xl font-sans font-medium tracking-tight leading-none text-center mb-16">
          Our Case Studies
        </h2>

        {/* Stacked Carousel representation strictly matching screenshot */}
        <div className="relative w-full max-w-4xl h-[340px] flex items-center justify-center">
          {/* Stacked Card behind (left) */}
          <div className="absolute left-[5%] scale-[0.9] opacity-35 blur-[1px] w-[80%] max-w-3xl h-[280px] rounded-2xl border border-slate-900 bg-slate-950/45 p-6 flex gap-6 items-center pointer-events-none z-0" />
          
          {/* Stacked Card behind (right) */}
          <div className="absolute right-[5%] scale-[0.9] opacity-35 blur-[1px] w-[80%] max-w-3xl h-[280px] rounded-2xl border border-slate-900 bg-slate-950/45 p-6 flex gap-6 items-center pointer-events-none z-0" />

          {/* Active Centered Case Study Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-[90%] max-w-3xl h-[280px] rounded-2xl border border-slate-800 bg-[#0d1329]/90 backdrop-blur-md p-6 md:p-8 flex flex-col md:flex-row gap-8 items-center shadow-2xl z-10 relative"
          >
            {/* Left side grid visual */}
            <div className="w-full md:w-1/3 bg-[#070d1e] rounded-xl py-6 flex items-center justify-center shrink-0 border border-slate-900">
              <GeometricGrid />
            </div>

            {/* Right side info */}
            <div className="flex-grow flex flex-col justify-between text-left h-full py-2">
              <div>
                <span className="text-[9px] font-bold text-slate-500 tracking-widest uppercase block mb-2">Getting Started</span>
                <h3 className="text-white text-lg md:text-xl font-bold leading-snug mb-3">
                  How we help brand reach out to more people
                </h3>
                <div className="flex items-center gap-2 mb-6">
                  <div className="h-4.5 w-4.5 rounded-full bg-slate-800 flex items-center justify-center text-blue-500 text-[8px]">⚡</div>
                  <span className="text-[10px] text-slate-400 font-medium">Zoomerr</span>
                </div>
              </div>
              <a 
                href="#contact"
                className="border border-slate-800 hover:border-slate-700 bg-transparent text-slate-400 hover:text-white text-[10px] font-bold uppercase tracking-wider py-2 px-6 rounded-lg text-center transition-all duration-300 max-w-[140px]"
              >
                Read More
              </a>
            </div>
          </motion.div>
        </div>

        {/* Carousel controls */}
        <div className="w-full max-w-3xl flex justify-between items-center mt-6">
          <div className="flex items-center gap-3">
            <button className="h-9 w-9 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <ChevronLeft className="h-4 w-4" />
            </button>
            
            {/* Dots */}
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-6 rounded-full bg-blue-500"></span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-800"></span>
              <span className="h-1.5 w-1.5 rounded-full bg-slate-800"></span>
            </div>

            <button className="h-9 w-9 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <a 
            href="#contact" 
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-colors"
          >
            View All <span className="text-sm">→</span>
          </a>
        </div>
      </div>

      {/* 3. Curved Card Paperless Banner strictly matching figma */}
      <div className="max-w-7xl mx-auto w-full px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden relative border border-slate-800 bg-[#0d1329]/80 backdrop-blur-md p-8 md:p-16 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8 text-left w-full"
        >
          {/* Outlined Background Text logo */}
          <div className="absolute inset-0 flex items-center justify-end pointer-events-none select-none z-0 pr-12 opacity-35">
            <span className="text-[12vw] font-black font-sans text-slate-800/10 tracking-tighter leading-none stroke-text select-none">
              N7
            </span>
          </div>

          <div className="max-w-xl relative z-10">
            <h2 className="text-white text-2xl md:text-3.5xl font-sans font-medium tracking-tight leading-tight mb-4">
              Take the full advantage of<br />going paper-less now.
            </h2>
            <p className="text-slate-400 text-xs md:text-sm font-normal leading-relaxed max-w-md">
              CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0 w-full md:w-auto relative z-10">
            <a 
              href="#contact"
              className="w-full md:w-auto text-center border border-slate-800 hover:border-slate-700 bg-transparent text-slate-300 hover:text-white font-semibold px-6 py-3 rounded-lg transition-all duration-300 uppercase text-xs tracking-wider"
            >
              Contact Us
            </a>
            <a 
              href="#contact"
              className="w-full md:w-auto text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300 uppercase text-xs tracking-wider"
            >
              Request Demo
            </a>
          </div>
        </motion.div>
      </div>

    </section>
  );
};

export default CaseStudiesSection;
