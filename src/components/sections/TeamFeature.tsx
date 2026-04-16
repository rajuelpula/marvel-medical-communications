import { motion } from 'motion/react';
import { Globe, Clock, CheckCircle2 } from 'lucide-react';

export default function TeamFeature() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-serif font-bold tracking-tight text-slate-900 sm:text-5xl mb-6">In-House Expertise</h2>
          <p className="text-lg text-slate-600">
            Our team is built on two core pillars, ensuring both scientific accuracy and visual excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-2xl border border-slate-200 max-w-6xl mx-auto">
          {/* Column A: Project Managers */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative bg-slate-50 p-10 md:p-16 flex flex-col justify-center"
          >
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/office-meeting/800/800')] opacity-5 bg-cover bg-center mix-blend-multiply" />
            <div className="relative z-10">
              <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Project Managers as Consultants</h3>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                These aren't just account managers; they are consultants who ensure the scientific vision and brand requirements are fully understood before a single slide is designed.
              </p>
              
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Globe className="w-6 h-6 text-emerald-600" />
                  <h4 className="font-bold text-slate-900">Native Language Support</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['English', 'German', 'French', 'Spanish'].map(lang => (
                    <span key={lang} className="px-3 py-1 bg-emerald-50 text-emerald-700 rounded-full text-sm font-medium border border-emerald-100">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Deep understanding of life sciences</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-slate-700">Strategic narrative refinement</span>
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Column B: Specialized Designers */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative bg-slate-900 text-white p-10 md:p-16 flex flex-col justify-center"
          >
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/design-studio/800/800')] opacity-20 bg-cover bg-center mix-blend-overlay" />
            <div className="relative z-10">
              <h3 className="text-3xl font-serif font-bold text-white mb-4">Specialized Designers</h3>
              <p className="text-lg text-slate-300 mb-8 leading-relaxed">
                Our expertly trained team is capable of managing high-volume projects without compromising quality, ensuring your presentations are both beautiful and scientifically accurate.
              </p>
              
              <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 mb-8">
                <div className="flex items-center gap-3 mb-4">
                  <Clock className="w-6 h-6 text-emerald-400" />
                  <h4 className="font-bold text-white">24/7 Internal Resource Management</h4>
                </div>
                <p className="text-slate-400 text-sm">
                  High-efficiency workflows allow us to deliver world-class results on tight deadlines, ensuring your project is always moving forward.
                </p>
              </div>
              
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200">Deep knowledge of medical layout standards</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-slate-200">High-volume capacity with consistent quality</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
