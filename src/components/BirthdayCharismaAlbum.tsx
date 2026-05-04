import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1530103043960-ef38714abb15?q=80&w=2069&auto=format&fit=crop", // Party vibes
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?q=80&w=2100&auto=format&fit=crop", // Celebration
  "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=2070&auto=format&fit=crop", // Decorative lights
];

export default function BirthdayCharismaAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="birthday-charisma-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Birthday <br />
              <span className="text-white/40">In The Charisma</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.5em]"
            >
              Exquisite Celebration • 3 Prime Slots
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-end gap-3"
          >
            <div className="flex items-center gap-2 px-4 py-1.5 border border-white/10 rounded-full bg-white/5 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-pulse" />
              <span className="text-white font-mono text-[9px] uppercase tracking-widest leading-none">Vibe Check_Success</span>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative aspect-[4/5] overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Birthday Charisma Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-110 sepia-[0.3] group-hover:sepia-0 contrast-[1.1]"
              />
              
              {/* Dynamic Lens Flare (CSS based) */}
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-transparent via-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none" />

              {/* Interaction Layer */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center">
                <div className="text-center p-8 space-y-6">
                  <div className="space-y-1">
                    <span className="text-purple-400 font-mono text-[8px] uppercase tracking-[0.5em] block">Charisma_Archives</span>
                    <h4 className="text-white font-heading italic text-3xl">Memory {index + 1}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3 w-full max-w-[200px]">
                    <button className="bg-white text-black py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-white/90 transition-colors">
                      Change Photo
                    </button>
                    <button className="border border-white/20 text-white/40 py-3 text-[10px] font-bold uppercase tracking-widest hover:border-white hover:text-white transition-all">
                      Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Status Header */}
              <div className="absolute top-6 left-6 opacity-0 group-hover:opacity-60 transition-opacity duration-300">
                <span className="text-[8px] font-mono text-white uppercase tracking-[0.3em]">Session.BDAY_2024</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />
    </section>
  );
}
