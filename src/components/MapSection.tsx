import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-4"
          >
            Visit Our <span className="text-gradient">Premium Clinic</span>
          </motion.h2>
          <p className="text-gray-400 flex items-center justify-center gap-2">
            <MapPin className="w-5 h-5 text-cyan-400" />
            123, Premium Plaza, Malviya Nagar, Jaipur, Rajasthan 302017
          </p>
        </div>

        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full h-[500px] rounded-3xl overflow-hidden glass-panel border border-cyan-500/20 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative"
        >
            <div className="absolute inset-0 bg-cyan-900/10 pointer-events-none mix-blend-overlay z-10" />
            <iframe 
                src="https://maps.google.com/maps?q=Relief+Dental+Care,+Jaipur&t=m&z=16&output=embed&iwloc=near" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(85%) opacity(0.85)' }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="relative z-0"
            />
        </motion.div>
      </div>
    </section>
  );
}
