import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useRef, MouseEvent } from 'react';
import { 
  Dna, 
  Syringe, 
  SmilePlus, 
  AlignStartVertical, 
  Sparkles,
  Stethoscope
} from 'lucide-react';
import { cn } from '../lib/utils';

const services = [
  {
    icon: Dna,
    title: 'Dental Implants',
    desc: 'Permanent, natural-looking tooth replacements with titanium roots.',
  },
  {
    icon: Syringe,
    title: 'Root Canal Treatment',
    desc: 'Painless microscopic root canals to save your natural teeth.',
  },
  {
    icon: SmilePlus,
    title: 'Smile Designing',
    desc: 'Digital smile makeovers for the perfect Hollywood smile.',
  },
  {
    icon: AlignStartVertical, // Approximate braces
    title: 'Braces & Aligners',
    desc: 'Invisalign and advanced orthodontics for perfect alignment.',
  },
  {
    icon: Sparkles,
    title: 'Teeth Whitening',
    desc: 'Advanced laser whitening for an instantly brighter smile.',
  },
  {
    icon: Stethoscope,
    title: 'Cosmetic Dentistry',
    desc: 'Veneers and cosmetic contouring for flawless teeth.',
  }
];

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = (e.clientX - rect.left) / width - 0.5;
    const mouseY = (e.clientY - rect.top) / height - 0.5;
    
    x.set(mouseX);
    y.set(mouseY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
      className="relative p-8 rounded-3xl glass-panel group overflow-hidden cursor-pointer flex flex-col justify-between min-h-[320px]"
    >
        {/* Glow overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <div style={{ transform: "translateZ(30px)" }} className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-cyan-950/50 border border-cyan-500/20 flex items-center justify-center mb-6 text-cyan-400 group-hover:scale-110 group-hover:text-cyan-300 transition-all duration-300 shadow-[0_0_20px_rgba(0,240,255,0.1)] group-hover:shadow-[0_0_30px_rgba(0,240,255,0.3)]">
                <service.icon className="w-7 h-7" />
            </div>
            <h3 className="text-2xl font-display font-semibold mb-3">{service.title}</h3>
            <p className="text-gray-400 font-light leading-relaxed group-hover:text-gray-300 transition-colors">
                {service.desc}
            </p>
        </div>

        {/* Abstract 3D graphic in bg */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-cyan-600/20 rounded-full blur-[50px] group-hover:bg-cyan-500/30 transition-colors duration-500 pointer-events-none" />
    </motion.div>
  );
}

export default function Services() {
  return (
    <section className="py-32 relative z-10 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-20">
            <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-5xl font-display font-bold mb-6"
            >
                Premium <span className="text-gradient">Dental Treatments</span>
            </motion.h2>
            <motion.p 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: 0.2 }}
                 className="text-gray-400 text-lg max-w-2xl mx-auto"
            >
                Experience world-class dentistry equipped with the latest AI technology and handled by experts.
            </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
            {services.map((service, idx) => (
                <ServiceCard key={idx} service={service} index={idx} />
            ))}
        </div>
    </section>
  );
}
