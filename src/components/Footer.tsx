import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h2 className="text-2xl font-bold text-white mb-6 tracking-tight">HO PIWC Excursion</h2>

                <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 text-sm font-medium">
                    <Link to="/" className="hover:text-white transition-colors duration-200">
                        Home
                    </Link>
                    <Link to="/committee" className="hover:text-white transition-colors duration-200">
                        Planning Committee
                    </Link>
                    <span className="opacity-50 cursor-not-allowed">Itinerary</span>
                    <span className="opacity-50 cursor-not-allowed">Contact</span>
                </div>

                <div className="w-24 h-px bg-slate-800 mx-auto mb-8"></div>

                <p className="text-sm opacity-60">
                    &copy; {new Date().getFullYear()} HO PIWC. Prepared for the Excursion Planning Committee.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
