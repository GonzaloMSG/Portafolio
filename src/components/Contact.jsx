import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowUpRight, Check, Copy } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    {
      label: 'Email',
      href: `mailto:${personalInfo.email}`,
      display: personalInfo.email,
      icon: <Mail size={18} />,
      onAction: handleCopy,
      actionIcon: copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />,
      actionLabel: copied ? 'Copied!' : 'Copy',
    },
    {
      label: 'GitHub',
      href: personalInfo.github,
      display: 'GonzaloMSG',
      icon: <GithubIcon size={18} />,
      external: true,
      actionIcon: <ArrowUpRight size={14} />,
    },
    {
      label: 'LinkedIn',
      href: personalInfo.linkedin,
      display: 'Gonzalo Mendoza',
      icon: <LinkedinIcon size={18} />,
      external: true,
      actionIcon: <ArrowUpRight size={14} />,
    },
  ];

  return (
    <section id="contact" className="section-padding border-t border-white/5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <p className="text-xs font-bold text-zinc-600 uppercase tracking-[0.2em] mb-4">
          Contact
        </p>
        <h2 className="text-3xl md:text-5xl font-bold text-zinc-100 tracking-tight mb-4 font-display">
          Get in touch
        </h2>
        <p className="text-zinc-500 max-w-xl mb-12 text-lg">
          Have a project in mind or just want to connect? Reach out through any of the channels below.
        </p>
      </motion.div>

      <div className="grid gap-4 max-w-2xl">
        {links.map((link, index) => (
          <motion.div
            key={link.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <a
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={link.external ? 'noopener noreferrer' : undefined}
              className="group flex items-center justify-between p-6 rounded-3xl border border-white/5 bg-zinc-900/10 hover:bg-zinc-900/30 hover:border-white/10 transition-all duration-300"
            >
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-white/10 transition-all">
                  {link.icon}
                </div>
                <div>
                  <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">{link.label}</p>
                  <p className="text-base font-semibold text-zinc-300 group-hover:text-white transition-colors">{link.display}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-2">
                {link.onAction && (
                  <button 
                    onClick={link.onAction}
                    className="p-2.5 rounded-xl hover:bg-white/5 text-zinc-500 hover:text-white transition-all flex items-center gap-2"
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest">{link.actionLabel}</span>
                    {link.actionIcon}
                  </button>
                )}
                {!link.onAction && (
                  <div className="p-2.5 text-zinc-600 group-hover:text-white transition-colors">
                    {link.actionIcon}
                  </div>
                )}
              </div>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

