import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1550966842-307e08f9b90c?q=80&w=2071&auto=format&fit=crop", // Plated dish
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop", // Elegant interior
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2074&auto=format&fit=crop", // Wine pouring
];

export default function FineDiningAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="fine-dining-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Fine <br />
              <span className="text-white/40">Dining</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/30 font-body text-xs uppercase tracking-[0.4em] leading-relaxed max-w-sm"
            >
              Culinary Artistry • Seasonal Archive • 3 Slots
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-1"
          >
            <span className="text-white/20 font-mono text-[9px] uppercase tracking-widest">Michelin Standard</span>
            <div className="flex gap-1 text-white/40">
              {[1, 2, 3].map((s) => (
                <div key={s} className="w-1.5 h-1.5 rounded-full bg-white/20" />
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className="aspect-[4/5] overflow-hidden bg-white/5 border border-white/10 p-2">
                <div className="w-full h-full overflow-hidden relative">
                  <img 
                    src={src} 
                    alt={`Fine Dining Slot ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* Subtle Scanline */}
                  <div className="absolute inset-x-0 top-0 h-[1px] bg-white/10 z-20 pointer-events-none animate-scan" />
                  
                  {/* Hover Interface */}
                  <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center">
                    <div className="text-center p-6 space-y-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <div className="space-y-1">
                        <span className="text-white/40 font-mono text-[7px] uppercase tracking-[0.5em] block">Gastronomy</span>
                        <h5 className="text-white font-heading italic text-2xl">Course {index + 1}</h5>
                      </div>
                      
                      <button className="liquid-glass-strong px-8 py-2.5 text-white text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                        Update Dish
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="mt-6 flex justify-between items-start">
                <div className="flex flex-col gap-1">
                  <span className="text-white font-body text-[10px] tracking-widest uppercase">Vault Entry #{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-white/20 font-mono text-[8px] uppercase tracking-tighter">Verified Plate Extraction</span>
                </div>
                <div className="w-8 h-[1px] bg-white/20 mt-2" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
