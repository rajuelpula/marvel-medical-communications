import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { contactFormSchema, submitContactForm, type ContactFormData } from '../../actions/contact';

export default function ContactForm() {
  const location = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [formData, setFormData] = useState<ContactFormData>({
    firstName: '',
    lastName: '',
    company: '',
    email: '',
    phone: '',
    message: '',
    terms: false as any // Type assertion for initial state
  });

  // Pre-fill message from URL params (Price Calculator)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const plan = params.get('plan');
    const slides = params.get('slides');
    const prepaid = params.get('prepaid');
    
    if (plan && slides) {
      const discountText = prepaid === 'true' ? ' (with 15% Pre-paid discount)' : '';
      setFormData(prev => ({
        ...prev,
        message: `Hi MedicPres team,\n\nI'm interested in the ${plan} plan for approximately ${slides} slides${discountText}. Please get in touch with me to discuss further details.\n\nThanks!`
      }));
    }
  }, [location]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    try {
      // Client-side validation
      const validData = contactFormSchema.parse(formData);
      
      setIsSubmitting(true);
      // Call mock server action
      await submitContactForm(validData);
      
      setIsSubmitting(false);
      setIsSuccess(true);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach(err => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
      }
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => ({ ...prev, [id]: val }));
    // Clear error when user types
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: undefined }));
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl shadow-slate-200/50 border border-slate-200 relative overflow-hidden">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6" 
            onSubmit={handleSubmit}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2 relative">
                <Input 
                  id="firstName" 
                  placeholder=" " 
                  value={formData.firstName}
                  onChange={handleChange}
                  className={`peer h-14 bg-transparent border-slate-300 focus-visible:ring-0 focus-visible:border-emerald-600 pt-4 ${errors.firstName ? 'border-red-500' : ''}`} 
                />
                <Label htmlFor="firstName" className="absolute left-3 top-4 text-slate-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-600 peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                  First Name *
                </Label>
                {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
              </div>
              
              <div className="space-y-2 relative">
                <Input 
                  id="lastName" 
                  placeholder=" " 
                  value={formData.lastName}
                  onChange={handleChange}
                  className={`peer h-14 bg-transparent border-slate-300 focus-visible:ring-0 focus-visible:border-emerald-600 pt-4 ${errors.lastName ? 'border-red-500' : ''}`} 
                />
                <Label htmlFor="lastName" className="absolute left-3 top-4 text-slate-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-600 peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                  Last Name *
                </Label>
                {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
              </div>
            </div>

            <div className="space-y-2 relative">
              <Input 
                id="company" 
                placeholder=" " 
                value={formData.company}
                onChange={handleChange}
                className={`peer h-14 bg-transparent border-slate-300 focus-visible:ring-0 focus-visible:border-emerald-600 pt-4 ${errors.company ? 'border-red-500' : ''}`} 
              />
              <Label htmlFor="company" className="absolute left-3 top-4 text-slate-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-600 peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                Company Name *
              </Label>
              {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2 relative">
                <Input 
                  id="email" 
                  type="email" 
                  placeholder=" " 
                  value={formData.email}
                  onChange={handleChange}
                  className={`peer h-14 bg-transparent border-slate-300 focus-visible:ring-0 focus-visible:border-emerald-600 pt-4 ${errors.email ? 'border-red-500' : ''}`} 
                />
                <Label htmlFor="email" className="absolute left-3 top-4 text-slate-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-600 peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                  Business Email *
                </Label>
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>
              
              <div className="space-y-2 relative">
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder=" " 
                  value={formData.phone || ''}
                  onChange={handleChange}
                  className="peer h-14 bg-transparent border-slate-300 focus-visible:ring-0 focus-visible:border-emerald-600 pt-4" 
                />
                <Label htmlFor="phone" className="absolute left-3 top-4 text-slate-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-600 peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                  Phone Number (Optional)
                </Label>
              </div>
            </div>

            <div className="space-y-2 relative">
              <Textarea 
                id="message" 
                placeholder=" " 
                value={formData.message}
                onChange={handleChange}
                className={`peer min-h-[120px] bg-transparent border-slate-300 focus-visible:ring-0 focus-visible:border-emerald-600 pt-4 resize-none ${errors.message ? 'border-red-500' : ''}`} 
              />
              <Label htmlFor="message" className="absolute left-3 top-4 text-slate-500 transition-all peer-focus:-top-2 peer-focus:text-xs peer-focus:text-emerald-600 peer-focus:bg-white peer-focus:px-1 peer-[:not(:placeholder-shown)]:-top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:bg-white peer-[:not(:placeholder-shown)]:px-1">
                Type your message...
              </Label>
              {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
            </div>

            <div className="flex items-start space-x-3 pt-2">
              <input 
                type="checkbox" 
                id="terms" 
                checked={formData.terms}
                onChange={handleChange}
                className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
              />
              <div className="flex flex-col">
                <Label htmlFor="terms" className="text-sm text-slate-600 font-normal leading-relaxed cursor-pointer">
                  I accept the <a href="/terms" className="text-emerald-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-emerald-600 hover:underline">Privacy Policy</a>.
                </Label>
                {errors.terms && <p className="text-xs text-red-500 mt-1">{errors.terms}</p>}
              </div>
            </div>

            <Button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full h-14 text-base rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 transition-all"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                "Submit"
              )}
            </Button>
          </motion.form>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col items-center justify-center text-center h-full min-h-[400px] py-12"
          >
            <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-serif font-bold text-slate-900 mb-4">Thank you!</h3>
            <p className="text-slate-600 text-lg max-w-sm mx-auto">
              Our team will reach out to you within 2 hours.
            </p>
            <Button 
              variant="outline" 
              className="mt-8 rounded-full px-8"
              onClick={() => {
                setIsSuccess(false);
                setFormData({
                  firstName: '', lastName: '', company: '', email: '', phone: '', message: '', terms: false
                });
              }}
            >
              Send another message
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
