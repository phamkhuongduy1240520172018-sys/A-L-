import { motion } from 'motion/react';

const PHOTOS = [
  "https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1599723098520-2283085600d8?q=80&w=2127&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1540541338287-41700207dee6?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583417267826-aeb2492f440a?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583417651042-4f32c32cf9ff?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583417646194-6d9bbaace398?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583417645100-3fb2e38c52ca?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583417646663-8408f654fcca?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1583417644558-867edbc92973?q=80&w=2070&auto=format&fit=crop",
];

export default function AoDaiAlbum() {
  return (
    <section className="py-32 bg-black overflow-hidden border-t border-white/5" id="ao-dai-album">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-white font-heading italic text-6xl md:text-8xl leading-tight"
            >
              Áo Dài <br />
              <span className="text-white/40">Dress Code</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-white/40 font-body text-sm uppercase tracking-[0.5em]"
            >
              Heritage Collection • 9 Reserved Slots
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 bg-white/5 px-6 py-3 border border-white/10 rounded-full"
          >
            <div className="flex flex-col items-end">
              <span className="text-white/20 font-mono text-[8px] uppercase tracking-widest">Protocol status</span>
              <span className="text-white font-mono text-[10px] uppercase tracking-widest">Formal_Authenticated</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PHOTOS.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.1 }}
              className="group relative aspect-square overflow-hidden bg-white/5 border border-white/10"
            >
              <img 
                src={src} 
                alt={`Áo Dài Slot ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105 grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100"
              />
              
              {/* Silk Texture Finish */}
              <div className="absolute inset-0 opacity-[0.05] pointer-events-none mix-blend-overlay bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

              {/* Hover Interactivity */}
              <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col items-center justify-center">
                <div className="text-center p-8 space-y-6">
                  <div className="space-y-1">
                    <span className="text-white/40 font-mono text-[7px] uppercase tracking-[0.5em] block">Legacy_Archives</span>
                    <h4 className="text-white font-heading italic text-2xl">Portrait {String(index + 1).padStart(2, '0')}</h4>
                  </div>
                  
                  <div className="flex flex-col gap-3">
                    <button className="bg-white text-black px-8 py-2.5 text-[9px] font-bold uppercase tracking-widest hover:bg-neutral-200 transition-colors">
                      Update Media
                    </button>
                    <button className="text-white/20 text-[8px] font-mono uppercase tracking-[0.3em] hover:text-white transition-colors">
                      Refine Asset_{index}
                    </button>
                  </div>
                </div>
              </div>

              {/* Corner Graphics */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/20" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/20" />
              
              <div className="absolute top-6 right-6 font-mono text-[7px] text-white/10 group-hover:text-white/40 transition-colors">
                TRADITION.2024
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-rose-500/[0.03] rounded-full blur-[150px] pointer-events-none -z-10" />
    </section>
  );
}
