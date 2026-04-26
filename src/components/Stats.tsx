import { motion } from 'motion/react';

const stats = [
  { value: '+320', label: 'Projects Completed' },
  { value: '+5', label: 'Years Experience' },
  { value: '48', label: 'Global Awards' },
  { value: '98%', label: 'Happy Clients' }
];

export default function Stats() {
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center lg:text-left"
            >
              <h3 className="text-5xl md:text-7xl font-bold tracking-tighter text-text-primary mb-2">
                {stat.value}
              </h3>
              <p className="text-sm font-bold uppercase tracking-widest text-text-secondary">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
