import { ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function HeroSection() {
  return (
    <section className="relative w-full max-w-[1400px] mx-auto rounded-[48px] bg-white border border-slate-200/50 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)] overflow-hidden h-[600px] flex flex-col">
      {/* Underlying video background layer */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105 transition-transform duration-1000"
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260505_101331_74f9b798-3f00-4e86-8a01-377aa16ffeaa.mp4"
        />
      </div>

      {/* Hero text content wrapper */}
      <div className="relative z-20 flex-1 px-8 md:px-16 pt-12 md:pt-16 flex flex-col items-start">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start text-left max-w-[700px]"
        >
          {/* Headline */}
          <h1 
            className="font-display text-[42px] md:text-[56px] font-medium tracking-tight text-[#0a1b33] leading-[1.1] m-0"
            dangerouslySetInnerHTML={{ __html: 'Foundation of the<br />new digital epoch' }}
          />

          {/* Subheadline */}
          <p className="font-sans text-[14px] md:text-[15px] text-[#64748b] mt-4 md:mt-5 max-w-[480px] leading-relaxed">
            Designing products, powering ecosystems and laying the foundation of a decentralized web for enterprises, builders and communities alike.
          </p>

          {/* Contact Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="mt-6 md:mt-8 px-6 py-3 bg-[#0a152d] text-white text-[14px] font-medium rounded-full cursor-pointer hover:shadow-lg hover:shadow-slate-900/10 active:shadow-md transition-shadow select-none outline-none"
          >
            Contact Us
          </motion.button>
        </motion.div>
      </div>

      {/* Floating Bottom Navbar */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 w-max max-w-[90%]">
        <motion.nav
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-1.5 md:gap-3 bg-white/90 backdrop-blur-2xl px-2 py-2 rounded-full shadow-[0_12px_40px_rgba(0,0,0,0.08)] border border-slate-200/40"
        >
          {/* Left logo placeholder */}
          <div className="w-9 h-9 flex items-center justify-center bg-white rounded-full border border-slate-100 shadow-sm text-[#0a1b33] font-semibold text-[15px]">
            ✦
          </div>

          {/* Two standard text buttons */}
          <button className="text-[12px] font-semibold text-slate-500 hover:text-[#0a1b33] px-3 py-1.5 transition-colors cursor-pointer outline-none">
            Products
          </button>
          <button className="text-[12px] font-semibold text-slate-500 hover:text-[#0a1b33] px-3 py-1.5 transition-colors cursor-pointer outline-none">
            Docs
          </button>

          {/* Right button */}
          <button className="flex items-center gap-1 bg-white px-5 py-2 rounded-full text-[12px] font-semibold text-[#0a1b33] border border-slate-200/60 shadow-sm hover:border-slate-300 transition-all cursor-pointer outline-none">
            <span>Get in touch</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </motion.nav>
      </div>
    </section>
  );
}
