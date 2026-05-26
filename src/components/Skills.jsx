import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { skills } from '../data/portfolio';

export default function Skills() {
  return (
    <section id="skills" className="section-padding border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-bold text-zinc-600 uppercase tracking-[0.2em] mb-3">Skills</p>
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-4 font-display">
          Technologies I work with
        </h2>
        <p className="text-zinc-500 max-w-xl mb-8 text-lg leading-relaxed">
          Focused on the modern web stack. Always learning, always shipping.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="flex flex-col gap-3 p-5 rounded-3xl border border-white/5 bg-zinc-900/20 hover:bg-zinc-900/40 hover:border-white/10 transition-all duration-300 group"
          >
            <span className="text-sm font-bold text-zinc-300 group-hover:text-white transition-colors">{skill.name}</span>
            <span className={cn(
              "text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full w-fit",
              skill.level === 'Advanced' ? "bg-white text-black" : "bg-zinc-800 text-zinc-500"
            )}>
              {skill.level}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

