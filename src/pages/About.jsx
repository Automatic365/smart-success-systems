import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1 className="text-4xl font-bold text-slate-900 mb-6">About Smart Success Systems</h1>
                    <div className="space-y-4 text-lg text-slate-600">
                        <p>
                            At Smart Success Systems, we believe that no potential should go untapped. Founded with a mission to help businesses maximize their existing assets, we specialize in turning overlooked opportunities into significant revenue streams.
                        </p>
                        <p>
                            Our expertise lies in identifying the hidden value within your email lists and customer databases. We don't just run campaigns; we build strategic partnerships that benefit everyone involved—you, your partners, and most importantly, your customers.
                        </p>
                        <p>
                            We pride ourselves on a data-driven approach, transparency, and a relentless focus on results. When you partner with us, you're not just getting a service provider; you're getting a dedicated team committed to your growth.
                        </p>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="relative"
                >
                    <div className="aspect-square rounded-2xl bg-slate-100 overflow-hidden relative z-10">
                        {/* Placeholder for team or office image */}
                        <div className="absolute inset-0 flex items-center justify-center text-slate-400">
                            About Us Image
                        </div>
                    </div>
                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-indigo-100 rounded-full -z-0"></div>
                    <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-50 rounded-full -z-0"></div>
                </motion.div>
            </div>
        </div>
    );
};

export default About;
