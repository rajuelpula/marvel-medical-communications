import { motion } from 'motion/react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "Marvel Medical Communications delivered an outstanding presentation that perfectly captured our complex technology. Their ability to translate dense data into clear visuals is remarkable.",
    author: "CSEM",
    role: "Research & Technology Organization"
  },
  {
    quote: "The team's ability to understand our scientific data and translate it into a compelling story is unmatched. They are true partners in our communication strategy.",
    author: "Christian Lindknud",
    role: "Senior Global Business Manager"
  },
  {
    quote: "Professional, fast, and highly accurate. They are our go-to agency for medical presentations. The quality of their work consistently exceeds our expectations.",
    author: "Johnson & Johnson (M. E.)",
    role: "Medical Affairs"
  },
  {
    quote: "Exceptional quality and a seamless process from start to finish. Marvel Medical Communications understands the nuances of the healthcare industry perfectly.",
    author: "Philippe Degreze",
    role: "Vice-président EIMEA"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">Customer Testimonials</h2>
          <p className="text-lg text-slate-600">
            Don't just take our word for it. Hear from the industry leaders who trust us with their most important presentations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-slate-50 rounded-3xl p-8 md:p-10 border border-slate-100 relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-emerald-100" />
              <div className="relative z-10">
                <p className="text-lg text-slate-700 leading-relaxed mb-8 italic">
                  "{testimonial.quote}"
                </p>
                <div>
                  <h4 className="text-base font-bold text-slate-900">{testimonial.author}</h4>
                  <p className="text-sm text-emerald-600 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
