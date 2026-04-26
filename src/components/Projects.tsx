import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    title: 'SaaS Analytics Dashboard',
    category: 'Product Design',
    image: 'https://picsum.photos/seed/design1/800/600',
    description: 'A comprehensive metrics dashboard for marketing teams.'
  },
  {
    title: 'Travel Mobile App',
    category: 'Mobile Design',
    image: 'https://picsum.photos/seed/design2/800/600',
    description: 'Making travel booking effortless for the modern explorer.'
  },
  {
    title: 'Luxury E-Commerce',
    category: 'Web Design',
    image: 'https://picsum.photos/seed/design3/800/600',
    description: 'A premium shopping experience for high-end fashion.'
  },
  {
    title: 'Financial Platform',
    category: 'UX Research',
    image: 'https://picsum.photos/seed/design4/800/600',
    description: 'Simplifying complex financial data for personal banking.'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-text-primary mb-6">
              Selected Works
            </h2>
            <p className="text-xl text-text-secondary leading-relaxed">
              A curated collection of projects that showcase my expertise in product strategy, UI/UX design, and research.
            </p>
          </div>
          <button className="text-lg font-semibold text-text-primary flex items-center gap-2 group">
            View All Projects
            <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 duration-300" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i % 2 * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden mb-6 bg-white border border-border-primary shadow-sm hover:shadow-2xl transition-all duration-700">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500">
                    <ArrowUpRight className="text-text-primary" />
                  </div>
                </div>
              </div>
              <div className="px-2">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand">{project.category}</span>
                </div>
                <h3 className="text-2xl font-bold text-text-primary mb-2 group-hover:text-brand transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-secondary">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
