import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1523733593134-a151b00f9661?q=80&w=2072&auto=format&fit=crop", // Summer aesthetic
  "https://images.unsplash.com/photo-1473496169904-658ba7c44d8a?q=80&w=2070&auto=format&fit=crop", // Warm glow
  "https://images.unsplash.com/photo-1501436513145-30f24e19fcc8?q=80&w=1974&auto=format&fit=crop", // Summer sunset
];

export default function MuaHaAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="mua-ha-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Mùa <br />
              <span className="text-white/40">Hạ</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.6em]"
            >
              Summer Sentiment • 3 Active Slots
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <div className="flex flex-col items-end">
              <span className="text-white/20 font-mono text-[8px] uppercase tracking-widest">Atmosphere</span>
              <span className="text-white font-mono text-[10px] uppercase tracking-widest">Golden_Hour.RAW</span>
            </div>
            <div className="h-10 w-[1px] bg-white/10 hidden md:block" />
            <div className="flex flex-col items-start hidden md:flex">
                <span className="text-white/20 font-mono text-[8px] uppercase tracking-widest">Exposure</span>
                <span className="text-white font-mono text-[10px] uppercase tracking-widest">+0.3 EV</span>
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
              className="group relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Mùa Hạ Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110 saturate-[0.9] group-hover:saturate-100"
              />
              
              {/* Soft Warm Overlay */}
              <div className="absolute inset-0 bg-orange-500/5 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

              {/* Hover UI */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center">
                <div className="text-center p-8 scale-95 group-hover:scale-100 transition-transform duration-500">
                  <div className="mb-8 space-y-2">
                    <span className="text-white/30 font-mono text-[7px] uppercase tracking-[0.5em] block">S_ALBUM_MUAHA</span>
                    <h4 className="text-white font-heading italic text-3xl">Entry {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-white text-black px-10 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors">
                      Update Frame
                    </button>
                    <span className="text-white/20 font-mono text-[8px] uppercase tracking-[0.2em]">Ready for upload</span>
                  </div>
                </div>
              </div>

              {/* Technical Marker */}
              <div className="absolute bottom-6 left-6 flex items-baseline gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                <span className="text-white font-mono text-[10px] uppercase">Slot</span>
                <span className="text-white font-mono text-xs font-bold leading-none">{String(index + 1).padStart(2, '0')}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
