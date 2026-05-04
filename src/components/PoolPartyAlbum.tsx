import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1533154683836-84ea7a0bc310?q=80&w=1974&auto=format&fit=crop", // Pool water
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070&auto=format&fit=crop", // Pool party vibe
  "https://images.unsplash.com/photo-1519214605650-76a613ee3245?q=80&w=2069&auto=format&fit=crop", // Poolside drinks
];

export default function PoolPartyAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="pool-party-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Pool <br />
              <span className="text-white/40">Party</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.5em]"
            >
              Aqua Sessions • 3 Slots Available
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-2"
          >
            <div className="text-white/20 font-mono text-[9px] uppercase tracking-[0.4em]">Subsurface Data</div>
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-2 rounded-sm shadow-[0_0_20px_rgba(59,130,246,0.1)]">
              <span className="text-blue-400 font-mono text-[10px] uppercase tracking-widest leading-none flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-blue-400 animate-ping" />
                Depth: 2.4m
              </span>
              <div className="w-[1px] h-3 bg-white/10" />
              <span className="text-white font-mono text-[10px] uppercase tracking-widest leading-none">CL: 1.2ppm</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative aspect-square overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Pool Party Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 brightness-[0.9] group-hover:brightness-100"
              />
              
              {/* Caustic Water Reflection Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none mix-blend-overlay" />
              
              {/* Aquatic Scanline */}
              <div className="absolute inset-x-0 top-0 h-[1.5px] bg-blue-400/20 shadow-[0_0_20px_rgba(96,165,250,0.4)] animate-scan z-20 pointer-events-none" />

              {/* Hover Interface */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center backdrop-blur-[2px]">
                <div className="text-center p-8 scale-95 group-hover:scale-100 transition-all duration-500">
                  <div className="mb-8 space-y-2">
                    <span className="text-blue-400/60 font-mono text-[8px] uppercase tracking-[0.5em] block">SESSION.POOL_24</span>
                    <h4 className="text-white font-heading italic text-3xl">Slot {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-white text-black px-12 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-blue-50 transition-colors shadow-xl">
                      Update Media
                    </button>
                    <div className="text-[9px] font-mono text-white/20 uppercase tracking-[0.3em]">
                      Status: Ready_For_Sync
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner Metadata */}
              <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-40 transition-opacity duration-300">
                <span className="text-[7px] font-mono text-white uppercase tracking-widest">TEMP_28°C</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Underwater Bloom Effect */}
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
    </section>
  );
}
