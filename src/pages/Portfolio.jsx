import React from 'react';
import { motion } from 'framer-motion';

const Portfolio = () => {
    const caseStudies = [
        {
            client: "TechGrowth SaaS",
            result: "+$45k Revenue",
            description: "Recovered lost revenue from a 50k inactive user segment through a targeted re-engagement campaign.",
            tags: ["SaaS", "Re-engagement", "Email Marketing"]
        },
        {
            client: "HealthPlus E-com",
            result: "22% Conversion",
            description: "Achieved a 22% conversion rate on a partner offer sent to a non-buyer segment.",
            tags: ["E-commerce", "Partnerships", "High Conversion"]
        },
        {
            client: "FinLearn Academy",
            result: "3.5x ROI",
            description: "Generated 3.5x ROI on a cold traffic campaign for a high-ticket course offer.",
            tags: ["Education", "Cold Traffic", "ROI"]
        }
    ];

    return (
        <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Success Stories</h1>
                <p className="text-xl text-slate-600">
                    Real results we've achieved for our partners.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {caseStudies.map((study, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="h-48 bg-slate-100 flex items-center justify-center">
                            <span className="text-slate-400 font-medium">Case Study Image</span>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-lg font-bold text-slate-900">{study.client}</h3>
                                <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded-full">
                                    {study.result}
                                </span>
                            </div>
                            <p className="text-slate-600 mb-4 text-sm">
                                {study.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {study.tags.map((tag, idx) => (
                                    <span key={idx} className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Portfolio;
