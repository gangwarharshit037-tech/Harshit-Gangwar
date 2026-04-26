import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-6 min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-12 xl:col-span-8">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-brand font-semibold tracking-wider uppercase text-sm mb-4"
          >
            Available for new projects
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl xl:text-[120px] font-bold leading-[0.9] tracking-tighter text-text-primary mb-8"
          >
            Product <br />
            <span className="text-text-secondary">Designer</span>
          </motion.h1>
          
          <div className="flex flex-col md:flex-row md:items-center gap-8 md:gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-md"
            >
              <p className="text-lg md:text-xl text-text-secondary leading-relaxed">
                Hi, I'm Duwy. A UI/UX designer focused on creating intuitive digital experiences that balance aesthetics with functionality.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <button className="group bg-text-primary text-white p-6 rounded-full flex items-center justify-center hover:bg-brand transition-all duration-500 overflow-hidden relative">
                <span className="mr-2 font-medium">View My Work</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 duration-300" />
              </button>
            </motion.div>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="lg:col-span-6 lg:col-start-7 xl:col-span-4 xl:col-start-9 hidden lg:block"
        >
          <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/seed/portrait/800/1000" 
              alt="Designer Portrait" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
