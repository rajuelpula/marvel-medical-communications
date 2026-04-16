import { motion } from 'motion/react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../ui/accordion";
import { buttonVariants } from '../ui/button';
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "Do you offer weekend availability for urgent projects?",
    answer: "Yes, we understand that the healthcare and life sciences sectors often operate on tight deadlines. We offer weekend availability for urgent projects upon request, subject to an expedited service fee."
  },
  {
    question: "What are your standard lead times?",
    answer: "Our standard lead time for a typical presentation (15-20 slides) is 3-5 business days. However, we also offer a 24-hour express delivery option for critical deadlines."
  },
  {
    question: "Do you help with content refinement or just design?",
    answer: "While our primary focus is on visual design and data visualization, our team includes project managers with life science backgrounds who can assist with structural refinement, flow, and ensuring your scientific message is communicated clearly."
  },
  {
    question: "What languages do you support?",
    answer: "Our multilingual in-house team fully supports projects in English (EN), German (DE), French (FR), and Spanish (ES). We can ensure accurate typesetting and layout adjustments for these languages."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept secure online payments via Stripe (Credit Card, Apple Pay, Google Pay) as well as traditional Bank Transfers (Wire Transfer/SEPA). Payment terms are typically outlined in your custom quote."
  },
  {
    question: "Do you require advance payment?",
    answer: "For new clients, we typically request a 50% deposit before commencing work. For established clients with ongoing relationships, we can set up monthly billing or custom payment schedules."
  },
  {
    question: "How does invoicing work?",
    answer: "Invoices are sent electronically upon project completion (or according to agreed milestones) with standard 30-day payment terms, unless otherwise specified in your contract."
  }
];

export default function FAQ() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Frequently Asked Questions</h2>
          <p className="text-lg text-slate-600">
            Everything you need to know about working with Marvel Medical Communications.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="w-full bg-white rounded-2xl p-6 shadow-sm border border-slate-200 mb-8">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b-slate-100 last:border-0">
                <AccordionTrigger className="text-left font-semibold text-lg text-slate-900 hover:text-emerald-600 transition-colors py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 leading-relaxed pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="bg-emerald-50 rounded-2xl p-8 text-center border border-emerald-100">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Still have questions?</h3>
            <p className="text-slate-600 mb-6">We're here to help. Contact our team for more information.</p>
            <Link 
              to="/contact"
              className={buttonVariants({ 
                className: "rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-8" 
              })}
            >
              Contact Us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
