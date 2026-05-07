import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Doctor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-32 relative z-10 overflow-hidden">
        {/* Spotlight Effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-cyan-500/10 via-cyan-900/5 to-transparent rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 relative">
             <motion.div style={{ y, opacity }} className="relative h-[600px] rounded-3xl overflow-hidden glass-panel border border-cyan-500/20 max-w-xl mx-auto">
                 <div className="w-full h-full flex items-center justify-center bg-cyan-950/30 p-10">
                    <img 
                       src="https://cdn.pixabay.com/photo/2021/11/20/03/17/doctor-6810751_960_720.png" 
                       alt="Dr. Rohan"
                       loading="lazy"
                       decoding="async"
                       className="w-full h-full object-contain drop-shadow-[0_20px_30px_rgba(0,240,255,0.2)] hover:scale-105 transition-transform duration-700"
                    />
                 </div>
                 <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                 <div className="absolute bottom-10 left-10 p-6 glass-panel rounded-2xl border border-white/10 backdrop-blur-xl">
                    <h3 className="text-3xl font-display font-bold text-white mb-1">Dr. Rohan</h3>
                    <p className="text-cyan-400 font-medium">Chief Dentist</p>
                 </div>
             </motion.div>
        </div>
    </section>
  );
}
