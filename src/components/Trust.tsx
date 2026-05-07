import { motion } from 'motion/react';
import { ShieldCheck, Cpu, HeartHandshake, Clock } from 'lucide-react';

export default function Trust() {
  const stats = [
    { icon: HeartHandshake, value: '5000+', label: 'Smiles Restored' },
    { icon: ShieldCheck, value: '100%', label: 'Pain-Free Experience' },
    { icon: Clock, value: '10 Yrs', label: 'Clinical Excellence' },
  ];

  return (
    <section className="py-24 relative z-10 bg-gradient-to-b from-transparent via-cyan-950/20 to-transparent">
        <div className="max-w-7xl mx-auto px-6">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {stats.map((stat, idx) => (
                    <motion.div
                       key={idx}
                       initial={{ opacity: 0, scale: 0.8 }}
                       whileInView={{ opacity: 1, scale: 1 }}
                       viewport={{ once: true }}
                       transition={{ duration: 0.5, delay: idx * 0.1 }}
                       className="relative group p-8 rounded-3xl glass-panel text-center flex flex-col items-center justify-center overflow-hidden"
                    >
                        <stat.icon className="w-10 h-10 text-cyan-400 mb-4 group-hover:scale-110 transition-transform duration-500" />
                        <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">{stat.value}</h3>
                        <p className="text-sm font-medium tracking-wide text-gray-400 uppercase">{stat.label}</p>
                    </motion.div>
                 ))}
             </div>
        </div>
    </section>
  );
}
