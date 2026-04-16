import { motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';

export default function BrandCohesionBanner() {
  return (
    <section className="py-20 bg-emerald-600 text-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/medical-abstract/1920/1080?blur=10')] opacity-10 bg-cover bg-center mix-blend-overlay" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl mb-8"
          >
            Partner with Marvel Medical Communications for Perfectly Cohesive Presentations.
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-wrap justify-center gap-4 sm:gap-8"
          >
            <div className="flex items-center gap-2 text-emerald-50">
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
              <span className="font-medium">Tailored slides</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-50">
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
              <span className="font-medium">Consistent colors/fonts</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-50">
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
              <span className="font-medium">Cohesive tone</span>
            </div>
            <div className="flex items-center gap-2 text-emerald-50">
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
              <span className="font-medium">Professional design</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
