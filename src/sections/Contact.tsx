import React, { useState } from 'react';
import SectionWrapper from '@/layouts/SectionWrapper';
import { Mail, Linkedin, Github, Send, CheckCircle, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { submitContactForm } from '@/services/contactService';
import { isValidEmail, isNotEmpty, hasMinLength } from '@/utils/validators';
import { SITE_CONFIG } from '@/data/constants';

type FormState = 'idle' | 'sending' | 'success' | 'error';

interface FormErrors {
    name?: string;
    email?: string;
    message?: string;
}

const Contact: React.FC = () => {
    const [formState, setFormState] = useState<FormState>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});

    const validateForm = (): boolean => {
        const newErrors: FormErrors = {};

        if (!isNotEmpty(formData.name)) {
            newErrors.name = 'Name is required';
        }

        if (!isNotEmpty(formData.email)) {
            newErrors.email = 'Email is required';
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }

        if (!isNotEmpty(formData.message)) {
            newErrors.message = 'Message is required';
        } else if (!hasMinLength(formData.message, 10)) {
            newErrors.message = 'Message must be at least 10 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!validateForm()) return;

        setFormState('sending');

        try {
            const result = await submitContactForm(formData);

            if (result.success) {
                setFormState('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setFormState('idle'), 5000);
            } else {
                setFormState('error');
                setTimeout(() => setFormState('idle'), 3000);
            }
        } catch {
            setFormState('error');
            setTimeout(() => setFormState('idle'), 3000);
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { id, value } = e.target;
        setFormData((prev) => ({ ...prev, [id]: value }));
        // Clear error on change
        if (errors[id as keyof FormErrors]) {
            setErrors((prev) => ({ ...prev, [id]: undefined }));
        }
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
                        I'm currently looking for internships and full-time opportunities in
                        distributed systems and product engineering. If you have an
                        interesting problem to solve, I'd love to hear about it.
                    </p>

                    <div className="space-y-4">
                        <a
                            href={`mailto:${SITE_CONFIG.email}`}
                            className="flex items-center gap-4 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 hover-target"
                        >
                            <Mail className="text-black dark:text-white" />
                            <span>{SITE_CONFIG.email}</span>
                        </a>
                        <div className="flex gap-4">
                            <a
                                href="https://linkedin.com/in/rkl"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-colors text-neutral-600 dark:text-neutral-300 hover-target"
                            >
                                <Linkedin size={20} />
                                LinkedIn
                            </a>
                            <a
                                href="https://github.com/rkl"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 flex items-center justify-center gap-2 p-4 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-black dark:hover:border-white transition-colors text-neutral-600 dark:text-neutral-300 hover-target"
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
                        <label
                            htmlFor="name"
                            className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={formData.name}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-black border ${errors.name
                                    ? 'border-red-500'
                                    : 'border-neutral-200 dark:border-neutral-800'
                                } focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white outline-none transition-all dark:text-white`}
                            placeholder="Your Name"
                        />
                        {errors.name && (
                            <p className="text-xs text-red-500">{errors.name}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-black border ${errors.email
                                    ? 'border-red-500'
                                    : 'border-neutral-200 dark:border-neutral-800'
                                } focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white outline-none transition-all dark:text-white`}
                            placeholder="you@company.com"
                        />
                        {errors.email && (
                            <p className="text-xs text-red-500">{errors.email}</p>
                        )}
                    </div>

                    <div className="space-y-2">
                        <label
                            htmlFor="message"
                            className="text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                            Message
                        </label>
                        <textarea
                            id="message"
                            value={formData.message}
                            onChange={handleChange}
                            rows={4}
                            className={`w-full px-4 py-3 rounded-lg bg-neutral-50 dark:bg-black border ${errors.message
                                    ? 'border-red-500'
                                    : 'border-neutral-200 dark:border-neutral-800'
                                } focus:border-black dark:focus:border-white focus:ring-1 focus:ring-black dark:focus:ring-white outline-none transition-all dark:text-white resize-none`}
                            placeholder="Hi, I'd like to discuss..."
                        />
                        {errors.message && (
                            <p className="text-xs text-red-500">{errors.message}</p>
                        )}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.button
                            key={formState}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            type="submit"
                            disabled={formState !== 'idle'}
                            className={`w-full py-4 px-6 rounded-lg font-medium text-white dark:text-black transition-all flex items-center justify-center gap-2 hover-target ${formState === 'success'
                                    ? 'bg-green-600 dark:bg-green-400'
                                    : formState === 'error'
                                        ? 'bg-red-600 dark:bg-red-400'
                                        : 'bg-black dark:bg-white hover:bg-neutral-800 dark:hover:bg-neutral-100'
                                } ${formState !== 'idle' && 'cursor-not-allowed'}`}
                        >
                            {formState === 'idle' && (
                                <>
                                    Send Message
                                    <Send size={18} />
                                </>
                            )}
                            {formState === 'sending' && (
                                <>
                                    <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                    Sending...
                                </>
                            )}
                            {formState === 'success' && (
                                <>
                                    <CheckCircle size={18} />
                                    Message Sent!
                                </>
                            )}
                            {formState === 'error' && (
                                <>
                                    <AlertCircle size={18} />
                                    Failed to send
                                </>
                            )}
                        </motion.button>
                    </AnimatePresence>
                </motion.form>
            </div>
        </SectionWrapper>
    );
};

export default Contact;
