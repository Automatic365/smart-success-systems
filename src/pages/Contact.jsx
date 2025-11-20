import React from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Get in Touch</h1>
                <p className="text-xl text-slate-600">
                    Ready to start recovering revenue? Contact us today.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-slate-50 p-8 rounded-2xl"
                >
                    <h2 className="text-2xl font-bold text-slate-900 mb-6">Contact Information</h2>
                    <div className="space-y-6">
                        <div className="flex items-start">
                            <Mail className="h-6 w-6 text-indigo-600 mt-1 mr-4" />
                            <div>
                                <h3 className="font-medium text-slate-900">Email</h3>
                                <p className="text-slate-600">info@smartsuccess.com</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <Phone className="h-6 w-6 text-indigo-600 mt-1 mr-4" />
                            <div>
                                <h3 className="font-medium text-slate-900">Phone</h3>
                                <p className="text-slate-600">(555) 123-4567</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <MapPin className="h-6 w-6 text-indigo-600 mt-1 mr-4" />
                            <div>
                                <h3 className="font-medium text-slate-900">Office</h3>
                                <p className="text-slate-600">
                                    123 Business Ave, Suite 100<br />
                                    Tech City, TC 90210
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Contact Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <form className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="subject" className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
                            <input
                                type="text"
                                id="subject"
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                                placeholder="How can we help?"
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                                placeholder="Tell us about your needs..."
                            ></textarea>
                        </div>
                        <Button type="submit" className="w-full">Send Message</Button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
