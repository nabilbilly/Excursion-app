import React from 'react';
import { Link } from 'react-router-dom';
import { regions } from '../data/regions';
import Footer from '../components/Footer';
import ghanaLandscape from '../assets/cover-image/ghana landscape.jpeg';

const Home: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            {/* Hero Section */}
            <div className="relative h-[650px] flex items-center justify-center overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                    <img
                        src={ghanaLandscape}
                        alt="Ghana Landscape"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                    <span className="inline-block py-1 px-4 rounded-full bg-indigo-500/30 border border-indigo-400/50 text-indigo-100 text-sm font-semibold mb-6 backdrop-blur-sm tracking-wide">
                        WELCOME PLANNING COMMITTEE
                    </span>
                    <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                        HO PIWC <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Excursion Planning</span>
                    </h1>
                    <p className="mt-4 text-xl text-gray-200 max-w-3xl mx-auto font-light leading-relaxed">
                        Review, plan, and visualize our upcoming church excursion.
                    </p>
                    <div className="mt-10 animate-bounce">
                        <a href="#introduction" className="text-white/80 hover:text-white transition-colors">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Introduction & Purpose Section */}
            <section id="introduction" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Journey Awaits</h2>
                    <p className="text-xl text-gray-700 leading-relaxed mb-8">
                        Welcome to the official <strong>HO PIWC Excursion App</strong>. This platform is designed to present four selected regions of Ghana —
                        <span className="text-indigo-600 font-semibold"> Central, Volta, Greater Accra, and Eastern</span> —
                        along with carefully chosen tourist sites in each region.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
                        Our goal is to help members <strong>review, plan, and visualize</strong> the excursion, understand the historical, cultural, and natural significance of each location, and anticipate the experiences offered.
                        From historic castles to serene waterfalls, we have curated a list of destinations for a memorable church excursion.
                    </p>
                </div>
            </section>

            {/* Regions Overview */}
            <div id="regions" className="flex-grow py-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">
                            Explore Selected Regions
                        </h2>
                        <div className="w-24 h-1 bg-indigo-600 mx-auto rounded-full"></div>
                        <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
                            Discover why each region was selected and what to expect.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
                        {regions.map((region) => (
                            <Link
                                to={`/region/${region.id}`}
                                key={region.id}
                                className="group relative flex flex-col bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 transform hover:-translate-y-2 h-full"
                            >
                                <div className="h-64 w-full overflow-hidden relative">
                                    <img
                                        src={region.imageUrl}
                                        alt={region.name}
                                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                                    <div className="absolute bottom-4 left-4 right-4">
                                        <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-yellow-400 transition-colors">
                                            {region.name}
                                        </h3>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <p className="text-gray-600 leading-relaxed mb-6 flex-1 text-sm">
                                        {region.description}
                                    </p>
                                    <div className="flex items-center text-indigo-600 font-semibold group-hover:translate-x-2 transition-transform text-sm">
                                        View 3 Sites
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default Home;
