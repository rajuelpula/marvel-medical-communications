import { useState } from 'react';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Button } from './button';

const TIERS = [
  { id: 'tidy-up', name: 'Tidy-Up', pricePerSlide: 15 },
  { id: 'standard', name: 'Standard', pricePerSlide: 25 },
  { id: 'advanced', name: 'Advanced', pricePerSlide: 40 },
  { id: 'premium', name: 'Premium', pricePerSlide: 60 },
];

export default function PriceCalculator() {
  const navigate = useNavigate();
  const [slides, setSlides] = useState<number>(20);
  const [selectedTier, setSelectedTier] = useState<string>('standard');
  const [isPrepaid, setIsPrepaid] = useState<boolean>(false);

  const currentTier = TIERS.find(t => t.id === selectedTier) || TIERS[1];
  const basePrice = slides * currentTier.pricePerSlide;
  const discount = isPrepaid ? basePrice * 0.15 : 0;
  const finalPrice = basePrice - discount;

  const handleGetStarted = () => {
    navigate(`/contact?plan=${currentTier.name}&slides=${slides}&prepaid=${isPrepaid}`);
  };

  return (
    <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-200 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h3 className="text-3xl font-serif font-bold text-slate-900 mb-4">Interactive Quote Calculator</h3>
        <p className="text-slate-600">Estimate your project cost instantly based on your specific needs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Controls */}
        <div className="space-y-8">
          {/* Slides Slider */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="font-semibold text-slate-900">Number of Slides</label>
              <span className="text-xl font-bold text-emerald-600">{slides}</span>
            </div>
            <input 
              type="range" 
              min="1" 
              max="100" 
              value={slides} 
              onChange={(e) => setSlides(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
            />
            <div className="flex justify-between text-xs text-slate-400 mt-2">
              <span>1</span>
              <span>100</span>
            </div>
          </div>

          {/* Tier Selection */}
          <div>
            <label className="font-semibold text-slate-900 block mb-4">Select Plan</label>
            <div className="grid grid-cols-2 gap-3">
              {TIERS.map(tier => (
                <button
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                    selectedTier === tier.id 
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-700 shadow-sm' 
                      : 'border-slate-200 text-slate-600 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  {tier.name}
                </button>
              ))}
            </div>
          </div>

          {/* Discount Toggle */}
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div>
              <p className="font-semibold text-slate-900">Pre-paid Subscription</p>
              <p className="text-xs text-slate-500">Save 15% on the total cost</p>
            </div>
            <button 
              onClick={() => setIsPrepaid(!isPrepaid)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 ${
                isPrepaid ? 'bg-emerald-600' : 'bg-slate-300'
              }`}
            >
              <span 
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  isPrepaid ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-slate-900 rounded-2xl p-8 text-white flex flex-col justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 translate-x-1/2 -translate-y-1/2"></div>
          
          <h4 className="text-lg font-medium text-slate-300 mb-6">Estimated Total</h4>
          
          <div className="mb-8">
            <div className="flex items-end gap-2 mb-2">
              <span className="text-5xl font-bold text-white">€{finalPrice.toLocaleString()}</span>
              <span className="text-slate-400 mb-1">EUR</span>
            </div>
            {isPrepaid && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="text-emerald-400 text-sm font-medium"
              >
                Includes 15% discount (Save €{discount.toLocaleString()})
              </motion.div>
            )}
          </div>

          <ul className="space-y-3 mb-8 text-sm text-slate-300">
            <li className="flex justify-between">
              <span>Plan:</span>
              <span className="font-medium text-white">{currentTier.name}</span>
            </li>
            <li className="flex justify-between">
              <span>Slides:</span>
              <span className="font-medium text-white">{slides}</span>
            </li>
            <li className="flex justify-between">
              <span>Rate:</span>
              <span className="font-medium text-white">€{currentTier.pricePerSlide} / slide</span>
            </li>
          </ul>

          <Button 
            onClick={handleGetStarted}
            className="w-full h-14 text-base rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-900/20"
          >
            Get Started with this Plan
          </Button>
        </div>
      </div>
    </div>
  );
}
