import { motion } from 'motion/react';
import { MessageCircle, PhoneCall } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function FloatingElements() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      {/* Interactive Cursor Glow */}
      <motion.div
        className="fixed top-0 left-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none z-[9999]"
        animate={{
          x: mousePos.x - 128,
          y: mousePos.y - 128,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 0.5 }}
      />

      {/* WhatsApp Button */}
      <motion.a 
         href="https://wa.me/919887149166"
         target="_blank" rel="noopener noreferrer"
         initial={{ scale: 0 }}
         animate={{ scale: 1 }}
         transition={{ delay: 2, type: "spring" }}
         whileHover={{ scale: 1.1 }}
         whileTap={{ scale: 0.9 }}
         className="fixed bottom-6 right-6 z-[100] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] group overflow-hidden"
      >
          <div className="absolute inset-0 w-full h-full bg-white/20 animate-ping rounded-full" />
          <MessageCircle className="w-6 h-6 relative z-10" />
      </motion.a>
      
      {/* Emergency Call Line */}
      <motion.a 
         href="tel:+919887149166"
         initial={{ scale: 0 }}
         animate={{ scale: 1 }}
         transition={{ delay: 2.1, type: "spring" }}
         whileHover={{ scale: 1.05 }}
         whileTap={{ scale: 0.95 }}
         className="fixed bottom-6 left-6 z-[100] px-4 py-3 glass-panel border border-red-500/30 bg-red-500/10 backdrop-blur-md rounded-full flex items-center gap-2 text-white shadow-[0_4px_20px_rgba(239,68,68,0.2)]"
      >
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <PhoneCall className="w-4 h-4 text-red-400" />
          <span className="text-sm font-medium">Emergency</span>
      </motion.a>

      {/* Header mock */}
      <header className="fixed top-0 left-0 right-0 h-20 z-50 flex flex-col justify-center px-6 md:px-12 backdrop-blur-md bg-black/20 border-b border-white/5 transition-all">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
              <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-cyan-600 rounded-xl flex items-center justify-center text-xl font-black text-black shadow-[0_0_15px_rgba(0,240,255,0.4)]">R</div>
                  <span className="text-xl font-display font-bold text-white tracking-wide flex items-center gap-2">
                     Relief Dental
                     <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-cyan-500/20 text-cyan-400 border border-cyan-500/20">Jaipur</span>
                  </span>
              </div>
              
              <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
                  <a href="#" className="hover:text-cyan-400 transition-colors">Treatments</a>
                  <a href="#" className="hover:text-cyan-400 transition-colors">Technology</a>
                  <a href="#" className="hover:text-cyan-400 transition-colors">Before/After</a>
                  <a href="#" className="hover:text-cyan-400 transition-colors">Our Doctor</a>
              </nav>

              <a href="https://wa.me/919887149166" target="_blank" rel="noopener noreferrer" className="px-6 py-2 bg-white text-black text-sm font-semibold rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                  Book Now
              </a>
          </div>
      </header>
    </>
  );
}
