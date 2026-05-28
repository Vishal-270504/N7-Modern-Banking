import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Bell, Shield, Wallet, Plus, Grid3X3 } from 'lucide-react';
import heroWoman from '../assets/hero_woman.png';

const HeroSection = () => {
  const logos = [
    { name: "SHELLS", type: "text" },
    { name: "SmartFinder", type: "text" },
    { name: "Zoomerr", type: "text" },
    { name: "ArtVenue", type: "text" },
    { name: "kontrastr", type: "text" },
    { name: "WAVESMARATHON", type: "text" }
  ];

  return (
    <section className="relative min-h-screen w-full pt-40 pb-20 px-6 md:px-12 flex flex-col justify-between bg-[#020817] overflow-hidden select-none">
      
      {/* Background decoration glows */}
      <div className="absolute top-1/3 right-[5%] w-[45vw] h-[45vw] rounded-full bg-blue-600/15 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-10 left-[5%] w-[35vw] h-[35vw] rounded-full bg-indigo-900/10 blur-[150px] pointer-events-none z-0" />

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 flex-grow">
        
        {/* Left Side Content */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          {/* Main Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-white font-sans text-4xl sm:text-5xl md:text-6xl font-medium tracking-tight leading-[1.1] mb-6"
          >
            The new foundation<br />
            of modern banking
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed max-w-lg mb-10"
          >
            We drive innovation and growth, provide seamless customer experience and operational excellence
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-6"
          >
            <a 
              href="#contact"
              className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-300 uppercase text-xs tracking-wider"
            >
              Request Demo
            </a>
            
            <a 
              href="#solutions"
              className="border border-purple-500/60 bg-transparent hover:bg-purple-950/20 text-slate-200 font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 uppercase text-xs tracking-wider"
            >
              Contact Us
            </a>
          </motion.div>

        </div>

        {/* Right Side: Exact Figma Card Layout & Overlays */}
        <div className="lg:col-span-6 relative flex justify-center items-center">
          
          <div className="relative w-full max-w-[620px] h-[360px] flex items-center justify-center">
            
            {/* Blue backplate glow strictly matching image */}
            <div className="absolute w-[60%] h-[60%] rounded-full bg-blue-500/35 blur-[70px] pointer-events-none z-0" />

            {/* Central Woman Image Card (figma spec 562x301) */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-[562px] max-w-full h-[301px] rounded-[32px] overflow-hidden border border-slate-800/80 bg-slate-950 shadow-2xl relative z-10"
            >
              <img 
                src={heroWoman} 
                alt="Representative Woman with Laptop" 
                className="w-full h-full object-cover filter brightness-[0.75]"
              />
            </motion.div>

            {/* Floating Card 1 (Left Overlap): Recent Activity */}
            <motion.div 
              initial={{ x: -40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="absolute left-[-20px] bottom-[20px] z-20 w-[240px] rounded-2xl border border-slate-800 bg-[#0d1329]/80 backdrop-blur-md p-4 shadow-2xl text-left"
            >
              <p className="text-white font-semibold text-xs mb-3">Recent activity</p>
              
              {/* Tabs */}
              <div className="flex gap-1.5 pb-3 mb-3 border-b border-slate-800/60 overflow-x-auto scrollbar-none">
                <span className="text-[8px] font-bold text-slate-400 bg-slate-800/50 px-2 py-0.5 rounded-full cursor-pointer shrink-0">This Day</span>
                <span className="text-[8px] font-bold text-white bg-blue-600 px-2 py-0.5 rounded-full cursor-pointer shrink-0">This Week</span>
                <span className="text-[8px] font-bold text-slate-400 hover:text-slate-200 cursor-pointer shrink-0">This Month</span>
              </div>

              {/* List Item */}
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-white leading-none">To Jin <span className="text-slate-500 font-normal">- Work</span></p>
                    <p className="text-[8px] text-slate-500 mt-1">12 jun 2022</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-white font-mono">-$59</span>
              </div>
            </motion.div>

            {/* Floating Card 2 (Right Overlap): Toni Kross Balance */}
            <motion.div 
              initial={{ x: 40, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute right-[-20px] top-[30px] z-20 w-[220px] rounded-2xl border border-slate-800 bg-[#0d1329]/80 backdrop-blur-md p-4 shadow-2xl text-left"
            >
              {/* Header profile row */}
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center font-bold text-blue-400 text-xs">
                    TK
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-white leading-none">Toni Kross</p>
                    <p className="text-[8px] text-slate-500 mt-0.5">Good Morning</p>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-white">
                  <Bell className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Balance */}
              <div className="mb-4">
                <p className="text-[8px] text-slate-500 uppercase tracking-wider">Total balance</p>
                <p className="text-lg font-extrabold text-white mt-0.5">$42,295.00 <span className="text-slate-400 font-medium text-[10px]">USD</span></p>
              </div>

              {/* Actions Grid */}
              <div className="grid grid-cols-3 gap-1 pt-3 border-t border-slate-800/60">
                <div className="flex flex-col items-center cursor-pointer group">
                  <div className="h-7 w-7 rounded-lg bg-slate-800/80 group-hover:bg-slate-700 flex items-center justify-center text-blue-400 mb-1 transition-colors">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-[7px] font-medium text-slate-400 text-center uppercase tracking-wide leading-none">Transfer</span>
                </div>
                <div className="flex flex-col items-center cursor-pointer group">
                  <div className="h-7 w-7 rounded-lg bg-slate-800/80 group-hover:bg-slate-700 flex items-center justify-center text-blue-400 mb-1 transition-colors">
                    <Plus className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-[7px] font-medium text-slate-400 text-center uppercase tracking-wide leading-none">Add Money</span>
                </div>
                <div className="flex flex-col items-center cursor-pointer group">
                  <div className="h-7 w-7 rounded-lg bg-slate-800/80 group-hover:bg-slate-700 flex items-center justify-center text-blue-400 mb-1 transition-colors">
                    <Grid3X3 className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-[7px] font-medium text-slate-400 text-center uppercase tracking-wide leading-none">More</span>
                </div>
              </div>

            </motion.div>

          </div>

        </div>

      </div>

      {/* Trusted By logo strip segment */}
      <div className="max-w-7xl mx-auto w-full border-t border-slate-900/50 pt-8 mt-12 text-left relative z-10">
        <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mb-4">Trusted By:</p>
        <div className="flex flex-wrap items-center gap-x-12 gap-y-4 opacity-50">
          {logos.map((logo) => (
            <span 
              key={logo.name} 
              className="text-white text-xs md:text-sm font-sans font-bold uppercase tracking-[0.25em]"
            >
              {logo.name}
            </span>
          ))}
        </div>
      </div>

    </section>
  );
};

export default HeroSection;
