import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop", // Celebration
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2100&auto=format&fit=crop", // Party
  "https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=2069&auto=format&fit=crop", // Confetti
];

export default function AnniversaryAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="anniversary-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              1st <br />
              <span className="text-white/40">Anniversary</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-widest"
            >
              Memorial Collection • 3 Slots
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <div className="flex items-center gap-4 text-white/20 font-mono text-[10px] uppercase tracking-[0.5em]">
              <span>Est. 2024</span>
              <div className="w-12 h-[1px] bg-white/20" />
              <span>Special Edition</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative aspect-square overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Anniversary Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              
              {/* Scanline Effect */}
              <div className="absolute inset-x-0 top-0 h-[1.5px] bg-white/30 shadow-[0_0_20px_rgba(255,255,255,0.6)] animate-scan z-20 pointer-events-none" />
              
              {/* Gold Accent Overlay (Subtle) */}
              <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Hover UI */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center border border-white/20">
                <div className="text-center p-6 space-y-4">
                  <div className="flex flex-col items-center gap-1">
                    <span className="text-white/40 font-mono text-[8px] uppercase tracking-[0.3em]">Year One</span>
                    <span className="text-white font-heading italic text-2xl">Memory {index + 1}</span>
                  </div>
                  <button className="liquid-glass-strong rounded-full px-6 py-2 text-white text-[9px] font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                    Edit Memory
                  </button>
                </div>
              </div>

              {/* Timestamp Badge */}
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-2 group-hover:translate-y-0">
                <div className="bg-white text-black px-2 py-1 font-mono text-[8px] font-bold uppercase tracking-tighter">
                  REC_05.04.24
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
