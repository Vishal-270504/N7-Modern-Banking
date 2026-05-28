import React from 'react';
import { motion } from 'framer-motion';

const CoreBankingSection = () => {
  return (
    <section id="core" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#020817] overflow-hidden select-none text-left">
      
      {/* Giant CB7 Background Outline Text strictly matching screenshot */}
      <div className="absolute inset-0 flex items-center justify-start pointer-events-none select-none z-0 pl-12 md:pl-24">
        <span className="text-[25vw] font-black font-sans text-slate-900/15 tracking-tighter leading-none stroke-text select-none">
          CB7
        </span>
      </div>

      {/* Decorative Glow */}
      <div className="absolute top-1/4 right-[-10%] w-[45vw] h-[45vw] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Info Column */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl font-sans font-medium tracking-tight leading-tight mb-6">
            A complete cloud-based<br />core banking.
          </h2>
          <p className="text-slate-400 text-sm sm:text-base font-normal leading-relaxed mb-8 max-w-sm">
            Faster time to market with our cloud-based core banking services
          </p>

          <a 
            href="#contact"
            className="bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-300 uppercase text-xs tracking-wider mb-6"
          >
            Request Demo
          </a>

          <a 
            href="#solutions"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-500 uppercase tracking-widest hover:text-blue-400 transition-colors"
          >
            Learn More <span className="text-sm">→</span>
          </a>
        </div>

        {/* Right Laptop & AML Dashboard Mockup Column */}
        <div className="lg:col-span-7 relative flex flex-col items-center">
          
          {/* Laptop Screen Body */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="w-full bg-[#0d1329] rounded-t-2xl border-t border-x border-slate-800 shadow-2xl p-3 md:p-4 aspect-[1.6/1] overflow-hidden flex flex-col"
          >
            {/* AML Dashboard Content */}
            <div className="bg-[#f8fafc] text-slate-800 rounded-lg p-3 flex-grow flex flex-col overflow-hidden text-left text-[9px] md:text-xs">
              
              {/* Header */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 mb-2">
                <div>
                  <h4 className="font-extrabold text-slate-900 text-sm md:text-base leading-none">AML Dashboard</h4>
                  <span className="text-[7px] text-slate-400 font-mono">XXXXXXXXX</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-600"></span>
                  <span className="h-2 w-2 rounded-full bg-slate-200"></span>
                </div>
              </div>

              {/* Top Widgets Row */}
              <div className="grid grid-cols-12 gap-2 mb-2.5">
                {/* 450 STR Widget */}
                <div className="col-span-8 bg-white border border-slate-100 p-2 rounded flex justify-between items-center shadow-sm">
                  <div>
                    <p className="text-xl md:text-2.5xl font-extrabold text-red-500 leading-none">450</p>
                    <p className="text-[7px] text-slate-400 font-semibold mt-1">Total STR ( Suspicious Transaction Report )</p>
                  </div>
                  <div className="h-6 w-6 rounded-full bg-red-100 flex items-center justify-center text-red-500">
                    🎯
                  </div>
                </div>

                {/* 3 Days Widget */}
                <div className="col-span-4 bg-white border border-slate-100 p-2 rounded flex flex-col justify-between shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[3px] bg-yellow-500" />
                  <p className="text-xl md:text-2.5xl font-extrabold text-slate-800 leading-none mt-1">3</p>
                  <p className="text-[7px] text-slate-400 font-semibold leading-none">Days Pending for AML Process</p>
                </div>
              </div>

              {/* Charts Segment Grid */}
              <div className="grid grid-cols-12 gap-2 mb-2.5 flex-grow-0">
                {/* Donut Chart */}
                <div className="col-span-7 bg-white border border-slate-100 p-2 rounded shadow-sm flex flex-col justify-between">
                  <span className="text-[7px] font-bold text-slate-600 block mb-2">Suspicious Transactions as on 10-01-2022</span>
                  <div className="flex items-center justify-around">
                    <div className="h-16 w-16 rounded-full border-[6px] border-emerald-500 border-b-yellow-500 border-r-red-500 flex items-center justify-center relative">
                      <div className="text-center">
                        <p className="text-[8px] font-extrabold text-slate-800">452</p>
                        <p className="text-[5px] text-slate-400 uppercase">STR</p>
                      </div>
                    </div>
                    <div className="text-[6px] text-slate-500 space-y-1">
                      <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span><span>Reason 1</span></div>
                      <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-yellow-500"></span><span>Reason 2</span></div>
                      <div className="flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-red-500"></span><span>Reason 3</span></div>
                    </div>
                  </div>
                </div>

                {/* STR Summary Bar Graph */}
                <div className="col-span-5 bg-white border border-slate-100 p-2 rounded shadow-sm flex flex-col justify-between">
                  <span className="text-[7px] font-bold text-slate-600 block mb-2">STR Summary</span>
                  <div className="flex items-end justify-between h-14 px-2">
                    <div className="flex flex-col items-center w-full">
                      <div className="w-2.5 bg-yellow-500 h-10 rounded-t" />
                      <span className="text-[5px] text-slate-400 mt-1">5 Nov 2021</span>
                    </div>
                    <div className="flex flex-col items-center w-full">
                      <div className="w-2.5 bg-orange-500 h-12 rounded-t" />
                      <span className="text-[5px] text-slate-400 mt-1">6 Nov 2021</span>
                    </div>
                    <div className="flex flex-col items-center w-full">
                      <div className="w-2.5 bg-red-500 h-8 rounded-t" />
                      <span className="text-[5px] text-slate-400 mt-1">7 Nov 2021</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* AML Report Table */}
              <div className="bg-white border border-slate-100 p-2 rounded shadow-sm flex-grow overflow-y-auto">
                <span className="text-[7px] font-bold text-slate-600 block mb-1.5">AML Report</span>
                <table className="w-full text-left text-[6px]">
                  <thead>
                    <tr className="bg-blue-900 text-white font-bold">
                      <th className="p-1">AML Case ID</th>
                      <th className="p-1">Branch ID</th>
                      <th className="p-1">Identified Date</th>
                      <th className="p-1">Date of Transaction</th>
                      <th className="p-1">Mode</th>
                      <th className="p-1 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {[
                      { id: "223", branch: "Branch 1", date: "10-01-2022", txnDate: "27-12-2021", mode: "IMPS", amount: "$50" },
                      { id: "198", branch: "Branch 3", date: "02-01-2022", txnDate: "17-12-2021", mode: "NEFT", amount: "$60" },
                      { id: "205", branch: "Branch 1", date: "01-01-2022", txnDate: "27-12-2021", mode: "RTGS", amount: "$85" },
                      { id: "189", branch: "Branch 5", date: "18-12-2021", txnDate: "16-12-2021", mode: "UPI", amount: "$152" }
                    ].map((row) => (
                      <tr key={row.id}>
                        <td className="p-1 font-bold">{row.id}</td>
                        <td className="p-1">{row.branch}</td>
                        <td className="p-1">{row.date}</td>
                        <td className="p-1">{row.txnDate}</td>
                        <td className="p-1">{row.mode}</td>
                        <td className="p-1 text-right font-bold text-slate-800">{row.amount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

            </div>
          </motion.div>

          {/* Laptop Base Bezel Bevel (Blue/Slate Outline) */}
          <div className="w-[110%] h-3 bg-slate-900 border-x border-b border-slate-700/80 rounded-b-xl shadow-2xl relative">
            {/* Display indentation notch */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-800 rounded-b-md" />
          </div>

        </div>

      </div>

      {/* Adding custom styling for the CB7 outline text stroke */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.05);
          color: transparent;
        }
      `}</style>

    </section>
  );
};

export default CoreBankingSection;
