import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=2026&auto=format&fit=crop", // Neon street
  "https://images.unsplash.com/photo-1518331302302-2bc9006001a1?q=80&w=2070&auto=format&fit=crop", // City lights
  "https://images.unsplash.com/photo-1493238792040-e7141f0f0bb8?q=80&w=2070&auto=format&fit=crop", // Night traffic
];

export default function WalkingStreetAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="walking-street-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Walking <br />
              <span className="text-white/40">Street</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.3em]"
            >
              Nocturnal Urban Exploration • Session 07
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 text-white/20 font-mono text-[10px] uppercase tracking-[0.5em]"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-500 animate-pulse" />
              <span>LIVE_NEON</span>
            </div>
            <div className="w-8 h-[1px] bg-white/10" />
            <span>EXT_NIGHT</span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
                alt={`Walking Street Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-110 contrast-[1.1] brightness-[0.8]"
              />
              
              {/* Grain / Static Overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
              
              {/* Cyber Scanline */}
              <div className="absolute inset-x-0 top-0 h-[1.5px] bg-cyan-500/30 shadow-[0_0_15px_rgba(6,182,212,0.5)] animate-scan z-20 pointer-events-none" />

              {/* Hover UI */}
              <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col items-center justify-center">
                <div className="text-center p-8 scale-95 group-hover:scale-100 transition-transform duration-500">
                  <div className="mb-8 space-y-2">
                    <span className="text-cyan-400/60 font-mono text-[8px] uppercase tracking-[0.4em] block">Nocturnal Archive</span>
                    <h4 className="text-white font-heading italic text-3xl">Frame {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-white text-black px-8 py-2.5 text-[10px] font-bold uppercase tracking-widest hover:bg-cyan-50 transition-all">
                      Sync Image
                    </button>
                    <div className="text-[8px] font-mono text-white/30 uppercase tracking-widest">
                      Lat: 35.6895 / Lng: 139.6917
                    </div>
                  </div>
                </div>
              </div>

              {/* Corner UI Elements */}
              <div className="absolute top-6 left-6 text-white/20 font-mono text-[8px] tracking-widest uppercase">
                ISO_3200
              </div>
              <div className="absolute bottom-6 right-6 text-white/20 font-mono text-[8px] tracking-widest uppercase">
                SHUTTER_1/100
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Atmospheric Bloom */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-900/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
}
