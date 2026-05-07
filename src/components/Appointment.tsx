import { motion } from 'motion/react';
import { Calendar, Stethoscope, Sparkles, ArrowRight } from 'lucide-react';

export default function Appointment() {
  const steps = [
    { icon: Calendar, title: "Book Consultation", desc: "Schedule a time that works for you online or via WhatsApp." },
    { icon: Stethoscope, title: "Digital 3D Scan", desc: "Painless, ultra-precise digital impression of your teeth." },
    { icon: Sparkles, title: "AI Smile Design", desc: "Preview your perfect smile before the treatment even begins." },
  ];

  return (
    <section className="py-32 relative z-10 w-full overflow-hidden bg-[#02050A]">
       {/* Background structural lines */}
       <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
       
       <div className="max-w-7xl mx-auto px-6">
           <div className="text-center mb-20">
               <motion.h2 
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   viewport={{ once: true }}
                   className="text-4xl md:text-5xl font-display font-bold mb-6"
               >
                   The Premium <span className="text-gradient">Experience</span>
               </motion.h2>
               <p className="text-gray-400 text-lg max-w-2xl mx-auto font-light">Your journey to a perfect smile is completely mapped out, transparent, and digitally guided.</p>
           </div>

           <div className="relative">
               {/* Connecting Line */}
               <div className="hidden md:block absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent -translate-y-1/2" />
               
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
                   {steps.map((step, idx) => (
                       <motion.div 
                          key={idx}
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: idx * 0.2 }}
                          className="glass-panel p-8 rounded-3xl text-center flex flex-col items-center group hover:-translate-y-2 transition-transform duration-300"
                       >
                           <div className="w-16 h-16 rounded-full bg-black border border-cyan-500/30 flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] transition-shadow">
                                <step.icon className="w-8 h-8 text-cyan-400" />
                           </div>
                           <h4 className="text-xl font-display font-bold text-white mb-3">Step 0{idx + 1}: {step.title}</h4>
                           <p className="text-gray-400 font-light text-sm">{step.desc}</p>
                       </motion.div>
                   ))}
               </div>
           </div>

           <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-20 text-center"
           >
               <a href="https://wa.me/919887149166" target="_blank" rel="noopener noreferrer" className="group relative inline-flex items-center gap-3 px-8 py-4 bg-cyan-950/40 text-cyan-50 font-semibold rounded-full overflow-hidden border border-cyan-500/30 hover:bg-cyan-900/50 transition-all">
                  Get Started Today
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform text-cyan-400" />
               </a>
           </motion.div>
       </div>
    </section>
  );
}
