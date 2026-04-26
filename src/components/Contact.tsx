import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Dribbble, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="bg-text-primary rounded-[4rem] p-8 md:p-20 relative overflow-hidden">
          {/* Decorative stuff */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand opacity-20 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand opacity-20 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-5xl md:text-7 : 8xl font-bold tracking-tighter text-white mb-8">
                Let's build <br /> something <span className="text-brand">great</span>.
              </h2>
              <p className="text-xl text-white/60 leading-relaxed mb-12 max-w-md">
                I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
              </p>
              
              <div className="flex flex-col gap-6">
                <a href="mailto:hello@duwy.design" className="flex items-center gap-4 text-white hover:text-brand transition-colors group">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-brand/20 transition-all">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xl font-medium">hello@duwy.design</span>
                </a>
                <div className="flex gap-4">
                  {[
                    { icon: <Linkedin />, href: '#' },
                    { icon: <Github />, href: '#' },
                    { icon: <Dribbble />, href: '#' }
                  ].map((social, i) => (
                    <motion.a 
                      key={i}
                      href={social.href}
                      whileHover={{ y: -5 }}
                      className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-white hover:bg-brand transition-all"
                    >
                      {social.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
              <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-3">Your Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe" 
                    className="w-full bg-bg-primary border border-border-primary rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-3">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john@example.com" 
                    className="w-full bg-bg-primary border border-border-primary rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all font-medium"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-text-secondary mb-3">Project Type</label>
                  <select className="w-full bg-bg-primary border border-border-primary rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-brand/20 transition-all font-medium appearance-none">
                    <option>UI/UX Design</option>
                    <option>Web Development</option>
                    <option>Branding</option>
                  </select>
                </div>
                <button className="bg-brand text-white w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-brand/90 transition-all group mt-2">
                  Send Message
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 duration-300" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
