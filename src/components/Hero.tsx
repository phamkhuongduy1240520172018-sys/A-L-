import { ArrowUpRight, Play } from 'lucide-react';
import { motion } from 'motion/react';
import BlurText from './BlurText';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-visible min-h-[1000px] flex flex-col items-center justify-start pt-[150px] bg-black">
      {/* Background video */}
      <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute w-full h-auto object-contain scale-125 opacity-40 translate-y-[10%]"
          poster="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
        >
          <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20" />
        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-[400px] bg-gradient-to-t from-black via-black/80 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="liquid-glass rounded-full px-1 py-1 flex items-center gap-3 mb-10 pr-4 pl-1"
        >
          <span className="bg-white text-black rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider">New</span>
          <span className="text-white/80 text-xs font-medium font-body">Introducing AI-powered web design.</span>
        </motion.div>

        <BlurText
          text="A Lũ Foto"
          className="text-6xl md:text-7xl lg:text-[6.5rem] font-heading italic text-white leading-[0.85] tracking-tight max-w-4xl"
          delay={100}
        />

        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-8 text-sm md:text-xl text-white/70 font-body font-light leading-relaxed max-w-xl"
        >
          Record Your Moments, Record Your Life
        </motion.p>

        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-12 flex flex-col sm:flex-row items-center gap-6"
        >
          <button className="liquid-glass-strong rounded-full px-8 py-4 text-white font-medium flex items-center gap-2 hover:scale-105 transition-transform group">
            Booking
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </button>
          <button className="flex items-center gap-3 text-white/90 hover:text-white transition-colors group">
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
               <Play size={18} fill="currentColor" />
            </div>
            <span className="font-medium text-sm">Contact</span>
          </button>
        </motion.div>

        {/* Partners Bar */}
        <div className="mt-32 w-full">
           <div className="inline-flex items-center liquid-glass rounded-full px-4 py-1.5 mb-12">
              <span className="text-white/40 text-[10px] uppercase tracking-widest font-bold">Đa Phong Cách Với Nhiều Thể Loại Nhiếp Ảnh</span>
           </div>
        </div>
      </div>
    </section>
  );
}
