import React from 'react';
import { motion } from 'framer-motion';

export const VerseLogo = ({ className = "w-16 h-16" }: { className?: string }) => {
  return (
    <motion.div 
      className={`relative flex items-center justify-center ${className}`}
      animate={{ y: [-5, 5, -5] }}
      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
    >
      <motion.div 
        className="absolute inset-0 bg-[#F5C542]/40 rounded-full blur-xl z-0"
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scale: [0.9, 1.1, 0.9]
        }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
      />
      <motion.div 
        className="absolute inset-0 bg-[#7C3AED]/40 rounded-full blur-xl z-0"
        animate={{ 
          opacity: [0.3, 0.6, 0.3],
          scale: [1.1, 0.9, 1.1]
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
      />
      <motion.img 
        src="https://i.postimg.cc/255WYZdm/IMG-20260531-120027.png" 
        alt="Verse Logo" 
        className="relative z-10 w-full h-full object-contain drop-shadow-xl"
        animate={{ opacity: [1, 0.7, 1] }}
        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", times: [0, 0.5, 1] }}
        referrerPolicy="no-referrer"
      />
    </motion.div>
  );
};
