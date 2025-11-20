import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';
import Button from '../components/ui/Button';
import { Link } from 'react-router-dom';

const Services = () => {
    const services = [
        {
            title: "List Reactivation",
            description: "We analyze your email list to identify inactive subscribers who are still potential customers. Our reactivation campaigns are designed to re-engage these users without annoying your active base.",
            features: ["Segment Analysis", "Re-engagement Workflows", "Deliverability Optimization"]
        },
        {
            title: "Partner Product Launches",
            description: "Leverage our network of high-quality products to monetize your underserved segments. We match the right offers to the right people.",
            features: ["Offer Matching", "Campaign Copywriting", "Performance Tracking"]
        },
        {
            title: "Revenue Optimization",
            description: "Continuous testing and optimization of campaign elements to maximize revenue per subscriber.",
            features: ["A/B Testing", "Funnel Optimization", "Detailed Reporting"]
        }
    ];

    return (
        <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h1>
                <p className="text-xl text-slate-600">
                    Comprehensive solutions to unlock the full potential of your audience.
                </p>
            </div>

            <div className="grid gap-12">
                {services.map((service, index) => (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className={`flex flex-col md:flex-row gap-8 items-center ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}
                    >
                        <div className="flex-1">
                            <div className="bg-indigo-50 rounded-2xl p-8 h-64 flex items-center justify-center">
                                <span className="text-indigo-200 text-6xl font-bold">0{index + 1}</span>
                            </div>
                        </div>
                        <div className="flex-1 space-y-4">
                            <h2 className="text-3xl font-bold text-slate-900">{service.title}</h2>
                            <p className="text-lg text-slate-600">{service.description}</p>
                            <ul className="space-y-2">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-slate-700">
                                        <CheckCircle className="h-5 w-5 text-indigo-600 mr-2" />
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-20 text-center bg-slate-900 rounded-3xl p-12 text-white">
                <h2 className="text-3xl font-bold mb-4">Ready to maximize your revenue?</h2>
                <p className="text-indigo-200 mb-8 max-w-2xl mx-auto">
                    Let's discuss how we can help you get more value from your existing assets.
                </p>
                <Link to="/contact">
                    <Button variant="primary" className="bg-white text-indigo-900 hover:bg-indigo-50">
                        Get in Touch
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default Services;
