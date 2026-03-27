import React, { useState } from 'react';
import SectionWrapper from '../components/SectionWrapper';
import { Mail, Linkedin, Github, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('sending');
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => setFormState('idle'), 3000);
    }, 1500);
  };

  return (
    <SectionWrapper id="contact" title="Get In Touch" subtitle="Contact">
      <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-black dark:text-white mb-6">
            Let's build something remarkable.
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 mb-8 leading-relaxed">
            I'm currently looking for internships and full-time opportunities in distributed systems and product engineering. 
            If you have an interesting problem to solve, I'd love to hear about it.
          </p>

          <div className="space-y-4">
            <a
              href="mailto:alex@example.com"
              className="flex items-center gap-4 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800"
            >
              <Mail className="text-black dark:text-white" />
              <span>alex.sterling@example.com</span>
            </a>
            <div className="flex gap-4">
              <a
                href="#"
                className="flex-1 flex items-center justify-center gap-2 p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-colors text-neutral-600 dark:text-neutral-300"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="#"
                className="flex-1 flex items-center justify-center gap-2 p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-colors text-neutral-600 dark:text-neutral-300"
              >
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-4 bg-white dark:bg-neutral-900 p-8 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-sm"
        >
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Name</label>
            <input
              type="text"
              id="name"
              required
              className="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white outline-none transition-all dark:text-white"
              placeholder="Jane Doe"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Email</label>
            <input
              type="email"
              id="email"
              required
              className="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white outline-none transition-all dark:text-white"
              placeholder="jane@company.com"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-neutral-700 dark:text-neutral-300">Message</label>
            <textarea
              id="message"
              required
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-black border border-neutral-200 dark:border-neutral-800 focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white outline-none transition-all dark:text-white resize-none"
              placeholder="Hi Alex, I'd like to discuss..."
            />
          </div>

          <button
            type="submit"
            disabled={formState !== 'idle'}
            className={`w-full py-4 px-6 rounded-lg font-medium text-white dark:text-black transition-all flex items-center justify-center gap-2 ${
              formState === 'success' 
                ? 'bg-neutral-700 dark:bg-neutral-200' 
                : 'bg-black dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-100'
            }`}
          >
            {formState === 'idle' && (
              <>
                Send Message
                <Send size={18} />
              </>
            )}
            {formState === 'sending' && 'Sending...'}
            {formState === 'success' && 'Message Sent!'}
          </button>
        </motion.form>
      </div>
    </SectionWrapper>
  );
};

export default Contact;