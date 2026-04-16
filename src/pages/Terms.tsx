import { motion } from 'motion/react';
import ContactSection from '../components/sections/ContactSection';

export default function Terms() {
  return (
    <div className="flex flex-col w-full bg-slate-50">
      <section className="py-24 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-serif font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl mb-6"
          >
            Terms of Service
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-600 leading-relaxed"
          >
            Last Updated: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </motion.p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="prose prose-slate prose-lg max-w-none">
            <p>These Terms of Service constitute a legally binding agreement made between you and Marvel Medical Communications concerning your access to and use of our website and services.</p>
            
            <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">1. Agreement to Terms</h2>
            <p>By accessing the Site, you agree that you have read, understood, and agreed to be bound by all of these Terms of Service. If you do not agree with all of these Terms of Service, then you are expressly prohibited from using the Site and you must discontinue use immediately.</p>

            <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">2. Intellectual Property Rights</h2>
            <p>Unless otherwise indicated, the Site and our services are our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein are owned or controlled by us or licensed to us.</p>
            <p>The Content is provided on the Site "AS IS" for your information and personal use only. Except as expressly provided in these Terms of Service, no part of the Site and no Content may be copied, reproduced, aggregated, republished, uploaded, posted, publicly displayed, encoded, translated, transmitted, distributed, sold, licensed, or otherwise exploited for any commercial purpose whatsoever, without our express prior written permission.</p>

            <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">3. User Representations</h2>
            <p>By using the Site, you represent and warrant that: (1) all registration information you submit will be true, accurate, current, and complete; (2) you will maintain the accuracy of such information and promptly update such registration information as necessary; (3) you have the legal capacity and you agree to comply with these Terms of Service.</p>

            <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">4. Limitation of Liability</h2>
            <p>In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site, even if we have been advised of the possibility of such damages.</p>

            <h2 className="text-2xl font-bold text-slate-900 mt-12 mb-4">5. Contact Us</h2>
            <p>If you have any questions or concerns regarding these Terms, please contact us at:</p>
            <p className="mt-4 font-semibold text-emerald-600">info@marvelmedicalcommunications.com</p>
          </div>
        </div>
      </section>
      
      <ContactSection />
    </div>
  );
}
