import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { buttonVariants } from '../ui/button';

export default function SolutionsBanner() {
  return (
    <section className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/medical-abstract/1920/1080?blur=10')] opacity-10 bg-cover bg-center mix-blend-overlay" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight sm:text-4xl mb-6"
        >
          Tailored Presentations for All Your Needs
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-lg text-slate-300 mb-8"
        >
          Explore our full range of services designed to elevate your scientific and medical communication.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link 
            to="/solutions"
            className={buttonVariants({ 
              size: "lg", 
              className: "rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-8 shadow-lg shadow-emerald-600/20" 
            })}
          >
            View All Solutions
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
