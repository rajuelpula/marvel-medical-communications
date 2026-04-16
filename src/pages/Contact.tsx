import { motion } from 'motion/react';
import { Mail, Phone, Calendar } from 'lucide-react';
import ContactForm from '../components/sections/ContactForm';
import FAQ from '../components/sections/FAQ';

export default function Contact() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      <div className="py-24 lg:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            {/* Contact Info (Left on mobile, Right on desktop visually, but let's keep form on left as requested) */}
            {/* The prompt says: "Visual: Use a split layout—Left for the contact form, Right for the direct contact details and booking link." */}
            
            {/* Contact Form (Left Side) */}
            <div className="order-2 lg:order-1">
              <ContactForm />
            </div>

            {/* Direct Contact Channels (Right Side) */}
            <div className="order-1 lg:order-2 flex flex-col justify-center">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-4xl font-serif font-bold tracking-tight text-slate-900 sm:text-5xl mb-6 leading-tight"
              >
                Need A Presentation? <br className="hidden lg:block" />
                <span className="text-emerald-600">Let's Talk Science.</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl text-slate-600 mb-12 leading-relaxed"
              >
                Call, email, fill the form, or book a meeting at your best convenience. We will be in touch within 2 hours, if not immediately.
              </motion.p>

              <div className="space-y-6">
                <motion.a 
                  href="mailto:info@marvelmedicalcommunications.com"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="group flex items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mr-6 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Send us an email.</h3>
                    <p className="text-slate-500 group-hover:text-emerald-600 transition-colors">info@marvelmedicalcommunications.com</p>
                  </div>
                </motion.a>
                
                <motion.a 
                  href="tel:+442081333251"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="group flex items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mr-6 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Let's do a quick call.</h3>
                    <p className="text-slate-500 group-hover:text-emerald-600 transition-colors">+44-20-8133-3251</p>
                  </div>
                </motion.a>

                <motion.a 
                  href="#"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="group flex items-center p-6 bg-white rounded-2xl border border-slate-200 hover:border-emerald-300 hover:shadow-lg hover:shadow-emerald-600/5 transition-all duration-300"
                >
                  <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mr-6 group-hover:scale-110 transition-transform">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 mb-1">Let's have a video meeting.</h3>
                    <p className="text-slate-500 group-hover:text-emerald-600 transition-colors font-medium">Book Call &rarr;</p>
                  </div>
                </motion.a>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Final FAQ Accordion */}
      <div className="bg-white border-t border-slate-200">
        <FAQ />
      </div>
    </div>
  );
}
