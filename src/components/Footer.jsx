import React from 'react';

const Footer = () => {
  return (
    <footer className="relative z-10 w-full bg-[#01040a] border-t border-slate-950 py-20 px-6 md:px-12 select-none text-left">
      
      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] rounded-full bg-blue-900/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row justify-between items-start gap-16 mb-16">
        
        {/* Left Side: Giant N7 Text logo */}
        <div className="lg:w-1/3 flex flex-col items-start justify-between h-full">
          <h1 className="text-[20vw] lg:text-[10rem] font-sans font-extrabold tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-tr from-blue-600 to-indigo-500/20 select-none pointer-events-none mb-6">
            N7
          </h1>
        </div>

        {/* Right Side: Locations and Link columns */}
        <div className="lg:w-2/3 flex flex-col gap-12 w-full">
          
          {/* Row 1: Locations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <p className="text-white font-bold text-xs tracking-wider uppercase mb-3">London</p>
              <p className="text-slate-500 text-xs font-normal leading-relaxed">
                Linktis Infosystems Ltd – CB7,<br />26 Main Road Sundridge, TN14 6EP,<br />England, United Kingdom.
              </p>
            </div>
            <div>
              <p className="text-white font-bold text-xs tracking-wider uppercase mb-3">Dubai</p>
              <p className="text-slate-500 text-xs font-normal leading-relaxed">
                Linktis Infosystems Ltd –<br />CB7, Jumeirah Business Center 5<br />Cluster W, Jumeirah Lakes Towers,<br />Dubai, United Arab Emirates
              </p>
            </div>
            <div>
              <p className="text-white font-bold text-xs tracking-wider uppercase mb-3">London</p>
              <p className="text-slate-500 text-xs font-normal leading-relaxed">
                Linktis Infosystems Ltd –<br />CB7, Nirmal, Anand Nagar,<br />Suncity Road, Pune,<br />Maharashtra, 411051, India
              </p>
            </div>
          </div>

          {/* Row 2: Link columns */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 pt-8 border-t border-slate-950/60">
            <div>
              <p className="text-white font-bold text-xs tracking-wider uppercase mb-5">Solutions</p>
              <ul className="space-y-3.5 text-xs font-medium text-slate-500">
                <li><a href="#solutions" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Core Banking CB7 <span className="text-[10px]">→</span></a></li>
                <li><a href="#solutions" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Digital Banking N7 <span className="text-[10px]">→</span></a></li>
                <li><a href="#solutions" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Open Banking <span className="text-[10px]">→</span></a></li>
                <li><a href="#solutions" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Loan Origination System <span className="text-[10px]">→</span></a></li>
                <li><a href="#solutions" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Loan Management System <span className="text-[10px]">→</span></a></li>
                <li><a href="#solutions" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Digital Transformation <span className="text-[10px]">→</span></a></li>
              </ul>
            </div>

            <div>
              <p className="text-white font-bold text-xs tracking-wider uppercase mb-5">N7 Banking</p>
              <ul className="space-y-3.5 text-xs font-medium text-slate-500">
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">About Us <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Solutions <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Contact <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Company <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Careers <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Insights <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Core Team <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">Brand Center <span className="text-[10px]">→</span></a></li>
              </ul>
            </div>

            <div className="col-span-2 md:col-span-1">
              <p className="text-white font-bold text-xs tracking-wider uppercase mb-5">Our Socials</p>
              <ul className="space-y-3.5 text-xs font-medium text-slate-500">
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">LinkedIn <span className="text-[10px]">→</span></a></li>
                <li><a href="#" className="hover:text-blue-500 transition-colors flex items-center gap-1.5">X <span className="text-[10px]">→</span></a></li>
              </ul>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Copyright bar */}
      <div className="max-w-7xl mx-auto w-full border-t border-slate-950/60 pt-8 flex flex-col justify-start items-start gap-4">
        <p className="text-[10px] text-slate-650 font-normal leading-relaxed text-left max-w-4xl">
          Copyright &copy; 2022 by Linktis Infosystems Limited — (CB7 and N7 as Commercial Brand) — [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100593]
        </p>
      </div>

    </footer>
  );
};

export default Footer;
