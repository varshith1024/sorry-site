import { motion } from 'framer-motion';

const Letter = () => {
  const lines = [
  "Akshayaaaaa,",
  "I know I made a mistake and I deeply regret my actions.",
  "I've spent the last few days realizing that a world without your smile is a world I don't want to be in.",
  "Trust me when I say this—I will never repeat this again.",
  "I promise you with all my heart that the things I did...",
  "...the choices I made that hurt you, will not happen again.",
  "It kills me to know that I was the source of your pain when I should have been your peace.",
  "You have made me a better person.",
  "Because of you, I have learned so much—",
  "About patience, and about being a better man.",
  "You've taught me what truly matters in life .",
  "Please forgive me this one time.",
  "I am not perfect, but with you by my side...",
  "I want to keep growing and becoming someone worthy of your everything.",
  "I’m ready to put in the work, because you are worth every second of it.",
  "I will not repeat anything that causes you pain again.",
  "You mean too much to me to lose.",
  "I'm right here, waiting for whenever you're ready to talk."
];
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <div className="space-y-32"> {/* Large spacing creates a slow-reading effect */}
        {lines.map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`text-2xl md:text-4xl font-serif leading-snug ${
              i === 0 ? "text-rose-500 font-bold text-5xl mb-10" : 
              i % 2 === 0 ? "text-slate-800" : "text-slate-500 italic pl-6 border-l-2 border-rose-100"
            }`}
          >
            {text}
          </motion.p>
        ))}
      </div>
    </section>
  );
};

export default Letter;