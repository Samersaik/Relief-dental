import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: "Rohan Kapoor",
    role: "Entrepreneur",
    text: "I was always afraid of dentists, but Dr. Amit completely changed that. The digital smile design let me see the results before we even started. Completely painless and incredibly luxurious experience.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Priya Sharma",
    role: "Fashion Designer",
    text: "The clinic looks like an Apple store and feels like a 5-star hotel. My veneers look incredibly natural. They didn't just fix my teeth, they restored my confidence.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Vikram Singh",
    role: "Architect",
    text: "The precision of their 3D scanning technology is mind-blowing. No messy impressions, just a quick scan and my implants were planned perfectly. Highly recommend their technology-first approach.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 relative z-10 overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-4xl md:text-5xl font-display font-bold mb-6"
                >
                    Real Stories, <span className="text-gradient">Real Confidence</span>
                </motion.h2>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">Don't just take our word for it. Listen to the thousands of patients whose lives have changed.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reviews.map((review, idx) => (
                    <motion.div 
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.2 }}
                        className="glass-panel p-8 rounded-3xl relative group"
                    >
                        <Quote className="absolute top-6 right-6 w-12 h-12 text-cyan-900/40 group-hover:text-cyan-500/20 transition-colors" />
                        
                        <div className="flex gap-1 mb-6">
                            {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-5 h-5 fill-cyan-400 text-cyan-400" />
                            ))}
                        </div>
                        
                        <p className="text-gray-300 font-light leading-relaxed mb-8 relative z-10">"{review.text}"</p>
                        
                        <div className="flex items-center gap-4">
                            <div>
                                <h4 className="text-white font-semibold">{review.name}</h4>
                                <p className="text-cyan-400/80 text-sm font-medium">{review.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
  );
}
