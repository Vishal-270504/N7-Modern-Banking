import React from 'react';
import { motion } from 'framer-motion';
import { Sun, ShieldAlert, Sparkles, Zap } from 'lucide-react';

const ScrollingTicker = () => {
  const tickerItems = [
    { text: "N7", icon: <Zap className="h-4 w-4 text-orange-500" /> },
    { text: "SAY TO THE NEW WAY OF BANKING", icon: <Sun className="h-4 w-4 text-orange-500" /> },
    { text: "CORE LEDGERS EVOLVED", icon: <Sparkles className="h-4 w-4 text-orange-500" /> },
    { text: "SECURITY FIRST DEPLOYMENTS", icon: <ShieldAlert className="h-4 w-4 text-orange-500" /> },
  ];

  // Repeat the items array several times to ensure continuous marquee effect
  const repeatedItems = [...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="relative w-full overflow-hidden bg-slate-900 border-y border-slate-800/80 py-4 flex select-none">
      <motion.div 
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 25,
        }}
        className="flex gap-12 whitespace-nowrap px-6"
      >
        {repeatedItems.map((item, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <span className="text-white font-bebas text-lg md:text-xl tracking-[0.2em] font-semibold uppercase">
              {item.text}
            </span>
            <div className="h-6 w-6 rounded-full bg-slate-800 flex items-center justify-center">
              {item.icon}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollingTicker;
