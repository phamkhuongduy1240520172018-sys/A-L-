import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1620121692029-d088224ddc74?q=80&w=2064&auto=format&fit=crop", // Abstract Tech
  "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop", // Space/Digital
  "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop", // Cyber/Code
];

export default function DailyAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden" id="daily-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Daily <br />
              <span className="text-white/40">Album</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-widest"
            >
              3 Slots Available for Update
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative aspect-[4/5] overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Daily Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              
              {/* Scanline Effect */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-white/20 shadow-[0_0_15px_rgba(255,255,255,0.5)] animate-scan z-20 pointer-events-none" />
              
              {/* Corner Accents */}
              <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/40 z-20" />
              <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/40 z-20" />
              <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/40 z-20" />
              <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/40 z-20" />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="text-center p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <span className="text-white font-mono text-xs uppercase tracking-widest block mb-2">Slot {String(index + 1).padStart(2, '0')}</span>
                  <button className="bg-white text-black px-6 py-2 text-[10px] font-bold uppercase tracking-tighter hover:bg-white/90 transition-colors">
                    Update Photo
                  </button>
                </div>
              </div>

              {/* Status Label */}
              <div className="absolute top-6 left-6 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                <div className="bg-white/10 backdrop-blur-md px-2 py-1 rounded text-[8px] font-mono text-white/80 tracking-tighter flex items-center gap-2">
                  <div className="w-1 h-1 rounded-full bg-blue-500 animate-pulse" />
                  READY_TO_UPLOAD
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
