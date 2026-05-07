import { motion } from 'motion/react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { Float, Lightformer, Environment } from '@react-three/drei';
import { Sparkles, CalendarDays, ArrowRight } from 'lucide-react';

function GlowingTooth() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
        meshRef.current.rotation.y += delta * 0.2;
        meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={2}>
      <mesh ref={meshRef} scale={1.5}>
        <octahedronGeometry args={[1, 2]} />
        <meshPhysicalMaterial 
            color="#ffffff" 
            emissive="#00f0ff"
            emissiveIntensity={0.2}
            roughness={0.1}
            metalness={0.8}
            transparent={true}
            opacity={0.9}
            transmission={0.9}
            ior={1.5}
            thickness={2}
        />
        {/* Inner core for hologram effect */}
        <mesh scale={0.7}>
             <octahedronGeometry args={[1, 1]} />
             <meshBasicMaterial color="#00f0ff" wireframe={true} />
        </mesh>
      </mesh>
    </Float>
  );
}

export default function Hero() {
  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* 3D Model Background/Foreground */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }} dpr={[1, 2]} performance={{ min: 0.5 }}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} penumbra={1} intensity={2} color="#00f0ff" />
          <GlowingTooth />
          <Environment preset="city" />
        </Canvas>
      </div>

      {/* Content */}
      <div className="z-10 relative flex flex-col items-center text-center max-w-5xl px-6">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
           className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-400/30 bg-cyan-950/30 backdrop-blur-md mb-8"
        >
          <Sparkles className="w-4 h-4 text-cyan-400" />
          <span className="text-sm font-medium text-cyan-300 tracking-wide uppercase">Next-Gen Dental Care in Jaipur</span>
        </motion.div>

        <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
            className="text-5xl md:text-7xl font-display font-bold leading-tight tracking-tight mb-6"
        >
          Pain-Free Dentistry That Makes You <br/>
          <span className="text-gradient">Smile With Confidence</span>
        </motion.h1>

        <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="text-lg md:text-xl text-gray-400 max-w-2xl mb-10 font-light"
        >
            Advanced Dental Care, Smile Makeovers & Implants. Experience the future of oral health with AI-driven treatments and luxury care.
        </motion.p>

        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease: "easeOut" }}
            className="flex flex-col sm:flex-row items-center gap-6"
        >
            <a href="https://wa.me/919887149166" target="_blank" rel="noopener noreferrer" className="group relative inline-flex px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
                <span className="relative flex items-center gap-2">
                    <CalendarDays className="w-5 h-5" />
                    Book Appointment
                </span>
            </a>
            <button className="group flex items-center gap-2 px-8 py-4 text-white font-medium rounded-full border border-white/10 glass-panel hover:bg-white/5 transition-colors">
                View Smile Transformations
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
         initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}
         className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-500 uppercase tracking-widest">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500/50 to-transparent animate-pulse" />
      </motion.div>
    </section>
  );
}
