import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Users, BarChart } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const Home = () => {
    return (
        <div className="space-y-20 pb-20">
            {/* Hero Section */}
            <section className="relative bg-slate-50 py-20 lg:py-32 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="text-4xl md:text-6xl font-bold text-slate-900 tracking-tight mb-6"
                        >
                            Recover Lost Revenue with <span className="text-indigo-600">Smart Partnerships</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                            className="text-xl text-slate-600 mb-10"
                        >
                            We specialize in running targeted campaigns on underserved segments of your list to unlock hidden value and drive growth.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="flex justify-center gap-4"
                        >
                            <Link to="/contact">
                                <Button size="lg">Get Started <ArrowRight className="ml-2 h-5 w-5" /></Button>
                            </Link>
                            <Link to="/services">
                                <Button variant="outline" size="lg">Learn More</Button>
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* Decorative background elements */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-0">
                    <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-indigo-100 blur-3xl opacity-50"></div>
                    <div className="absolute top-40 -left-20 w-72 h-72 rounded-full bg-blue-100 blur-3xl opacity-50"></div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <TrendingUp className="h-8 w-8 text-indigo-600" />,
                            title: "Revenue Recovery",
                            description: "Identify and activate dormant segments of your customer base."
                        },
                        {
                            icon: <Users className="h-8 w-8 text-indigo-600" />,
                            title: "Targeted Campaigns",
                            description: "Precision-crafted messaging that resonates with specific audience subsets."
                        },
                        {
                            icon: <BarChart className="h-8 w-8 text-indigo-600" />,
                            title: "Performance Analytics",
                            description: "Transparent reporting on campaign performance and ROI."
                        }
                    ].map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="p-8 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                        >
                            <div className="mb-4 bg-indigo-50 w-16 h-16 rounded-lg flex items-center justify-center">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                            <p className="text-slate-600">{feature.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
