import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { buttonVariants } from '../ui/button';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-24 pb-32 lg:pt-36 lg:pb-40">
      <div className="absolute inset-0 bg-[url('/images/premium_medical_abstract.png')] opacity-5 bg-cover bg-center" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50/80 via-slate-50 to-slate-50" />
      
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-3 mb-8"
          >
            <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 px-4 py-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-600" />
              In-house team of designers
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 px-4 py-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-600" />
              Get your presentation ready in less than 24 hours
            </span>
            <span className="inline-flex items-center rounded-full border border-emerald-600/20 bg-emerald-600/10 px-4 py-1.5 text-sm font-medium text-emerald-700">
              <CheckCircle2 className="mr-2 h-4 w-4 text-emerald-600" />
              Pricing starts at $15 per slide
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl lg:text-7xl mb-8"
          >
            Transforming Scientific Data Into <span className="text-emerald-600">Appealing Presentations</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto max-w-3xl text-xl text-slate-600 mb-10 leading-relaxed"
          >
            We transform complex scientific information into compelling, visually appealing presentations that drive results for your industry.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link 
              to="/contact?intent=booking"
              className={buttonVariants({ 
                size: "lg", 
                className: "w-full sm:w-auto text-base h-14 px-8 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25" 
              })}
            >
              Book A Free Consultation <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              to="/contact?intent=general"
              className={buttonVariants({ 
                size: "lg", 
                variant: "outline", 
                className: "w-full sm:w-auto text-base h-14 px-8 rounded-full border-slate-300 text-slate-700 hover:bg-slate-100" 
              })}
            >
              Contact Us
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-16 flex items-center justify-center"
          >
            <div className="inline-flex items-center gap-4 rounded-2xl bg-white p-4 shadow-sm border border-slate-200">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img key={i} className="h-10 w-10 text-transparent rounded-full border-2 border-white object-cover" src={`https://i.pravatar.cc/100?img=${i + 10}`} alt="" />
                ))}
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-slate-100 text-xs font-medium text-slate-600">
                  +
                </div>
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 text-sm font-bold text-slate-900">
                  <Users className="h-4 w-4 text-emerald-600" />
                  Join Them
                </div>
                <div className="text-sm text-slate-500">Over 240+ Clients</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
