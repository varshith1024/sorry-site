import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const promises = [
  { 
    title: "Open & Fluid Communication", 
    detail: "I promise to speak from my heart and share my thoughts with you, choosing transparency and active listening over silence." 
  },
  { 
    title: "Present & Intentional", 
    detail: "I will prioritize our time together, ensuring a focused environment where you have my full attention without any outside distractions." 
  },
  { 
    title: "Consistency & Engagement", 
    detail: "I am committed to eliminating the 'lags' and 'drags' in our connection. I will be more responsive, emotionally present, and show up with the maturity you deserve." 
  }
];

const Promises = () => (
  <section className="py-20 bg-slate-900 text-white rounded-[3rem] mx-4 my-20 overflow-hidden">
    <div className="max-w-2xl mx-auto px-6">
      <h3 className="text-rose-400 font-serif italic text-3xl mb-10 text-center">My Vows to You</h3>
      <div className="space-y-6">
        {promises.map((p, i) => (
          <motion.div 
            whileHover={{ x: 10 }}
            key={i} 
            className="p-6 border border-slate-700 rounded-2xl bg-slate-800/50 backdrop-blur-sm"
          >
            <div className="flex items-center gap-4">
              <CheckCircle2 className="text-rose-500" />
              <div>
                <h4 className="font-bold text-lg">{p.title}</h4>
                <p className="text-slate-400 text-sm">{p.detail}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Promises;