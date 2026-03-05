import { motion } from 'framer-motion';

const Hero = () => (
  <section className="h-screen flex flex-col items-center justify-center relative overflow-hidden">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5 }}
      className="text-center z-10"
    >
      <span className="uppercase tracking-[0.3em] text-sm text-slate-400 mb-4 block font-sans">A message for you</span>
      <h1 className="text-6xl md:text-8xl font-serif italic text-slate-800">Deeply Sorry.</h1>
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="mt-20 text-slate-300 text-sm font-light tracking-widest"
      >
        SCROLL DOWN
      </motion.div>
    </motion.div>
    
    {/* Subtle Background Element */}
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-50 rounded-full blur-3xl opacity-50 -z-0" />
  </section>
);

export default Hero;