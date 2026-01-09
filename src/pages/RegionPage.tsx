import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { regions } from '../data/regions';
import Carousel from '../components/Carousel';
import MapModal from '../components/MapModal';
import Footer from '../components/Footer';

const RegionPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const region = regions.find((r) => r.id === id);

    // State for Likes (Persisted in LocalStorage)
    const [likes, setLikes] = useState<Record<string, number>>(() => {
        const savedLikes = localStorage.getItem('excursion_likes');
        return savedLikes ? JSON.parse(savedLikes) : {};
    });

    // State for Video Modal
    const [videoUrl, setVideoUrl] = useState<string | null>(null);

    // State for Map Modal
    const [mapLocation, setMapLocation] = useState<{ name: string; coordinates: { lat: number; lng: number } } | null>(null);

    const handleLike = (destinationId: string) => {
        setLikes(prev => {
            const newLikes = {
                ...prev,
                [destinationId]: (prev[destinationId] || 0) + 1
            };
            localStorage.setItem('excursion_likes', JSON.stringify(newLikes));
            return newLikes;
        });
    };

    const handleWatchVideo = (gallery: any[]) => {
        const videoItem = gallery.find(item => item.type === 'video');
        if (videoItem) {
            setVideoUrl(videoItem.url);
        } else {
            alert("No video content currently available for this site.");
        }
    };

    const handleViewMap = (name: string, coordinates: { lat: number; lng: number }) => {
        setMapLocation({ name, coordinates });
    };

    if (!region) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
                <h2 className="text-3xl font-bold text-gray-800 mb-4">Region not found</h2>
                <Link to="/" className="text-indigo-600 hover:text-indigo-500 text-lg font-medium hover:underline">
                    &larr; Return Home
                </Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            {/* Hero Header */}
            <div className="relative h-[50vh] min-h-[400px]">
                <div className="absolute inset-0">
                    <img
                        src={region.imageUrl}
                        alt={region.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent"></div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12 lg:p-16">
                    <div className="max-w-7xl mx-auto">
                        <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors backdrop-blur-sm bg-white/10 px-4 py-2 rounded-full text-sm font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Home
                        </Link>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
                            {region.name}
                        </h1>
                        <p className="text-xl text-gray-200 max-w-3xl leading-relaxed font-light">
                            {region.description}
                        </p>
                    </div>
                </div>
            </div>

            {/* Destinations Section */}
            <div className="py-20 px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12">
                        <h2 className="text-3xl font-bold text-gray-900 mb-10 border-l-4 border-indigo-600 pl-4">
                            Detailed Itinerary & Destinations
                        </h2>

                        <div className="grid grid-cols-1 gap-16">
                            {region.destinations.map((destination, index) => (
                                <div key={destination.id} className={`flex flex-col md:flex-row gap-10 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className="w-full md:w-1/2 h-[500px] rounded-2xl overflow-hidden shadow-lg group relative">
                                        <Carousel items={destination.gallery} />
                                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-gray-900 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-sm z-20 pointer-events-none">
                                            {destination.type}
                                        </div>
                                    </div>
                                    <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6">
                                        <div className="flex items-center space-x-2 text-indigo-600 text-sm font-semibold uppercase tracking-wide">
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                            </svg>
                                            <span>{destination.location}</span>
                                        </div>

                                        <div>
                                            <h3 className="text-4xl font-bold text-gray-900 leading-tight mb-2">
                                                {destination.name}
                                            </h3>
                                            <p className="text-lg text-gray-600 leading-relaxed">
                                                {destination.description}
                                            </p>
                                        </div>

                                        {/* Action Buttons */}
                                        <div className="flex flex-wrap gap-4">
                                            <button
                                                onClick={() => handleLike(destination.id)}
                                                className="flex items-center space-x-2 px-6 py-3 rounded-full bg-pink-50 text-pink-600 hover:bg-pink-100 transition-colors font-medium group"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 transform group-active:scale-125 transition-transform" fill={likes[destination.id] ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                                </svg>
                                                <span>{likes[destination.id]} Loves</span>
                                            </button>

                                            <button
                                                onClick={() => handleWatchVideo(destination.gallery)}
                                                className="flex items-center space-x-2 px-6 py-3 rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100 transition-colors font-medium"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                </svg>
                                                <span>Watch Video</span>
                                            </button>

                                            <button
                                                onClick={() => handleViewMap(destination.name, destination.coordinates)}
                                                className="flex items-center space-x-2 px-6 py-3 rounded-full bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors font-medium"
                                            >
                                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                                </svg>
                                                <span>View on Map</span>
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
                                            <div className="bg-gray-50 p-4 rounded-xl">
                                                <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Travel Time from Ho</span>
                                                <span className="text-gray-800 font-bold text-lg">{destination.travelTime}</span>
                                            </div>
                                            <div className="bg-gray-50 p-4 rounded-xl">
                                                <span className="block text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Distance</span>
                                                <span className="text-gray-800 font-bold text-lg">{destination.distance}</span>
                                            </div>
                                        </div>

                                        <div className="bg-indigo-50 p-5 rounded-xl border border-indigo-100">
                                            <span className="block text-xs text-indigo-500 font-bold uppercase tracking-wider mb-2">Experiences</span>
                                            <p className="text-indigo-900 font-medium leading-relaxed">
                                                {destination.experiences}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal */}
            {videoUrl && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm" onClick={() => setVideoUrl(null)}>
                    <div className="relative w-full max-w-4xl bg-black rounded-lg overflow-hidden shadow-2xl aspect-video" onClick={e => e.stopPropagation()}>
                        <button
                            className="absolute top-4 right-4 text-white/50 hover:text-white z-10 p-2"
                            onClick={() => setVideoUrl(null)}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        {videoUrl && (videoUrl.includes('youtube.com') || videoUrl.includes('youtu.be')) ? (
                            <iframe
                                src={videoUrl}
                                className="w-full h-full"
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <video
                                src={videoUrl || ''}
                                className="w-full h-full"
                                controls
                                autoPlay
                            ></video>
                        )}
                    </div>
                </div>
            )}

            {/* Map Modal */}
            <MapModal
                isOpen={!!mapLocation}
                onClose={() => setMapLocation(null)}
                location={mapLocation}
            />

            {/* Footer */}
            <Footer />
        </div>
    );
};

export default RegionPage;
