import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const Navbar = () => {
  return (
    <div className="fixed top-6 left-0 w-full z-50 px-4 md:px-12 flex justify-center pointer-events-none">
      <motion.nav 
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-4xl rounded-xl border border-slate-800/80 bg-slate-950/65 backdrop-blur-xl px-6 md:px-8 py-3.5 flex justify-between items-center shadow-2xl pointer-events-auto"
      >
        {/* Left Side: Logo */}
        <a href="#" className="flex items-center group">
          <span className="text-xl font-extrabold font-sans text-white tracking-wider">
            N7
          </span>
        </a>

        {/* Middle Navigation: SOLUTIONS, RESOURCES, ABOUT US */}
        <div className="hidden md:flex items-center gap-8">
          <a 
            href="#solutions" 
            className="flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-white uppercase tracking-widest transition-colors duration-200"
          >
            Solutions
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
          </a>
          
          <a 
            href="#core" 
            className="flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-white uppercase tracking-widest transition-colors duration-200"
          >
            Resources
            <ChevronDown className="h-3.5 w-3.5 text-slate-400 group-hover:text-white" />
          </a>

          <a 
            href="#case-studies" 
            className="text-xs font-semibold text-slate-300 hover:text-white uppercase tracking-widest transition-colors duration-200"
          >
            About Us
          </a>
        </div>

        {/* Right Side: REQUEST DEMO outline button */}
        <div>
          <a 
            href="#contact"
            className="inline-flex items-center border border-slate-850 hover:border-slate-700 bg-transparent text-slate-100 hover:text-white text-xs font-semibold uppercase tracking-wider px-6 py-2.5 rounded-lg transition-all duration-300"
          >
            Request Demo
          </a>
        </div>

      </motion.nav>
    </div>
  );
};

export default Navbar;
