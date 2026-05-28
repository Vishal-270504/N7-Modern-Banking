import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const PaperlessBanner = ({ variant = "default" }) => {
  if (variant === "card") {
    return (
      <div className="px-6 md:px-12 my-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto rounded-3xl overflow-hidden relative border border-slate-800 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 p-8 md:p-16 shadow-2xl glass-panel text-left"
        >
          {/* Glowing backplate */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-blue-600/10 blur-[100px] pointer-events-none" />
          
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="max-w-xl">
              <h2 className="text-white text-2xl md:text-3xl font-extrabold tracking-tight leading-tight mb-4">
                Take the full advantage of going paper-less now.
              </h2>
              <p className="text-slate-400 text-xs md:text-sm font-medium leading-relaxed">
                Unlock instant digital card issuance, automated clearing, and electronic client onboarding modules. Accelerate time-to-market.
              </p>
            </div>

            <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
              <a 
                href="#contact"
                className="w-full md:w-auto text-center border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300"
              >
                Learn more
              </a>
              <a 
                href="#contact"
                className="w-full md:w-auto text-center inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300"
              >
                Sign up
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <section className="relative py-20 px-6 md:px-12 bg-slate-950/80 border-y border-slate-900 select-none text-left">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 relative z-10">
        <div className="max-w-xl">
          <h2 className="text-white text-2xl md:text-3xl font-extrabold tracking-tight leading-tight mb-4">
            Take the full advantage of going paper-less now.
          </h2>
          <p className="text-slate-400 text-sm font-medium leading-relaxed">
            Transition core ledgers, clearings, compliance logging, and customer operations to high-efficiency automated digital clouds.
          </p>
        </div>

        <div className="flex items-center gap-4 shrink-0 w-full md:w-auto">
          <a 
            href="#contact"
            className="w-full md:w-auto text-center border border-slate-800 hover:border-slate-700 bg-slate-900/60 hover:bg-slate-900 text-slate-300 hover:text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300"
          >
            Learn more
          </a>
          <a 
            href="#contact"
            className="w-full md:w-auto text-center inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3.5 rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all duration-300"
          >
            Sign up
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default PaperlessBanner;
