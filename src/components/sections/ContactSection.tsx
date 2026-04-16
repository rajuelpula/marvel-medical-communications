import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Mail, Phone, Calendar } from 'lucide-react';

export default function ContactSection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl mb-6">Let's Discuss Your Next Project</h2>
            <p className="text-xl text-slate-600 mb-12">
              Book a free consultation to discuss your presentation needs. Our team of medical design experts is ready to help.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mr-6">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Email Us</h3>
                  <a href="mailto:info@marvelmedicalcommunications.com" className="text-slate-600 hover:text-emerald-600 transition-colors">info@marvelmedicalcommunications.com</a>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mr-6">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Call Us</h3>
                  <a href="tel:+442081333251" className="text-slate-600 hover:text-emerald-600 transition-colors">+44-20-8133-3251</a>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 mr-6">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Schedule a Meeting</h3>
                  <a href="#" className="text-emerald-600 font-medium hover:underline">Book Call directly via Calendly &rarr;</a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-slate-50 rounded-3xl p-8 md:p-10 shadow-sm border border-slate-200"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-slate-700">First Name</Label>
                  <Input id="firstName" placeholder="John" className="bg-white border-slate-200 focus-visible:ring-emerald-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-slate-700">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" className="bg-white border-slate-200 focus-visible:ring-emerald-500" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="company" className="text-slate-700">Company</Label>
                <Input id="company" placeholder="PharmaCorp Inc." className="bg-white border-slate-200 focus-visible:ring-emerald-500" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-slate-700">Email</Label>
                  <Input id="email" type="email" placeholder="john@example.com" className="bg-white border-slate-200 focus-visible:ring-emerald-500" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-slate-700">Phone no</Label>
                  <Input id="phone" type="tel" placeholder="+44 20 8133 3251" className="bg-white border-slate-200 focus-visible:ring-emerald-500" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-slate-700">Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="Tell us about your project, timeline, and specific needs..." 
                  className="min-h-[150px] bg-white border-slate-200 focus-visible:ring-emerald-500" 
                />
              </div>

              <div className="flex items-start space-x-3">
                <input 
                  type="checkbox" 
                  id="terms" 
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                <Label htmlFor="terms" className="text-sm text-slate-600 font-normal leading-relaxed">
                  I agree to the <a href="/terms" className="text-emerald-600 hover:underline">Terms of Service</a> and <a href="/privacy" className="text-emerald-600 hover:underline">Privacy Policy</a>, and consent to being contacted regarding my inquiry.
                </Label>
              </div>

              <Button type="submit" className="w-full h-14 text-base rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20">
                Send Message
              </Button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
