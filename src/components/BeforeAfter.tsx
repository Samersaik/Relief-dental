import { motion } from 'motion/react';
import { useState, useRef, useEffect } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export default function BeforeAfter() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPosition(percent);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  return (
    <section className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 w-full relative">
              <motion.div 
                 initial={{ opacity: 0, x: -50 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative aspect-[4/3] rounded-3xl overflow-hidden glass-panel select-none touch-none shadow-2xl"
                 ref={containerRef}
                 onMouseDown={() => setIsDragging(true)}
                 onMouseUp={() => setIsDragging(false)}
                 onMouseLeave={() => setIsDragging(false)}
                 onMouseMove={onMouseMove}
                 onTouchStart={() => setIsDragging(true)}
                 onTouchEnd={() => setIsDragging(false)}
                 onTouchMove={onTouchMove}
              >
                  {/* Before Image (Background) */}
                  <div className="absolute inset-0 bg-gray-900 bg-cover bg-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=1000&auto=format&fit=crop")' }}>
                     <div className="absolute bottom-6 left-6 px-4 py-2 bg-black/60 backdrop-blur-md rounded-full text-white text-sm font-medium">Before</div>
                  </div>

                  {/* After Image (Clipped) */}
                  <div 
                    className="absolute inset-0 bg-gray-800 bg-cover bg-center" 
                    style={{ 
                        backgroundImage: 'url("https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1000&auto=format&fit=crop")',
                        clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                    }}
                  >
                     <div className="absolute bottom-6 right-6 px-4 py-2 bg-cyan-900/60 backdrop-blur-md text-cyan-50 rounded-full text-sm font-medium">After</div>
                  </div>

                  {/* Slider Handle */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-cyan-400 cursor-ew-resize mix-blend-plus-lighter shadow-[0_0_10px_rgba(0,240,255,0.8)]"
                    style={{ left: `${sliderPosition}%` }}
                  >
                      <div className="absolute top-1/2 -mt-6 -ml-[23px] w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-gray-900 hover:scale-110 transition-transform">
                         <ArrowLeftRight className="w-5 h-5 text-cyan-600" />
                      </div>
                  </div>
              </motion.div>
          </div>

          <div className="flex-1 space-y-8">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-display font-bold"
            >
                Life-Changing <span className="text-gradient">Transformations</span>
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="text-lg text-gray-400 font-light"
            >
                See the difference absolute precision makes. Our digital smile design technology allows us to plan and execute flawless results.
            </motion.p>
            
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.3 }}
               className="grid grid-cols-2 gap-6"
            >
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-400">
                    <h4 className="text-3xl font-display font-bold text-white mb-2">99%</h4>
                    <p className="text-sm text-gray-400">Patient Satisfaction</p>
                </div>
                <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-cyan-400">
                    <h4 className="text-3xl font-display font-bold text-white mb-2">1 Day</h4>
                    <p className="text-sm text-gray-400">Smile Makeovers</p>
                </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
