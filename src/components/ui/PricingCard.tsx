import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import { buttonVariants } from './button';

export interface PricingTier {
  name: string;
  price: string;
  unit: string;
  goal: string;
  features: string[];
  highlighted?: boolean;
}

interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

export function PricingCard({ tier, index }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative flex flex-col rounded-3xl p-8 backdrop-blur-md border transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] ${
        tier.highlighted 
          ? 'bg-white/90 border-emerald-500 shadow-xl shadow-emerald-600/10 z-10' 
          : 'bg-white/60 border-slate-200 hover:border-emerald-300'
      }`}
    >
      {tier.highlighted && (
        <div className="absolute -top-4 left-0 right-0 flex justify-center">
          <span className="bg-emerald-600 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-sm">
            Most Popular
          </span>
        </div>
      )}
      
      <div className="mb-6">
        <h3 className="text-2xl font-bold mb-2 text-slate-900">{tier.name}</h3>
        <p className="text-sm h-10 text-slate-600">
          <span className="font-semibold text-slate-800">Goal:</span> {tier.goal}
        </p>
      </div>
      
      <div className="mb-8 flex items-baseline text-4xl font-extrabold text-slate-900">
        {tier.price}
        <span className="ml-2 text-sm font-medium text-slate-500">
          {tier.unit}
        </span>
      </div>
      
      <ul className="mb-8 space-y-4 flex-1">
        {tier.features.map((feature, fIndex) => (
          <li key={fIndex} className="flex items-start">
            <Check className="h-5 w-5 shrink-0 mr-3 text-emerald-500" />
            <span className="text-sm text-slate-700 leading-relaxed">
              {feature}
            </span>
          </li>
        ))}
      </ul>
      
      <Link 
        to="/contact"
        className={buttonVariants({ 
          variant: tier.highlighted ? "default" : "outline",
          className: `w-full rounded-full h-12 text-base ${
            tier.highlighted 
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20' 
              : 'border-slate-300 text-slate-700 hover:bg-slate-50'
          }`
        })}
      >
        Get Started
      </Link>
    </motion.div>
  );
}
