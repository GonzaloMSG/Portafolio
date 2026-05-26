import { motion } from 'framer-motion';
import { ArrowDown, Download } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[90dvh] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl relative z-10"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-400 text-xs font-medium mb-8 tracking-wider backdrop-blur-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Available for new projects
        </motion.div>

        <h1 className="text-5xl sm:text-7xl md:text-8xl font-extrabold text-gradient leading-[0.95] mb-6 font-display tracking-[-0.04em]">
          {personalInfo.name}
        </h1>

        <p className="text-xl md:text-2xl text-zinc-400 font-medium mb-6 tracking-tight">
          {personalInfo.role}
        </p>

        <p className="text-base md:text-lg text-zinc-500 mb-10 max-w-xl mx-auto leading-relaxed">
          {personalInfo.education} from {personalInfo.location}. Building the next generation of web applications.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="group inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full bg-white text-black text-sm font-bold hover:bg-zinc-200 transition-all duration-300 w-full sm:w-auto"
          >
            Explore Projects
            <ArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform duration-300" />
          </a>
          <a
            href="/CV_Gonzalo_Mendoza.pdf"
            download="CV_Gonzalo_Mendoza.pdf"
            className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full border border-zinc-800 text-zinc-400 text-sm font-bold hover:text-zinc-100 hover:bg-white/5 transition-all duration-300 w-full sm:w-auto"
          >
            <Download size={15} />
            Download CV
          </a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-12"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-6 h-10 rounded-full border border-zinc-800 flex items-start justify-center p-2"
        >
          <div className="w-1 h-2 bg-zinc-700 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
