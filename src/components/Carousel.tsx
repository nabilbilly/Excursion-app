import React, { useState } from 'react';
import type { GalleryItem } from '../data/regions';

interface CarouselProps {
    items: GalleryItem[];
}

const Carousel: React.FC<CarouselProps> = ({ items }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const prevSlide = () => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? items.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    };

    const nextSlide = () => {
        const isLastSlide = currentIndex === items.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    };

    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    };

    if (!items || items.length === 0) {
        return <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-400">No Media Available</div>
    }

    return (
        <div className="max-w-[1400px] h-full w-full relative group">
            {/* Main Media Display */}
            <div className="w-full h-full rounded-2xl bg-gray-900 duration-500 relative overflow-hidden">
                {items[currentIndex].type === 'video' ? (
                    (items[currentIndex].url.includes('youtube.com') || items[currentIndex].url.includes('youtu.be')) ? (
                        <iframe
                            src={items[currentIndex].url}
                            className="w-full h-full object-cover pointer-events-none"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <video
                            src={items[currentIndex].url}
                            className="w-full h-full object-cover"
                            controls
                        />
                    )
                ) : (
                    <img
                        src={items[currentIndex].url}
                        alt={items[currentIndex].caption || 'Slide'}
                        className="w-full h-full object-cover transition-opacity duration-500 ease-in-out"
                    />
                )}

                {/* Caption Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white text-lg font-semibold tracking-wide opacity-100 transition-opacity">
                    {items[currentIndex].caption}
                </div>
            </div>

            {/* Left Arrow */}
            <div className="absolute top-[50%] -translate-x-0 translate-y-[-50%] left-5 text-2xl rounded-full p-2 bg-black/20 hover:bg-black/50 text-white cursor-pointer transition-colors backdrop-blur-sm z-10" onClick={prevSlide}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </div>

            {/* Right Arrow */}
            <div className="absolute top-[50%] -translate-x-0 translate-y-[-50%] right-5 text-2xl rounded-full p-2 bg-black/20 hover:bg-black/50 text-white cursor-pointer transition-colors backdrop-blur-sm z-10" onClick={nextSlide}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </div>

            {/* Dots Indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
                {items.map((_, slideIndex) => (
                    <div
                        key={slideIndex}
                        onClick={() => goToSlide(slideIndex)}
                        className={`cursor-pointer w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'}`}
                    ></div>
                ))}
            </div>
        </div>
    );
};

export default Carousel;
