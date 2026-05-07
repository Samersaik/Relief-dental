import { motion } from 'motion/react';
import { useState } from 'react';

const doctorPhotos = [
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGo0k7ukFyUW2iF17QVSV-01R5IViL5kZuLJpjLlZryY7pgKenOwLy0oI7Tf6OuWFmJwkflgPxy0UtC5HQEGLbohBAYFE14fna6e8hNBKLsvis1ARUhmDM0jWGFTonBYQpvcQMtL2qT5Xjv=s800",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE_C_lex13Bt-eK6DQntK3sqPmwqEf6Fk5gQQ7U96Cgnno2WvocvRGP4-pHN0oslKFh4_QHNWWYPX6Jqc_5bhJn4jZYjT8yHdJQyy0_fADxaxH3qHJPWxrVh4HXqEKV83gvDTYvBnPo6v0O=s800",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAE7YxWW3tvEiV_NhMo_0X30xTBkAPreENcmtqhdpYZbok9acvjtJ6pk7fl9VW9IYjTxQG306LKM2s_hUvYsXAH3plWyyLvXKdfp2zWhn8ME_2ZRKrJ-xi_eDS4Qj5DUCaO3Ve5jWAIgBLU=s800",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAEY3qlL2qIJynPCQyYSlfZdoXyPjF8cPyJGftjbajqTGUpTFAuziaZQbB45jsAA5WKX5XWRsT6GTRUXMskniAibnKuxNlyS_qYuosnq-lIO3xh2LFoFXkSObHM3NWPG3SSWIvz0=s800",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAG2VzUhV7kC_TXP_6ui_MisXEl2OFsRY6xxTvy3NJnGcdRAw3U7jsggyvr_MqPGcYEFO3gDY-1FG2DdMnP1ybFmGd--2xJaPy7dZXb33EVpMltCEt2xgW1KyUVLBzjdNzsRheU=s800"
];

const clinicPhotos = [
  "https://lh3.googleusercontent.com/p/AF1QipPVnzfLmRuV6cQ0QrzXeaX7fom3KtslU4DOzWDv=s800",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAHoAcnGcMThYE9e5OBDl-Sn313KVwzRsTsDrM8GbPF-yO4TTQ_LhO79Q_MHGGK7bB_RO1vc65aZ9uhsb01v-IB-2PMgu9hy9Hg4W0lW5xIlv8_BvRn4KF01thn4V5NLNCu9_2rakw=s800",
  "https://lh3.googleusercontent.com/p/AF1QipOOAU97MPIRoRVTaxGPLSVYWXE5oojzFRnMkZbV=s800",
  "https://lh3.googleusercontent.com/gps-cs-s/APNQkAGDqSOi8j0htp0gx2kPLDuYLmusr_Ex9R5u2F0ZWf2Zj_0-3YSpD1_3DDFDAjbBTYys09PK8fCKBpavDWByhc45E4RUn_6vz_lSo93-D859f9T9jsCn5yzLzvMsYHRBvdjfX88=s800"
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'clinic' | 'doctors'>('clinic');
  
  const currentPhotos = activeTab === 'clinic' ? clinicPhotos : doctorPhotos;

  return (
    <section className="py-32 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold mb-6"
          >
            Inside <span className="text-gradient">Relief Dental Care</span>
          </motion.h2>
          
          <div className="inline-flex glass-panel p-1 rounded-full overflow-hidden mt-8">
             <button 
                onClick={() => setActiveTab('clinic')}
                className={`px-8 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'clinic' ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]' : 'text-gray-400 hover:text-white'}`}
             >
                Clinic Tour
             </button>
             <button 
                onClick={() => setActiveTab('doctors')}
                className={`px-8 py-3 rounded-full text-sm font-semibold transition-all ${activeTab === 'doctors' ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]' : 'text-gray-400 hover:text-white'}`}
             >
                Our Experts
             </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[250px]">
           {currentPhotos.map((photo, idx) => (
               <motion.div
                  key={photo + idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`rounded-2xl overflow-hidden glass-panel group ${idx === 0 ? 'col-span-2 row-span-2' : ''}`}
               >
                   <img 
                      src={photo} 
                      alt="Gallery Photo" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100 mix-blend-luminosity hover:mix-blend-normal"
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                   />
               </motion.div>
           ))}
        </div>
      </div>
    </section>
  );
}
