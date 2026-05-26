import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Calendar } from 'lucide-react';
import { personalInfo } from '../data/portfolio';

export default function About() {
  return (
    <section id="about" className="section-padding">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-bold text-zinc-600 uppercase tracking-[0.2em] mb-3">About</p>
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-8 font-display">
          A bit about me
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {/* Main bio */}
          <div className="md:col-span-2 space-y-5 text-zinc-400 leading-relaxed text-[17px]">
            <p>
              I'm a {personalInfo.age} self-taught developer currently studying {personalInfo.education}. 
              I got into programming by building tools for my family's business and haven't stopped since.
            </p>
            <p>
              My main focus right now is building full-stack web apps using React, Vite, and SQL databases.
              I value clean code, thoughtful UI design, and shipping things that actually work.
            </p>
          </div>

          {/* Quick facts */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 transition-colors">
              <MapPin size={18} className="text-zinc-500 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-zinc-200">{personalInfo.location}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Location</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 transition-colors">
              <GraduationCap size={18} className="text-zinc-500 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-zinc-200">{personalInfo.education}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Education</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-zinc-900/30 border border-white/5 hover:border-white/10 transition-colors">
              <Calendar size={18} className="text-zinc-500 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-zinc-200">{personalInfo.age}</p>
                <p className="text-xs text-zinc-500 uppercase tracking-wider font-bold">Born {personalInfo.birthday}</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

