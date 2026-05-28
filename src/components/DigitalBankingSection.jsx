import React from 'react';
import { motion } from 'framer-motion';
import { Check, Bell, Plus, Grid3X3, ArrowUpRight, User, Settings, ShieldAlert, LogOut, ChevronRight } from 'lucide-react';

const DigitalBankingSection = () => {
  return (
    <section id="app" className="relative py-24 md:py-32 px-6 md:px-12 bg-gradient-to-b from-[#f3f7fb] via-[#e8f1f8] to-[#f3f7fb] overflow-hidden select-none text-left">
      
      {/* Giant Background Outline Lettering strictly matching Figma */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
        <span className="text-[40vw] font-black font-sans text-blue-900/[0.02] tracking-tighter leading-none stroke-text-light select-none">
          N7
        </span>
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10 space-y-32">
        
        {/* Row 1: Digital Banking Intro & Phone 1 & Regulatory Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Top Left info */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <h2 className="text-slate-900 text-3xl md:text-4xl font-sans font-medium tracking-tight leading-tight mb-4">
              Digital banking<br />out-of-the-box
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed mb-6 max-w-sm">
              N7 helps your financial institution improve the client experience, automate and optimize procedures
            </p>
            <a 
              href="#contact"
              className="bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-lg shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 transition-all duration-300 uppercase text-xs tracking-wider mb-4"
            >
              Request Demo
            </a>
            <a 
              href="#solutions"
              className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 uppercase tracking-widest hover:text-blue-500 transition-colors"
            >
              Learn More <span className="text-sm">→</span>
            </a>
          </div>

          {/* Center Mobile 1 */}
          <div className="lg:col-span-4 flex justify-center">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[280px] bg-slate-950 rounded-[40px] p-2.5 shadow-2xl border-[5px] border-slate-900 relative"
            >
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                <span className="h-1 w-1 rounded-full bg-slate-800"></span>
              </div>

              {/* Screen Content 1 */}
              <div className="bg-slate-900 rounded-[32px] overflow-hidden p-4 pt-6 flex flex-col gap-3 text-left text-white h-[420px] justify-between text-[8px] md:text-[9px]">
                
                {/* Profile Header */}
                <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-1.5">
                    <div className="h-6 w-6 rounded-full bg-blue-500/20 flex items-center justify-center font-bold text-blue-400">TK</div>
                    <div>
                      <p className="font-bold text-white leading-none">Toni Kross</p>
                      <p className="text-[6px] text-slate-500">Good Morning</p>
                    </div>
                  </div>
                  <Bell className="h-3 w-3 text-slate-400" />
                </div>

                {/* Balance */}
                <div>
                  <p className="text-[6px] text-slate-500 uppercase">Total balance</p>
                  <p className="text-base font-extrabold text-white mt-0.5">$42,295.00 <span className="text-[8px] text-slate-400 font-medium">USD</span></p>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-3 gap-1 pt-1">
                  <div className="flex flex-col items-center"><div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-blue-400"><ArrowUpRight className="h-3 w-3" /></div><span className="text-[5px] text-slate-400 mt-1 uppercase">Transfer</span></div>
                  <div className="flex flex-col items-center"><div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-blue-400"><Plus className="h-3 w-3" /></div><span className="text-[5px] text-slate-400 mt-1 uppercase">Add Money</span></div>
                  <div className="flex flex-col items-center"><div className="h-6 w-6 rounded bg-slate-800 flex items-center justify-center text-blue-400"><Grid3X3 className="h-3 w-3" /></div><span className="text-[5px] text-slate-400 mt-1 uppercase">More</span></div>
                </div>

                {/* Recent activity stream */}
                <div className="flex-grow flex flex-col justify-end">
                  <span className="text-[6px] font-bold text-slate-500 uppercase block mb-1">Recent activity</span>
                  <div className="space-y-1.5">
                    {[
                      { name: "To Jin - Work", date: "12 jun 2022", value: "-$59" },
                      { name: "From Google - Salary", date: "10 jun 2022", value: "+$2500" },
                      { name: "To David - Work", date: "7 jun 2022", value: "-$279" }
                    ].map((tx, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-slate-800/40 p-1.5 rounded">
                        <div>
                          <p className="font-bold text-white leading-none">{tx.name}</p>
                          <p className="text-[5px] text-slate-500 mt-0.5">{tx.date}</p>
                        </div>
                        <span className="font-bold text-white font-mono">{tx.value}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-800/80 text-[6px] text-slate-500">
                  <span className="text-white font-bold">Home</span>
                  <span>Card</span>
                  <span>Transaction</span>
                  <span>Profile</span>
                </div>

              </div>
            </motion.div>
          </div>

          {/* Right Checklist */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <h3 className="text-slate-900 font-bold text-lg mb-3">Fully compliant with regulatory requirement</h3>
            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed mb-6">
              The governance of risk management with regulations is achieved by our risk management framework that is fully integrated to work with digital bank's operational risk protocols and procedures.
            </p>
            <div className="space-y-3">
              {["Pre-integrated Security System", "Fully Compliant With Regulatory Requirement", "Digitally Connected Core"].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-sm"><Check className="h-2.5 w-2.5 stroke-[3]" /></div>
                  <span className="text-slate-700 text-xs font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Row 2: Legacy Systems & Phone 2 (Chart View) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Checklist */}
          <div className="lg:col-span-4 order-2 lg:order-1 flex flex-col items-start lg:pl-12">
            <h3 className="text-slate-900 font-bold text-lg mb-3">No legacy IT systems</h3>
            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed mb-6">
              Our Digital Banking solution and multilayered approach help financial institutions take advantage of digital transformation by ensuring customer trust and regulatory compliance.
            </p>
            <div className="space-y-3">
              {["Adaptive & Intelligent API monetization", "Ambient User Experience", "Cloud-native With lower TCO"].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-sm"><Check className="h-2.5 w-2.5 stroke-[3]" /></div>
                  <span className="text-slate-700 text-xs font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Mobile 2 */}
          <div className="lg:col-span-8 order-1 lg:order-2 flex justify-center lg:justify-start lg:pl-24">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[280px] bg-slate-950 rounded-[40px] p-2.5 shadow-2xl border-[5px] border-slate-900 relative"
            >
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                <span className="h-1 w-1 rounded-full bg-slate-800"></span>
              </div>

              {/* Screen Content 2 (Chart View) */}
              <div className="bg-slate-900 rounded-[32px] overflow-hidden p-4 pt-6 flex flex-col gap-3 text-left text-white h-[420px] justify-between text-[8px] md:text-[9px]">
                
                {/* Mini balance */}
                <div className="flex justify-between items-center pb-2 border-b border-slate-800/80">
                  <div>
                    <span className="text-[5px] text-slate-500 block uppercase">Portfolio value</span>
                    <p className="text-sm font-extrabold text-white">$8,295.00 <span className="text-[7px] text-slate-400 font-medium">USD</span></p>
                  </div>
                  <span className="text-[7px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold">+12%</span>
                </div>

                {/* Graph bars representation */}
                <div className="bg-slate-950/40 p-2.5 rounded-xl border border-slate-800 flex-grow-0">
                  <div className="flex justify-between items-end h-20 gap-1.5 px-2">
                    <div className="w-full bg-slate-800 h-[30%] rounded-sm"></div>
                    <div className="w-full bg-slate-800 h-[45%] rounded-sm"></div>
                    <div className="w-full bg-blue-600 h-[60%] rounded-sm"></div>
                    <div className="w-full bg-blue-500 h-[80%] rounded-sm"></div>
                    <div className="w-full bg-blue-600 h-[40%] rounded-sm"></div>
                  </div>
                </div>

                {/* Secondary lists */}
                <div className="flex-grow flex flex-col justify-end">
                  <span className="text-[6px] font-bold text-slate-500 uppercase block mb-1">Recent activity</span>
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center bg-slate-800/40 p-1.5 rounded">
                      <div>
                        <p className="font-bold text-white leading-none">To Jin - Work</p>
                        <p className="text-[5px] text-slate-500 mt-0.5">12 jun 2022</p>
                      </div>
                      <span className="font-bold text-white font-mono">-$59</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Bar */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-800/80 text-[6px] text-slate-500">
                  <span>Home</span>
                  <span className="text-white font-bold">Card</span>
                  <span>Transaction</span>
                  <span>Profile</span>
                </div>

              </div>
            </motion.div>
          </div>

        </div>

        {/* Row 3: Phone 3 & Branchless Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Mobile 3 */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end lg:pr-24">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-[280px] bg-slate-950 rounded-[40px] p-2.5 shadow-2xl border-[5px] border-slate-900 relative"
            >
              <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-24 h-4.5 bg-slate-900 rounded-full z-20 flex items-center justify-center">
                <span className="h-1 w-1 rounded-full bg-slate-800"></span>
              </div>

              {/* Screen Content 3 (Profile View) */}
              <div className="bg-slate-900 rounded-[32px] overflow-hidden p-4 pt-6 flex flex-col gap-4 text-left text-white h-[420px] justify-between text-[8px] md:text-[9px]">
                
                {/* Profile Pic Header */}
                <div className="flex flex-col items-center py-4 border-b border-slate-800/80">
                  <div className="h-10 w-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm mb-2">TK</div>
                  <p className="font-bold text-white text-xs leading-none">Toni Kross</p>
                  <p className="text-[7px] text-slate-500 mt-1">tonikross@n7.com</p>
                </div>

                {/* Profile settings links */}
                <div className="space-y-1.5 flex-grow pt-2">
                  {[
                    { label: "Profile setting", icon: <User className="h-2.5 w-2.5 text-slate-400" /> },
                    { label: "Setting", icon: <Settings className="h-2.5 w-2.5 text-slate-400" /> },
                    { label: "Support", icon: <ShieldAlert className="h-2.5 w-2.5 text-slate-400" /> },
                    { label: "Sign out", icon: <LogOut className="h-2.5 w-2.5 text-slate-400" /> }
                  ].map((row, idx) => (
                    <div key={idx} className="flex justify-between items-center bg-slate-800/40 p-2 rounded cursor-pointer hover:bg-slate-800 transition-colors">
                      <div className="flex items-center gap-1.5">
                        {row.icon}
                        <span className="text-[8px] font-bold text-slate-200">{row.label}</span>
                      </div>
                      <ChevronRight className="h-2.5 w-2.5 text-slate-500" />
                    </div>
                  ))}
                </div>

                {/* Bottom Bar */}
                <div className="flex justify-between items-center pt-2 border-t border-slate-800/80 text-[6px] text-slate-500">
                  <span>Home</span>
                  <span>Card</span>
                  <span>Transaction</span>
                  <span className="text-white font-bold">Profile</span>
                </div>

              </div>
            </motion.div>
          </div>

          {/* Right Checklist */}
          <div className="lg:col-span-6 flex flex-col items-start lg:pl-12">
            <h3 className="text-slate-900 font-bold text-lg mb-3">No traditional branches</h3>
            <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed mb-6">
              Our Digital Banking out-of-the-box helps you to accelerate innovation while reducing risks and optimizing operational costs for a seamless branchless experience.'
            </p>
            <div className="space-y-3">
              {["Branchless & Paperless Banking", "Digital Transformation Capability", "Optimized, Adoptable and Scalable"].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 shadow-sm"><Check className="h-2.5 w-2.5 stroke-[3]" /></div>
                  <span className="text-slate-700 text-xs font-semibold">{item}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Re-aligned Curved Card Banner at the bottom context */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rounded-3xl overflow-hidden relative border border-slate-800 bg-slate-950 p-8 md:p-16 shadow-2xl flex flex-col md:flex-row justify-between items-center gap-8 text-left w-full"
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
              N7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations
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

      <style>{`
        .stroke-text-light {
          -webkit-text-stroke: 1.5px rgba(30, 58, 138, 0.08);
          color: transparent;
        }
      `}</style>

    </section>
  );
};

export default DigitalBankingSection;
