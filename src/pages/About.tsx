import { motion } from 'motion/react';
import { Target, Zap, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonVariants } from '../components/ui/button';
import TeamFeature from '../components/sections/TeamFeature';
import Testimonials from '../components/sections/Testimonials';
import Process from '../components/sections/Process';

export default function About() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Hero Section */}
      <section className="relative pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/modern-office/1920/1080?blur=5')] opacity-5 bg-cover bg-center" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-serif font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6 leading-tight"
            >
              More Than a Design Agency: <span className="text-emerald-600">Your Scientific Partners.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 leading-relaxed"
            >
              At Marvel Medical Communications, we specialize in bridging the gap between complex life sciences data and impactful visual communication. Our team doesn't just design slides; we understand the science behind them.
            </motion.p>
          </div>

          {/* Core Values Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Precision</h3>
              <p className="text-slate-600 leading-relaxed">
                Every detail matters in medical communication. We ensure scientific accuracy and visual perfection in every slide.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Speed</h3>
              <p className="text-slate-600 leading-relaxed">
                Delivering world-class results in under 24 hours when needed, without ever compromising on quality.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Expertise</h3>
              <p className="text-slate-600 leading-relaxed">
                Specialized knowledge in Pharma, Biotech, and MedTech, allowing us to speak your language natively.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* In-House Expertise Deep Dive */}
      <TeamFeature />

      {/* Medical Storytelling Methodology */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/medical-abstract/1920/1080?blur=10')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-serif font-bold tracking-tight sm:text-4xl mb-6"
            >
              The Marvel Medical Communications Way: Medical Storytelling
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg text-slate-300"
            >
              We don't just decorate slides; we engineer visual narratives that make complex science accessible and engaging.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-slate-700"
            >
              <h3 className="text-2xl font-bold text-emerald-400 mb-4">Data Translation</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                We excel at taking dense, complex clinical data and translating it into clear, impactful infographics. Our team understands how to highlight key endpoints, visualize mode-of-action pathways, and present statistical significance in a way that resonates with both KOLs and general audiences.
              </p>
              <div className="h-2 w-16 bg-emerald-500 rounded-full"></div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-slate-800/50 backdrop-blur-md rounded-3xl p-8 border border-slate-700"
            >
              <h3 className="text-2xl font-bold text-emerald-400 mb-4">Brand Alignment</h3>
              <p className="text-slate-300 leading-relaxed mb-6">
                We operate flawlessly within strict regulatory environments and corporate brand guidelines. Our commitment to "Brand Cohesion" ensures that every presentation we deliver is not only scientifically accurate but also a perfect reflection of your corporate identity.
              </p>
              <div className="h-2 w-16 bg-emerald-500 rounded-full"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Global Sections */}
      <Testimonials />
      <Process />

      {/* Final CTA */}
      <section className="py-24 bg-emerald-600 text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-serif font-bold tracking-tight sm:text-5xl mb-8"
          >
            Work with the Team that Speaks Your Language.
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Link 
              to="/contact"
              className={buttonVariants({ 
                size: "lg", 
                className: "rounded-full bg-white text-emerald-700 hover:bg-slate-100 px-8 h-14 text-lg shadow-xl shadow-emerald-900/20" 
              })}
            >
              Contact Us Today <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
