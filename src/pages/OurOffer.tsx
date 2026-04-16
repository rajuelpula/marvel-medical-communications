import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Languages, CreditCard, ArrowRight } from 'lucide-react';
import { PricingCard, PricingTier } from '../components/ui/PricingCard';
import PriceCalculator from '../components/ui/PriceCalculator';
import { buttonVariants } from '../components/ui/button';
import Process from '../components/sections/Process';
import FAQ from '../components/sections/FAQ';

const tiers: PricingTier[] = [
  {
    name: "Tidy-Up",
    price: "$15",
    unit: "/ slide",
    goal: "Quick brand alignment for existing decks.",
    features: [
      "Brand alignment & Consistency check",
      "Basic layout optimization",
      "1 Round of revision",
      "Delivery in 24-48 hours"
    ],
    highlighted: false
  },
  {
    name: "Standard",
    price: "$25",
    unit: "/ slide",
    goal: "Professional presentation with visual aids.",
    features: [
      "Everything in Tidy-Up",
      "Custom Icons & High-quality Illustrations",
      "Professional data visualization",
      "2 Rounds of revisions"
    ],
    highlighted: false
  },
  {
    name: "Advanced",
    price: "$45",
    unit: "/ slide",
    goal: "High-impact scientific communication.",
    features: [
      "Everything in Standard",
      "Custom graphics & unique medical illustrations",
      "Complex data storytelling",
      "4 Rounds of revisions"
    ],
    highlighted: true
  },
  {
    name: "Premium",
    price: "Custom",
    unit: "pricing",
    goal: "The ultimate interactive experience.",
    features: [
      "Everything in Advanced",
      "Advanced animations & transitions",
      "Full interactivity & e-learning capabilities",
      "Unlimited revisions",
      "Priority support"
    ],
    highlighted: false
  }
];

export default function OurOffer() {
  const [isPrepaid, setIsPrepaid] = useState(false);

  return (
    <div className="flex flex-col w-full bg-slate-50">
      {/* Pricing Strategy Hero */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/medical-abstract/1920/1080?blur=10')] opacity-5 bg-cover bg-center" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6"
            >
              Flexible Pricing Tailored to Your Needs.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-slate-600 leading-relaxed mb-10"
            >
              Whether you need a quick brand alignment or a fully custom interactive masterpiece, we have a plan that fits your project. Starting at just $15 per slide.
            </motion.p>
            
            {/* Toggle */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-4"
            >
              <span className={`text-sm font-medium ${!isPrepaid ? 'text-slate-900' : 'text-slate-500'}`}>One-time Project</span>
              <button 
                onClick={() => setIsPrepaid(!isPrepaid)}
                className="relative inline-flex h-8 w-16 items-center rounded-full bg-slate-200 transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${isPrepaid ? 'translate-x-9 bg-emerald-500' : 'translate-x-1'}`} />
              </button>
              <span className={`text-sm font-medium flex items-center gap-2 ${isPrepaid ? 'text-slate-900' : 'text-slate-500'}`}>
                Subscription/Pre-paid
                <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  Save up to 20%
                </span>
              </span>
            </motion.div>
          </div>

          {/* Pricing Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
            {tiers.map((tier, index) => (
              <PricingCard key={index} tier={tier} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Pricing Details */}
      <section className="py-16 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center shrink-0 text-emerald-600">
                <CreditCard className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">The Pre-paid Plan</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  For established clients with ongoing relationships, upfront payment entitles you to more attractive rates. Secure a block of hours or slides at a discounted price to streamline your workflow and budget.
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-4 p-6 rounded-2xl bg-slate-50 border border-slate-100"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center shrink-0 text-blue-600">
                <Languages className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">Language Support Included</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Our pricing remains consistent across our core supported languages. Whether your presentation is in English (EN), German (DE), French (FR), or Spanish (ES), you receive the same high-quality service without unexpected translation layout fees.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Interactive Price Calculator */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <PriceCalculator />
        </div>
      </section>

      {/* Global Sections */}
      <Process />
      <FAQ />

      {/* Final CTA Section */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/medical-abstract/1920/1080?blur=10')] opacity-10 bg-cover bg-center mix-blend-overlay" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold tracking-tight sm:text-4xl mb-6"
          >
            Ready to start your project?
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-300 mb-8"
          >
            Let's discuss your specific needs and find the perfect pricing tier for your next presentation.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link 
              to="/contact"
              className={buttonVariants({ 
                size: "lg", 
                className: "rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-8 h-14 text-base shadow-lg shadow-emerald-600/20" 
              })}
            >
              Book a Call <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
