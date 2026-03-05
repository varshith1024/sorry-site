import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Aura = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div 
      className="pointer-events-none fixed inset-0 z-30 opacity-50"
      animate={{ background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(251, 113, 133, 0.15), transparent 80%)` }}
    />
  );
};
export default Aura;