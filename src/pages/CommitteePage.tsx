import React from 'react';
import { Link } from 'react-router-dom';
import Footer from '../components/Footer';

// Mock Data for Committee Members
const committeeMembers = [
    { id: 1, name: 'John Doe', role: 'Youth Leader', image: 'https://ui-avatars.com/api/?name=John+Doe&background=6366f1&color=fff&size=200' },
    { id: 2, name: 'Jane Smith', role: 'Assistant Youth Leader', image: 'https://ui-avatars.com/api/?name=Jane+Smith&background=ec4899&color=fff&size=200' },
    { id: 3, name: 'Michael Brown', role: 'Chairman', image: 'https://ui-avatars.com/api/?name=Michael+Brown&background=14b8a6&color=fff&size=200' },
    { id: 4, name: 'Sarah Davis', role: 'Chairwoman', image: 'https://ui-avatars.com/api/?name=Sarah+Davis&background=f97316&color=fff&size=200' },
    { id: 5, name: 'David Wilson', role: 'Secretary', image: 'https://ui-avatars.com/api/?name=David+Wilson&background=8b5cf6&color=fff&size=200' },
    { id: 6, name: 'Emily Taylor', role: 'Financial Chair', image: 'https://ui-avatars.com/api/?name=Emily+Taylor&background=ef4444&color=fff&size=200' },
    { id: 7, name: 'James Anderson', role: 'Coordinator', image: 'https://ui-avatars.com/api/?name=James+Anderson&background=3b82f6&color=fff&size=200' },
    { id: 8, name: 'Jessica Thomas', role: 'Organizer', image: 'https://ui-avatars.com/api/?name=Jessica+Thomas&background=22c55e&color=fff&size=200' },
    { id: 9, name: 'Daniel Martinez', role: 'Publicity Chair', image: 'https://ui-avatars.com/api/?name=Daniel+Martinez&background=eab308&color=fff&size=200' },
    { id: 10, name: 'Sophia White', role: 'Publicity Assistant', image: 'https://ui-avatars.com/api/?name=Sophia+White&background=64748b&color=fff&size=200' },
];

const CommitteePage: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
            {/* Header */}
            <div className="bg-indigo-900 py-12 px-4 sm:px-6 lg:px-8 text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="relative z-10">
                    <Link to="/" className="inline-flex items-center text-indigo-200 hover:text-white mb-6 transition-colors font-medium">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                        </svg>
                        Back to Home
                    </Link>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
                        Planning Committee
                    </h1>
                    <p className="text-xl text-indigo-200 max-w-2xl mx-auto font-light">
                        Meet the dedicated team working behind the scenes to make this excursion memorable.
                    </p>
                </div>
            </div>

            {/* Grid Section */}
            <div className="flex-grow py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {committeeMembers.map((member) => (
                            <div key={member.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow duration-300 p-6 flex flex-col items-center text-center border border-gray-100 group">
                                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-indigo-50 mb-4 group-hover:scale-105 transition-transform duration-300">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-1">
                                    {member.name}
                                </h3>
                                <div className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold tracking-wide uppercase">
                                    {member.role}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default CommitteePage;
