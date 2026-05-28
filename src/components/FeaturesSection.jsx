import React from 'react';
import { motion } from 'framer-motion';
import { Check, ChevronRight } from 'lucide-react';

const FeaturesSection = () => {
  const leftChecklist = [
    "Customer-On Boarding",
    "Managing deposits and withdrawals",
    "Transaction management",
    "Interest Calculation",
    "Payments processing (cash, cheques, mandates, NEFT, RTGS etc)"
  ];

  const rightChecklist = [
    "CRM Activities",
    "Configuring New Banking Products",
    "Loan disbursal and Loan management",
    "Establishing criteria for minimum balances, interest rates, number of withdrawals allowed and so on."
  ];

  return (
    <section id="features" className="relative py-24 md:py-32 px-6 md:px-12 bg-[#020817] overflow-hidden select-none text-left">
      
      {/* Decorative Glow */}
      <div className="absolute top-[20%] left-[-10%] w-[45vw] h-[45vw] rounded-full bg-blue-600/10 blur-[140px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
        
        {/* Left Side: Laptop and KYC Dashboard Mockup */}
        <div className="lg:col-span-6 flex flex-col items-center">
          
          {/* Laptop Screen Body */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8 }}
            className="w-full bg-[#0d1329] rounded-t-2xl border-t border-x border-slate-800 shadow-2xl p-3 md:p-4 aspect-[1.6/1] overflow-hidden flex flex-col relative"
          >
            {/* KYC Dashboard Content */}
            <div className="bg-[#f8fafc] text-slate-800 rounded-lg p-3 flex-grow flex flex-col overflow-hidden text-[8px] md:text-[10px] relative">
              
              {/* Window bar */}
              <div className="flex justify-between items-center pb-2 border-b border-slate-200 mb-2">
                <div className="flex items-center gap-1">
                  <span className="font-extrabold text-slate-900 text-xs leading-none">KYC Dashboard</span>
                  <span className="text-[6px] text-slate-400 font-mono">XXXX</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-8 bg-slate-200 rounded-sm"></span>
                  <span className="h-4 w-4 rounded-full bg-slate-300"></span>
                </div>
              </div>

              {/* Stats Widgets Row */}
              <div className="grid grid-cols-4 gap-1.5 mb-2.5">
                <div className="bg-white border border-slate-100 p-1.5 rounded shadow-sm">
                  <p className="text-sm font-bold text-blue-600 leading-none">115</p>
                  <p className="text-[5px] text-slate-400 mt-0.5">Customers</p>
                </div>
                <div className="bg-white border border-slate-100 p-1.5 rounded shadow-sm">
                  <p className="text-sm font-bold text-yellow-600 leading-none">940</p>
                  <p className="text-[5px] text-slate-400 mt-0.5">In-Progress</p>
                </div>
                <div className="bg-white border border-slate-100 p-1.5 rounded shadow-sm">
                  <p className="text-sm font-bold text-emerald-600 leading-none">1,050</p>
                  <p className="text-[5px] text-slate-400 mt-0.5">KYC Completed</p>
                </div>
                <div className="bg-white border border-slate-100 p-1.5 rounded shadow-sm">
                  <p className="text-sm font-bold text-red-600 leading-none">42</p>
                  <p className="text-[5px] text-slate-400 mt-0.5">Failed Records</p>
                </div>
              </div>

              {/* Main content grid: Branches table & bar chart */}
              <div className="grid grid-cols-12 gap-2 flex-grow overflow-hidden">
                {/* Branches Table */}
                <div className="col-span-5 bg-white border border-slate-100 p-1.5 rounded shadow-sm flex flex-col justify-between">
                  <span className="text-[6px] font-bold text-slate-600 block mb-1">Branches</span>
                  <table className="w-full text-[5px] text-left">
                    <thead>
                      <tr className="bg-slate-100 text-slate-500 font-bold">
                        <th className="p-0.5">Branch</th>
                        <th className="p-0.5">Total</th>
                        <th className="p-0.5">Done</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 text-slate-600">
                      <tr><td className="p-0.5 font-bold">Block-1</td><td className="p-0.5">320</td><td className="p-0.5 text-emerald-500">280</td></tr>
                      <tr><td className="p-0.5 font-bold">Block-2</td><td className="p-0.5">140</td><td className="p-0.5 text-emerald-500">120</td></tr>
                      <tr><td className="p-0.5 font-bold">Block-3</td><td className="p-0.5">210</td><td className="p-0.5 text-emerald-500">190</td></tr>
                    </tbody>
                  </table>
                </div>

                {/* Periodic response bar chart */}
                <div className="col-span-7 bg-white border border-slate-100 p-1.5 rounded shadow-sm flex flex-col justify-between">
                  <span className="text-[6px] font-bold text-slate-600 block mb-1">Periodic Response | All Branches</span>
                  <div className="flex items-end justify-between h-12 px-1">
                    <div className="w-2 bg-blue-500 h-10 rounded-t" />
                    <div className="w-2 bg-emerald-500 h-8 rounded-t" />
                    <div className="w-2 bg-yellow-500 h-6 rounded-t" />
                    <div className="w-2 bg-blue-500 h-12 rounded-t" />
                    <div className="w-2 bg-emerald-500 h-10 rounded-t" />
                    <div className="w-2 bg-yellow-500 h-7 rounded-t" />
                  </div>
                </div>
              </div>

              {/* Overlapping Float Card: Failed Records strictly matching Figma */}
              <div className="absolute right-2 bottom-2 top-10 w-[140px] md:w-[170px] bg-white border border-slate-200 rounded shadow-xl p-2 flex flex-col justify-between z-20 text-left">
                <div className="flex justify-between items-center pb-1 border-b border-slate-100 mb-1">
                  <span className="text-[6px] font-extrabold text-red-500 flex items-center gap-1">
                    <span className="h-2 w-2 rounded-full bg-red-500 text-white flex items-center justify-center font-mono text-[5px]">22</span>
                    Failed Records
                  </span>
                  <span className="text-[4px] text-slate-400">Chandni Chowk</span>
                </div>
                
                {/* Active Error Item detail */}
                <div className="bg-red-50/50 border border-red-100 p-1 rounded mb-1 text-[5px]">
                  <p className="font-bold text-slate-700 leading-none">Ajeya Krishna</p>
                  <p className="text-red-500 mt-1 leading-tight">1. Aadhar Number not matching<br />2. PAN No. missing</p>
                </div>

                {/* Other Records */}
                <div className="space-y-1 overflow-y-auto max-h-[80px]">
                  {[
                    { id: "0096-CD", name: "Raghu Nandan" },
                    { id: "0096-CE", name: "Raghu Nandan" },
                    { id: "0096-CF", name: "Raghu Nandan" }
                  ].map((rec, i) => (
                    <div key={i} className="flex justify-between items-center text-[5px] py-0.5 border-b border-slate-50">
                      <div>
                        <span className="text-[4px] font-mono text-slate-400">{rec.id}</span>
                        <p className="font-semibold text-slate-700 leading-none">{rec.name}</p>
                      </div>
                      <ChevronRight className="h-2 w-2 text-slate-400" />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>

          {/* Laptop Base Bezel Outline */}
          <div className="w-[110%] h-3 bg-slate-900 border-x border-b border-slate-700/80 rounded-b-xl shadow-2xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-slate-800 rounded-b-md" />
          </div>

        </div>

        {/* Right Side: Title + Checklist */}
        <div className="lg:col-span-6 flex flex-col items-start text-left">
          
          <h2 className="text-white text-3xl md:text-4.5xl font-sans font-medium tracking-tight leading-tight mb-8 max-w-lg">
            Run a more efficient, flexible, and digitally connected core banking system
          </h2>

          <h3 className="text-slate-200 text-xs font-mono tracking-[0.25em] uppercase mb-6">
            What you will get:
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 w-full">
            {/* Left checklist column */}
            <div className="space-y-4">
              {leftChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md shadow-blue-500/10">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-slate-300 text-xs sm:text-sm font-medium leading-normal">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Right checklist column */}
            <div className="space-y-4">
              {rightChecklist.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded-full bg-blue-600 flex items-center justify-center text-white shrink-0 mt-0.5 shadow-md shadow-blue-500/10">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </div>
                  <span className="text-slate-300 text-xs sm:text-sm font-medium leading-normal">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default FeaturesSection;
