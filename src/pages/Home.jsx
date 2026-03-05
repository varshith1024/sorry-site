import React, { useState } from 'react';
import Aura from '../components/Aura';
import Hero from '../components/Hero';
import Letter from '../components/Letter';
import Promises from '../components/Promises';
import { motion } from 'framer-motion';
import { Heart, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const Home = () => {

  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleForgive = () => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#fb7185', '#ffffff']
    });
  };

  const moveButton = () => {
    const randomX = Math.random() * 200 - 100;
    const randomY = Math.random() * 200 - 100;

    setPosition({
      x: randomX,
      y: randomY
    });
  };

  return (
    <main className="bg-[#FAF9F6] min-h-screen">
      <Aura />
      <Hero />
      <Letter />
      <Promises />
      
      <footer className="h-screen flex flex-col items-center justify-center bg-white relative z-10">
        
        <motion.div whileInView={{ scale: [0.9, 1.1, 1] }}>
          <Heart size={64} className="text-rose-500 fill-rose-500 mb-8" />
        </motion.div>

        <h2 className="text-4xl font-serif mb-12 text-slate-800">
          Will you forgive me 🥺
        </h2>

        <div className="flex flex-col items-center gap-6 relative">

          {/* YES BUTTON */}
          <motion.button 
            whileHover={{ scale: 1.05 }} 
            whileTap={{ scale: 0.95 }}
            onClick={handleForgive}
            className="px-16 py-6 bg-slate-900 text-white rounded-full font-bold shadow-2xl"
          >
            YES, I FORGIVE YOU <Sparkles className="inline ml-2" />
          </motion.button>

          {/* NO BUTTON */}
          <motion.button
            animate={{ x: position.x, y: position.y }}
            onMouseEnter={moveButton}
            className="px-16 py-6 bg-rose-400 text-white rounded-full font-bold shadow-2xl"
          >
            NO 😢
          </motion.button>

        </div>

      </footer>
    </main>
  );
};

export default Home;