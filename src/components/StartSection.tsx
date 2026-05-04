import { motion } from 'motion/react';
import HlsVideo from './HlsVideo';

export default function StartSection() {
  return (
    <section id="process" className="relative w-full min-h-[700px] flex items-center justify-center overflow-hidden bg-black">
      {/* Video BG */}
      <div className="absolute inset-0 z-0">
        <HlsVideo 
          src="https://stream.mux.com/9JXDljEVWYwWu01PUkAemafDugK89o01BR6zqJ3aS9u00A.m3u8"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        {/* Gradients */}
        <div className="absolute top-0 left-0 right-0 h-[200px] bg-gradient-to-b from-black to-transparent z-10" />
        <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-t from-black to-transparent z-10" />
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-3xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="liquid-glass rounded-full px-5 py-1.5 mb-8"
        >
          <span className="text-[10px] font-bold uppercase tracking-widest text-white/90">How It Works</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-7xl font-heading italic text-white tracking-tight leading-[0.9]"
        >
          Bắt Kịp Xu Hướng, <br className="hidden md:block" /> Sáng Tạo Không Ngừng
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-8 text-white/60 font-body font-light text-sm md:text-lg max-w-xl leading-relaxed"
        >
          Booking Via Zalo App ( 0867538609 ) To Avoid Scammer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12"
        >
          <button className="liquid-glass-strong rounded-full px-10 py-4 text-white font-medium hover:scale-105 transition-transform">
            Booking
          </button>
        </motion.div>
      </div>
    </section>
  );
}
