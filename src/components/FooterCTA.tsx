import { motion } from 'motion/react';
import { Phone, MapPin, Mail, Instagram, Facebook } from 'lucide-react';

export default function FooterCTA() {
  return (
    <footer className="relative pt-32 pb-10 z-10 overflow-hidden border-t border-white/5 bg-[#010308]">
        {/* Massive Glow Bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[400px] bg-cyan-600/20 rounded-[100%] blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10 mb-24 text-center">
            <motion.h2 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-5xl md:text-8xl font-display font-black tracking-tight mb-8"
            >
                Start Your <br/>
                <span className="text-gradient">Smile Journey</span>
            </motion.h2>
            <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-xl text-gray-400 mb-10 max-w-xl mx-auto font-light"
            >
                Join thousands of happy patients in Jaipur. Book your consultation and experience modern, pain-free dentistry.
            </motion.p>
            <motion.a
                href="https://wa.me/919887149166" target="_blank" rel="noopener noreferrer"
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block bg-white text-black px-12 py-5 rounded-full font-bold text-lg shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-shadow"
            >
                Book Your Appointment Now
            </motion.a>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-white/10">
            <div>
                <h3 className="text-2xl font-display font-bold text-white mb-6 flex items-center gap-2">
                   <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center text-black text-xl font-black">R</div>
                   Relief Dental
                </h3>
                <p className="text-gray-400 font-light mb-6">
                    Redefining luxury dental care in Jaipur with state-of-the-art technology and exceptional hospitality.
                </p>
                <div className="flex items-center gap-4">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors"><Instagram className="w-5 h-5" /></a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-cyan-500/20 hover:text-cyan-400 transition-colors"><Facebook className="w-5 h-5" /></a>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-white font-semibold mb-4 text-lg">Contact Us</h4>
                <a href="tel:+919887149166" className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors">
                    <Phone className="w-5 h-5" /> +91 98871 49166
                </a>
                <a href="#" className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors">
                    <Mail className="w-5 h-5" /> care@reliefdental.in
                </a>
                <div className="flex items-start gap-3 text-gray-400">
                    <MapPin className="w-5 h-5 shrink-0" />
                    <span>123, Premium Plaza, Malviya Nagar,<br/>Jaipur, Rajasthan 302017</span>
                </div>
            </div>

            <div className="space-y-4">
                <h4 className="text-white font-semibold mb-4 text-lg">Quick Links</h4>
                {['Home', 'About Dr. Amit', 'Treatments', 'Smile Gallery', 'Patient Information'].map(link => (
                    <a key={link} href="#" className="block text-gray-400 hover:text-cyan-400 transition-colors">{link}</a>
                ))}
            </div>
        </div>
    </footer>
  );
}
