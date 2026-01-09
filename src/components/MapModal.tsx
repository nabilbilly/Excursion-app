import React from 'react';

interface MapModalProps {
    isOpen: boolean;
    onClose: () => void;
    location: {
        name: string;
        coordinates: {
            lat: number;
            lng: number;
        };
    } | null;
}

const MapModal: React.FC<MapModalProps> = ({ isOpen, onClose, location }) => {
    if (!isOpen || !location) return null;

    // Google Maps Embed Query
    // t=h for hybrid (satellite + labels), z=15 for zoom level
    const mapUrl = `https://maps.google.com/maps?q=${location.coordinates.lat},${location.coordinates.lng}&t=h&z=15&ie=UTF8&iwloc=&output=embed`;

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={onClose}>
            <div
                className="relative w-full max-w-5xl bg-white rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[80vh] md:h-[600px] animate-in zoom-in-95 duration-300"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="bg-gray-900 px-6 py-4 flex items-center justify-between border-b border-gray-800">
                    <div className="flex items-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-indigo-400" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                        </svg>
                        <h3 className="text-xl font-bold text-white tracking-wide">
                            Live Location: <span className="text-indigo-400">{location.name}</span>
                        </h3>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Map Area */}
                <div className="flex-1 w-full h-full bg-gray-100 relative">
                    <iframe
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        loading="lazy"
                        allowFullScreen
                        referrerPolicy="no-referrer-when-downgrade"
                        src={mapUrl}
                        title={`Map of ${location.name}`}
                    ></iframe>

                    {/* Overlay Tip */}
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur px-4 py-2 rounded-lg text-xs font-medium text-gray-600 shadow-sm pointer-events-none">
                        Lat: {location.coordinates.lat.toFixed(4)}, Lng: {location.coordinates.lng.toFixed(4)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapModal;
