import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=2073&auto=format&fit=crop", // Beach
  "https://images.unsplash.com/photo-1519046904884-53103b34b206?q=80&w=2070&auto=format&fit=crop", // Palm trees
  "https://images.unsplash.com/photo-1502791451862-7bd8c1df43a7?q=80&w=1964&auto=format&fit=crop", // Resort
];

export default function SummerConceptAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="summer-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Summer <br />
              <span className="text-white/40">Concept</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.5em]"
            >
              Solar Exposure • 3 Slots
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-2"
          >
            <div className="text-white/20 font-mono text-[9px] uppercase tracking-[0.4em]">Environmental Data</div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-sm">
              <span className="text-orange-400 font-mono text-[10px] uppercase tracking-widest">UV_INDEX: 0.85</span>
              <div className="w-[1px] h-3 bg-white/10" />
              <span className="text-white font-mono text-[10px] uppercase tracking-widest">32.4°C</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Summer Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 saturate-[0.8] group-hover:saturate-100"
              />
              
              {/* Heat Haze Effect (CSS) */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-40 transition-opacity duration-1000 bg-gradient-to-t from-orange-500/20 via-transparent to-transparent mix-blend-overlay pointer-events-none" />

              {/* Interaction Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center backdrop-blur-[1px]">
                <div className="text-center p-8 scale-90 group-hover:scale-100 transition-transform duration-500">
                  <div className="mb-8 space-y-2">
                    <span className="text-orange-400/60 font-mono text-[8px] uppercase tracking-[0.5em] block">S_CONCEPT_24</span>
                    <h4 className="text-white font-heading italic text-3xl">Frame {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-white text-black px-10 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-orange-50 transition-colors">
                      Swap Media
                    </button>
                    <div className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">
                      EXP_DATA: HIGH_BRIGHT
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Indicator */}
              <div className="absolute top-6 left-6 flex items-center gap-2 opacity-40 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-1 h-1 rounded-full bg-orange-400 group-hover:animate-ping" />
                <span className="text-[8px] font-mono text-white/80 tracking-widest uppercase">Solar.EXT</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
