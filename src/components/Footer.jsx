import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <h3 className="text-xl font-bold mb-4">Smart Success Systems</h3>
                        <p className="text-slate-400 max-w-md">
                            Helping partners recover lost revenue through targeted campaigns on underserved list segments.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/services" className="text-slate-400 hover:text-white transition-colors">Services</Link></li>
                            <li><Link to="/portfolio" className="text-slate-400 hover:text-white transition-colors">Portfolio</Link></li>
                            <li><Link to="/about" className="text-slate-400 hover:text-white transition-colors">About Us</Link></li>
                            <li><Link to="/contact" className="text-slate-400 hover:text-white transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-semibold mb-4">Contact</h4>
                        <ul className="space-y-2 text-slate-400">
                            <li>info@smartsuccess.com</li>
                            <li>(555) 123-4567</li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
                    © {new Date().getFullYear()} Smart Success Systems. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
