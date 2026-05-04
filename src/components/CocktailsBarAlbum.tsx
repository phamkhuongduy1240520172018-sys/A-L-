import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop", // Cocktail close up
  "https://images.unsplash.com/photo-1536935338212-3b6abf1d4fdb?q=80&w=2072&auto=format&fit=crop", // Bar scene
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2069&auto=format&fit=crop", // Neon/Atmosphere
];

export default function CocktailsBarAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="cocktails-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Cocktails <br />
              <span className="text-white/40">& Mixology</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-widest"
            >
              The Nightlife Archive • 3 Slots
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-2"
          >
            <div className="text-white/20 font-mono text-[8px] uppercase tracking-[0.4em]">Bar Lounge Status</div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-white font-mono text-[10px] uppercase">Service Active</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/5"
            >
              <img 
                src={src} 
                alt={`Cocktail Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110 blur-[2px] group-hover:blur-0"
              />
              
              {/* Scanline / Grain Overlay */}
              <div className="absolute inset-x-0 top-0 h-[2px] bg-white/10 shadow-[0_0_20px_rgba(255,255,255,0.4)] animate-scan z-20 pointer-events-none" />
              
              {/* Hue Tint for Night Vibes */}
              <div className="absolute inset-0 bg-purple-900/10 mix-blend-overlay group-hover:bg-transparent transition-colors duration-700" />

              {/* Interaction UI */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center">
                <div className="text-center p-8 scale-90 group-hover:scale-100 transition-transform duration-500">
                  <div className="mb-6">
                    <span className="text-white/30 font-mono text-[7px] uppercase tracking-[0.5em] block mb-1">Collection_Bar</span>
                    <h4 className="text-white font-heading italic text-3xl">Drink {index + 1}</h4>
                  </div>
                  
                  <div className="space-y-3">
                    <button className="w-full bg-white text-black py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors">
                      Update Drink
                    </button>
                    <button className="w-full border border-white/20 text-white/60 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-white/5 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Technical Details Badge */}
              <div className="absolute top-6 right-6 flex flex-col gap-1 items-end opacity-0 group-hover:opacity-60 transition-opacity duration-300">
                <span className="text-[8px] font-mono text-white tracking-widest">ISO_800</span>
                <span className="text-[8px] font-mono text-white tracking-widest">1/60s f/1.8</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
