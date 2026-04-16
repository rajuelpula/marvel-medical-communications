import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, CheckCircle2, Loader2 } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { z } from 'zod';
import { subscribeNewsletter } from '../../actions/newsletter';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      const validEmail = z.string().email("Please enter a valid email address").parse(email);
      
      setIsSubmitting(true);
      await subscribeNewsletter({ email: validEmail });
      
      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (err) {
      if (err instanceof z.ZodError) {
        setError(err.errors[0].message);
      }
      setIsSubmitting(false);
    }
  };
  return (
    <section className="py-20 bg-emerald-50 border-y border-emerald-100 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 translate-x-1/2 translate-y-1/2"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-emerald-900/5 border border-emerald-100 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-600">
              <Mail className="w-8 h-8" />
            </div>
            
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">Stay Ahead of the Curve.</h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed max-w-xl mx-auto">
              Get the latest medical design trends and communication strategies delivered directly to your inbox.
            </p>
            
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto relative" 
                  onSubmit={handleSubmit}
                >
                  <div className="w-full relative">
                    <Input 
                      type="email" 
                      placeholder="Enter your email address" 
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (error) setError('');
                      }}
                      className={`h-14 rounded-full bg-slate-50 border-slate-200 focus-visible:ring-emerald-500 text-base px-6 w-full ${error ? 'border-red-500' : ''}`}
                    />
                    {error && <p className="text-red-500 text-xs mt-1 absolute -bottom-5 left-4">{error}</p>}
                  </div>
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="h-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-8 text-base font-medium shadow-md shadow-emerald-600/20 shrink-0"
                  >
                    {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Subscribe'}
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center justify-center gap-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full h-14 px-6 shadow-sm max-w-lg mx-auto"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">You're on the list! 📩</span>
                </motion.div>
              )}
            </AnimatePresence>
            <p className="text-xs text-slate-400 mt-4">
              We respect your privacy. Unsubscribe at any time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
