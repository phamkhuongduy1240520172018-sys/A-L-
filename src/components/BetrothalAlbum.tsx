import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=2069&auto=format&fit=crop", // Elegant ceremony
  "https://images.unsplash.com/photo-1519222970733-f546218fa6d7?q=80&w=2070&auto=format&fit=crop", // Roses/Setup
  "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop", // Rings/Details
];

export default function BetrothalAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="betrothal-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Betrothal <br />
              <span className="text-white/40">Ceremony</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-widest leading-relaxed max-w-md"
            >
              The Union of Souls • 3 Slots Reserved
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 bg-white/5 px-4 py-2 rounded-full border border-white/10"
          >
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <span className="text-white/60 font-mono text-[10px] uppercase tracking-widest">Formal Archive</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, ease: "easeOut" }}
              className="group relative aspect-[3/4] overflow-hidden bg-white/5"
            >
              <img 
                src={src} 
                alt={`Betrothal Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              
              {/* Soft Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-40" />

              {/* Decorative Frame Line */}
              <div className="absolute inset-4 border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

              {/* Hover Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 bg-black/40 backdrop-blur-[2px]">
                <div className="text-center p-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-white/40 font-mono text-[9px] uppercase tracking-[0.4em] block">Ceremony</span>
                    <h4 className="text-white font-heading italic text-3xl">Entry {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-white text-black px-8 py-3 text-[10px] font-bold uppercase tracking-widest transition-all hover:bg-white/90">
                      Upload Moment
                    </button>
                    <button className="text-white/40 text-[9px] font-mono uppercase tracking-widest hover:text-white transition-colors">
                      Refine Shot
                    </button>
                  </div>
                </div>
              </div>

              {/* Footer info (Always semi-visible) */}
              <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end opacity-40 group-hover:opacity-0 transition-opacity duration-300">
                <span className="text-white font-mono text-[8px] uppercase tracking-widest">Slot_{index + 1}</span>
                <span className="text-white font-mono text-[8px]">4096 X 2160</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
    </section>
  );
}
