import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden bg-white p-4 shadow-xl border border-border-primary">
              <img 
                src="https://picsum.photos/seed/about/1000/1000" 
                alt="Process Work" 
                className="w-full h-full object-cover rounded-[2.5rem]"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-brand text-white p-8 rounded-3xl shadow-xl hidden md:block">
              <p className="text-3xl font-bold tracking-tighter">+5 Years</p>
              <p className="text-sm font-medium opacity-80 uppercase tracking-widest">Experience</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-8"
          >
            <div className="inline-block bg-white border border-border-primary rounded-full px-4 py-2 w-fit">
              <p className="text-xs font-bold uppercase tracking-widest text-text-secondary">About Me</p>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-text-primary">
              Design has always been more than just a job – it's my passion.
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed">
              Based in San Francisco, I've spent the last 5 years working with startups and established companies to solve complex problems through human-centered design. I believe that great design is invisible and focuses on the user's needs first.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed">
              My approach combines strategic thinking with meticulous execution. I don't just make things look good; I make them work better.
            </p>
            
            <div className="grid grid-cols-2 gap-8 mt-4">
              <div>
                <p className="text-sm font-bold text-text-primary mb-2">Strategy</p>
                <div className="h-1 w-full bg-border-primary rounded-full">
                  <motion.div 
                    initial={{ width: 0 }} 
                    whileInView={{ width: '90%' }} 
                    viewport={{ once: true }}
                    className="h-full bg-brand rounded-full" 
                  />
                </div>
              </div>
              <div>
                <p className="text-sm font-bold text-text-primary mb-2">Interface</p>
                <div className="h-1 w-full bg-border-primary rounded-full">
                  <motion.div 
                    initial={{ width: 0 }} 
                    whileInView={{ width: '95%' }} 
                    viewport={{ once: true }}
                    className="h-full bg-brand rounded-full" 
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
