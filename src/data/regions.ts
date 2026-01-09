
export interface GalleryItem {
    type: 'image' | 'video';
    url: string;
    caption?: string;
}

export interface Destination {
    id: string;
    name: string;
    type: string;
    location: string;
    description: string;
    travelTime: string;
    distance: string;
    experiences: string;
    coordinates: { lat: number; lng: number };
    gallery: GalleryItem[];
}

export interface Region {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    destinations: Destination[];
}

// 1. Map Destination IDs to Folder Names in src/assets
const folderMapping: Record<string, string> = {
    'cape-coast-elmina': 'ElminaCastle',
    'kakum': 'KakumNational',
    'fort-st-jago': 'Fort-st',
    'wli': 'WliWaterfalls',
    'afadjato': 'MountAfadjato',
    'akosombo': 'AkosomboDam',
    'accra-tour': 'KwameNkrumah',
    'legon-gardens': 'LegonBotanical',
    'shai-hills': 'ShaiHills',
    'aburi': 'AburiBotanical',
    'boti': 'BotiFalls',
    'umbrella-rock': 'UmbrellaRock',
    'bunso': 'BunsoEco',
};

// 2. Import all images from src/assets/ using Vite's glob import
const assetImages = import.meta.glob('../assets/*/*.{png,jpg,jpeg,svg,webp}', { eager: true, query: '?url', import: 'default' });
const assetVideos = import.meta.glob('../assets/*/*.{mp4,webm}', { eager: true, query: '?url', import: 'default' });
const coverImages = import.meta.glob('../assets/cover-image/*.{png,jpg,jpeg,svg,webp}', { eager: true, query: '?url', import: 'default' });

// Helper to find cover image
const getCoverImage = (regionId: string, defaultUrl: string): string => {
    // Map of Region ID to approximate filename part
    const coverMap: Record<string, string> = {
        'central': 'Central region',
        'greater-accra': 'Greater_accra',
        'volta': 'Volta region',
        'eastern': 'eastern-region'
    };

    const searchKey = coverMap[regionId];
    if (!searchKey) return defaultUrl;

    for (const path in coverImages) {
        if (path.toLowerCase().includes(searchKey.toLowerCase())) {
            return coverImages[path] as string;
        }
    }
    return defaultUrl;
};

// 3. Helper to get items for a specific folder
const getGalleryItems = (destinationId: string, defaultName: string): GalleryItem[] => {
    const folderName = folderMapping[destinationId];
    if (!folderName) return [];

    const items: GalleryItem[] = [];

    // Process Images
    for (const path in assetImages) {
        if (path.includes(`/assets/${folderName}/`)) {
            items.push({
                type: 'image',
                url: assetImages[path] as string,
                caption: defaultName
            });
        }
    }

    // Process Videos
    for (const path in assetVideos) {
        if (path.includes(`/assets/${folderName}/`)) {
            items.push({
                type: 'video',
                url: assetVideos[path] as string,
                caption: `${defaultName} Video`
            });
        }
    }

    return items;
};

// 4. Construct the regions data
const rawRegions: Region[] = [
    {
        id: 'central',
        name: 'Central Region',
        description: 'Home to historic castles and museums. Experience the rich history of the trans-Atlantic slave trade and the beauty of the rainforest.',
        imageUrl: 'https://images.unsplash.com/photo-1590458763539-756616035cba?auto=format&fit=crop&q=80', // Fallback
        destinations: [
            {
                id: 'cape-coast-elmina',
                name: 'Cape Coast Castle & Elmina Castle',
                type: 'Historical site / Castle',
                location: 'Cape Coast, Central Region',
                description: 'Former forts used during the trans-Atlantic slave trade, now museums.',
                travelTime: '5 – 6 hours',
                distance: '~300 km from Volta Region',
                experiences: 'Guided tours, historical education, reflection on Ghana’s history.',
                coordinates: { lat: 5.1063, lng: -1.2466 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/a5zrbVAarVY', caption: 'Tour of Cape Coast Castle' }
                ]
            },
            {
                id: 'kakum',
                name: 'Kakum National Park',
                type: 'National park / Rainforest',
                location: 'Near Cape Coast, Central Region',
                description: 'Tropical rainforest with canopy walk bridges.',
                travelTime: '5.5 – 6.5 hours',
                distance: '~310 km from Volta Region',
                experiences: 'Canopy walk, wildlife viewing, nature exploration, team activities.',
                coordinates: { lat: 5.3488, lng: -1.3811 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/xWdGtTyvWO8', caption: 'Canopy Walk Experience' }
                ]
            },
            {
                id: 'fort-st-jago',
                name: 'Fort St. Jago (Fort Coenraadsburg)',
                type: 'Historical / Cultural / Scenic',
                location: 'Elmina, Central Region',
                description: 'Historic hilltop fort overlooking Elmina Castle and the Atlantic Ocean. Offers breathtaking panoramic views.',
                travelTime: '5.5 – 6 hours',
                distance: '~285 km from Volta Region',
                experiences: 'Guided historical tours, colonial military strategy, scenic hilltop views, photography.',
                coordinates: { lat: 5.0848, lng: -1.3503 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/IisTHts3y2I', caption: 'Fort St. Jago Tour' }
                ]
            },
        ],
    },
    {
        id: 'volta',
        name: 'Volta Region',
        description: 'A haven of waterfalls, mountains, and eco-parks. Discover the serenity of the Volta Lake and the highest peaks in Ghana.',
        imageUrl: 'https://images.unsplash.com/photo-1628178120377-50b3297a7e6c?auto=format&fit=crop&q=80', // Fallback
        destinations: [
            {
                id: 'wli',
                name: 'Wli Waterfalls',
                type: 'Waterfall / Nature site',
                location: 'Wli, Volta Region',
                description: 'Tallest waterfall in Ghana, surrounded by lush forest.',
                travelTime: '1 – 1.5 hours',
                distance: '~45 km from Ho',
                experiences: 'Hiking, nature photography, refreshing scenery.',
                coordinates: { lat: 7.1233, lng: 0.5922 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/bs3c1RDpwcU', caption: 'Wli Waterfalls Experience' }
                ]
            },
            {
                id: 'afadjato',
                name: 'Mount Afadja & Tagbo Falls',
                type: 'Mountain / Waterfall',
                location: 'Afadjato, Volta Region',
                description: 'Ghana’s tallest mountain with nearby waterfall.',
                travelTime: '1 – 1.5 hours',
                distance: '~50 km from Ho',
                experiences: 'Hiking, adventure, panoramic views, team bonding.',
                coordinates: { lat: 7.0252, lng: 0.5847 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/4rdnIrDxEeo', caption: 'Mount Afadja & Tagbo Falls Experience' }
                ]
            },
            {
                id: 'akosombo',
                name: 'Akosombo Dam & Volta Lake',
                type: 'Hydroelectric / Lake',
                location: 'Akosombo, Volta Region',
                description: 'Ghana’s largest dam and the Volta Lake, scenic and educational.',
                travelTime: '1.5 – 2 hours',
                distance: '~90 km from Ho',
                experiences: 'Educational tours about electricity, lake-side reflection, boat rides.',
                coordinates: { lat: 6.3030, lng: 0.0520 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/79n-mgnRpB0', caption: 'Akosombo Dam & Volta Lake Experience' }
                ]
            },
        ],
    },
    {
        id: 'greater-accra',
        name: 'Greater Accra',
        description: 'Experience the vibrant capital city. A blend of modern attractions, historic monuments, and bustling markets.',
        imageUrl: 'https://images.unsplash.com/photo-1614532185265-276ce4e8404a?auto=format&fit=crop&q=80', // Fallback
        destinations: [
            {
                id: 'accra-tour',
                name: 'Kwame Nkrumah Mausoleum / Independence Square / Arts Centre',
                type: 'Historical / Cultural / Museum',
                location: 'Accra, Greater Accra Region',
                description: 'Mausoleum of Ghana’s first president, Independence Square, national crafts and artifacts.',
                travelTime: '3 – 4 hours',
                distance: '~180 km from Volta Region',
                experiences: 'Leadership lessons, patriotism, cultural learning, guided tours.',
                coordinates: { lat: 5.5451, lng: -0.2035 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/cAqZGD7-f3c', caption: 'Accra City Tour Highlights' }
                ]
            },
            {
                id: 'legon-gardens',
                name: 'Legon Botanical Gardens & Despite Automobile Museum',
                type: 'Botanical Garden / Museum',
                location: 'Legon, Accra',
                description: 'Peaceful green gardens and automobile museum showcasing Ghana’s history in cars.',
                travelTime: '3.5 – 4.5 hours',
                distance: '~190 km from Volta Region',
                experiences: 'Nature walks, reflection, photography, automobile history.',
                coordinates: { lat: 5.6605, lng: -0.1971 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/5IIouGptDI4', caption: 'Legon Botanical Gardens Experience' }
                ]
            },
            {
                id: 'shai-hills',
                name: 'Shai Hills Resource Reserve & Despite Museum',
                type: 'Wildlife / Museum',
                location: 'Shai Hills, Greater Accra',
                description: 'Rolling hills, wildlife viewing, and museum exhibits.',
                travelTime: '3.5 – 4.5 hours',
                distance: '~200 km from Volta Region',
                experiences: 'Gentle hiking, wildlife observation, photo opportunities, nature reflection.',
                coordinates: { lat: 5.9179, lng: 0.0630 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/JRPNfdOvTJA', caption: 'Shai Hills Resource Reserve Experience' }
                ]
            },
        ],
    },
    {
        id: 'eastern',
        name: 'Eastern Region',
        description: 'Lush green landscapes, botanical gardens, and waterfalls. A perfect escape into nature.',
        imageUrl: 'https://images.unsplash.com/photo-1528255919696-6e44b822d56d?auto=format&fit=crop&q=80', // Fallback
        destinations: [
            {
                id: 'aburi',
                name: 'Aburi Botanical Gardens',
                type: 'Botanical Garden / Nature',
                location: 'Aburi, Eastern Region',
                description: 'Lush gardens ideal for picnics and peaceful walks.',
                travelTime: '4 – 5 hours',
                distance: '~230 km from Volta Region',
                experiences: 'Relaxation, reflection, photography, nature exploration.',
                coordinates: { lat: 5.8497, lng: -0.1747 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/23UI4hpzrB8', caption: 'Aburi Botanical Gardens Tour' }
                ]
            },
            {
                id: 'boti',
                name: 'Boti Falls & Akaa Falls',
                type: 'Waterfalls / Nature',
                location: 'Boti, Eastern Region',
                description: 'Twin waterfalls surrounded by forest, short hikes required.',
                travelTime: '2 – 2.5 hours',
                distance: '~100 km from Volta Region',
                experiences: 'Hiking, group photos, scenic views, reflection.',
                coordinates: { lat: 6.1856, lng: -0.2166 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/Cu7jzIA2U_M', caption: 'Boti Falls & Akaa Falls Experience' }
                ]
            },
            {
                id: 'umbrella-rock',
                name: 'Umbrella Rock',
                type: 'Rock Formation / Nature',
                location: 'Near Boti Falls, Eastern Region',
                description: 'Flat rock perched on narrow base, panoramic views.',
                travelTime: '2 – 2.5 hours',
                distance: '~100 km from Volta Region',
                experiences: 'Light hiking, photography, group bonding, reflection.',
                coordinates: { lat: 6.1950, lng: -0.2190 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/pXDJc_3azr8', caption: 'Umbrella Rock Experience' }
                ]
            },
            {
                id: 'bunso',
                name: 'Bunso Eco Park / Akwamufie Palace',
                type: 'Eco Park / Cultural',
                location: 'Bunso, Eastern Region',
                description: 'Conservation area with canopy walk and cultural palace.',
                travelTime: '2.5 – 3 hours',
                distance: '~120 km from Volta Region',
                experiences: 'Learning about ecology, medicinal plants, culture, leadership lessons.',
                coordinates: { lat: 6.2890, lng: -0.4630 },
                gallery: [
                    { type: 'video', url: 'https://www.youtube.com/embed/1bVP1_9iwyw', caption: 'Bunso Eco Park Experience' }
                ]
            },
        ],
    },
];

// 5. Post-process to merge dynamic images
export const regions = rawRegions.map(region => ({
    ...region,
    imageUrl: getCoverImage(region.id, region.imageUrl),
    destinations: region.destinations.map(dest => {
        const dynamicImages = getGalleryItems(dest.id, dest.name);
        const combinedGallery = [...dest.gallery, ...dynamicImages];
        // Sort: Images first, Videos last
        const sortedGallery = combinedGallery.sort((a, b) => {
            if (a.type === b.type) return 0;
            return a.type === 'video' ? 1 : -1;
        });

        return {
            ...dest,
            gallery: sortedGallery
        };
    })
}));
