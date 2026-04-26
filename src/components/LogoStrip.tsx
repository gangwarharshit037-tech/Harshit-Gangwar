import { motion } from 'motion/react';

export default function LogoStrip() {
  const logos = [
    'Spotify', 'Slack', 'Zoom', 'Dropbox', 'Coinbase', 'Framer', 'Webflow'
  ];

  return (
    <section className="py-20 border-y border-border-primary overflow-hidden relative grayscale opacity-50">
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <p className="text-xs font-bold uppercase tracking-widest text-text-secondary text-center mb-12">
          Trusted by world-class teams
        </p>
      </div>
      
      <div className="flex mask-fade-edges">
        <motion.div 
          animate={{ x: [0, -1000] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="flex gap-20 items-center whitespace-nowrap px-10"
        >
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <span key={i} className="text-2xl md:text-4xl font-bold tracking-tighter text-text-primary">
              {logo}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
