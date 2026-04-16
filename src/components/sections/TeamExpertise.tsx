import { motion } from 'motion/react';
import { Briefcase, PenTool, Languages } from 'lucide-react';

export default function TeamExpertise() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">In-House Expertise</h2>
          <p className="text-lg text-slate-600">
            We are a specialized agency combining medical knowledge with high-end design expertise to deliver presentations that truly resonate.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {/* Card 1 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-10 shadow-sm border border-slate-200 hover:shadow-xl hover:border-emerald-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-8 text-emerald-600">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Project Managers as Consultants</h3>
            <p className="text-slate-600 leading-relaxed">
              Your primary point of contact isn't just an administrator. Our project managers have life science backgrounds. They act as consultants, helping to refine your narrative and ensuring the science is communicated accurately.
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-3xl p-10 shadow-sm border border-slate-200 hover:shadow-xl hover:border-emerald-200 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-8 text-emerald-600">
              <PenTool className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Specialized Designers</h3>
            <p className="text-slate-600 leading-relaxed">
              Our 100% in-house team of designers and illustrators don't just make things look pretty. They understand how to visualize complex data, clinical trial results, and mode-of-action pathways for maximum impact and clarity.
            </p>
          </motion.div>
        </div>

        {/* Native Speakers Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto bg-slate-900 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-emerald-400 shrink-0">
              <Languages className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Native Language Support</h4>
              <p className="text-slate-400 text-sm">Science is global. We handle translations and cultural nuances.</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center sm:justify-end">
            {['English', 'German', 'French', 'Spanish'].map((lang) => (
              <span key={lang} className="px-4 py-2 rounded-full bg-slate-800 text-slate-300 text-sm font-medium border border-slate-700">
                {lang}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
