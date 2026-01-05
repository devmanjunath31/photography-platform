import React from 'react';
import { motion } from 'framer-motion';

const LoadingScreen: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      
      {/* Animated Bubbles */}
      {Array.from({ length: 10 }).map((_, index) => (
        <motion.div 
          key={index} 
          className="absolute bg-gradient-to-r from-yellow-500 to-yellow-700 rounded-full opacity-30 blur-xl"
          style={{
            width: `${Math.random() * 60 + 30}px`,
            height: `${Math.random() * 60 + 30}px`,
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
          animate={{ y: [0, -20, 0], x: [0, 20, 0] }}
          transition={{
            repeat: Infinity,
            duration: Math.random() * 6 + 4,
            ease: 'easeInOut'
          }}
        ></motion.div>
      ))}

      {/* Camera Shutter Animation */}
      <motion.div 
        className="relative flex flex-col items-center justify-center"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      >
        <div className="w-32 h-32 border-8 border-yellow-400 rounded-full flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-black animate-shutter"></div>
          <div className="w-24 h-24 bg-gradient-to-br from-yellow-500 to-yellow-400 rounded-full"></div>
        </div>

        <motion.h1 
          className="text-4xl mt-6 font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Kiran.ark
        </motion.h1>

        <motion.p 
          className="text-lg text-gray-400 mt-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          Capturing Moments. Creating Memories.
        </motion.p>
      </motion.div>
    </div>
  );
};

export default LoadingScreen;