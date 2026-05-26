import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import { experience } from '../data/portfolio';

export default function Experience() {
  return (
    <section id="experience" className="section-padding border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-bold text-zinc-600 uppercase tracking-[0.2em] mb-3">
          Experience
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-8 font-display">
          My journey so far
        </h2>
      </motion.div>

      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-zinc-800" />
        <div className="space-y-12">
          {experience.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="relative pl-10"
            >
              <div className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-zinc-700 bg-black flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-white" />
              </div>
              <p className="text-[10px] font-black text-zinc-600 mb-1 tracking-[0.15em] uppercase">
                {item.period}
              </p>
              <h3 className="text-xl font-bold text-zinc-100 mb-1 font-display tracking-tight">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-500 flex items-center gap-2 mb-3 font-medium">
                <Briefcase size={14} className="text-zinc-600" />
                {item.org}
              </p>
              <p className="text-zinc-400 leading-relaxed text-[15px] max-w-2xl">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

