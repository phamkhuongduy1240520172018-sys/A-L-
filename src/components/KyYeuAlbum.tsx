import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1541339907198-e08759dfc3ef?q=80&w=2070&auto=format&fit=crop", // Graduation cap/gown
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop", // University building
  "https://images.unsplash.com/photo-1525921429573-05911ad24040?q=80&w=2070&auto=format&fit=crop", // Library/Study
  "https://images.unsplash.com/photo-1511629091441-ee46146481b6?q=80&w=2070&auto=format&fit=crop", // Campus life
];

export default function KyYeuAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="ky-yeu-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Kỷ Yếu <br />
              <span className="text-white/40">Yearbook</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.5em]"
            >
              Graduation Archive • 4 Slots Reserved
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-1 font-mono"
          >
            <span className="text-white/20 text-[9px] uppercase tracking-widest">Class of 2024</span>
            <div className="flex items-center gap-2">
              <div className="w-12 h-[1px] bg-white/20" />
              <span className="text-white/40 text-[10px] uppercase tracking-tighter">Academic Record</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[4/5] overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Kỷ Yếu Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 saturate-[0.7] group-hover:saturate-100"
              />
              
              {/* Retro Paper Texture Overlay */}
              <div className="absolute inset-0 opacity-[0.08] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              
              {/* Focus Frame */}
              <div className="absolute inset-4 border border-white/0 group-hover:border-white/20 transition-all duration-700 pointer-events-none" />

              {/* Hover Interaction */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center backdrop-blur-[1px]">
                <div className="text-center p-6 space-y-6">
                  <div className="space-y-1">
                    <span className="text-white/30 font-mono text-[7px] uppercase tracking-[0.6em] block">Vault_Academic</span>
                    <h4 className="text-white font-heading italic text-2xl">Entry {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <button className="bg-white text-black px-6 py-2.5 text-[9px] font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors">
                    Upload Frame
                  </button>
                </div>
              </div>

              {/* ID Stamp */}
              <div className="absolute bottom-4 left-4 opacity-40 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-mono text-[8px] uppercase tracking-widest">KY.REC_{index + 104}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Light Leak */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
