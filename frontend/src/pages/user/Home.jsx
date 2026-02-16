import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroSection from '../../components/user/HeroSection';
import ExclusiveOffers from '../../components/user/ExclusiveOffers';
import PropertyTypeFilter from '../../components/user/PropertyTypeFilter';
import PropertyFeed from '../../components/user/PropertyFeed';
import { categoryService } from '../../services/categoryService';

// Map category displayName → public folder image + overlay color
const THEME_MAP = {
    Hotel: {
        image: '/download.jpeg',
        overlay: 'rgba(30, 58, 138, 0.55)',    // Deep blue overlay
        gradient: 'linear-gradient(135deg, rgba(30,58,138,0.7) 0%, rgba(14,165,233,0.5) 100%)'
    },
    Villa: {
        image: '/RE ONE Properties LLC.jpeg',
        overlay: 'rgba(5, 46, 22, 0.50)',       // Deep green overlay
        gradient: 'linear-gradient(135deg, rgba(5,46,22,0.65) 0%, rgba(34,197,94,0.4) 100%)'
    },
    Resort: {
        image: '/📸 Capturing Luxury & Elegance _ Hotel Photographer in Montreal 🏨✨.jpeg',
        overlay: 'rgba(88, 28, 135, 0.50)',     // Purple overlay
        gradient: 'linear-gradient(135deg, rgba(88,28,135,0.65) 0%, rgba(217,70,239,0.4) 100%)'
    },
    Homestay: {
        image: '/download.jpeg',
        overlay: 'rgba(120, 53, 15, 0.50)',     // Amber overlay
        gradient: 'linear-gradient(135deg, rgba(120,53,15,0.65) 0%, rgba(234,179,8,0.4) 100%)'
    },
    Hostel: {
        image: '/download.jpeg',
        overlay: 'rgba(14, 116, 144, 0.50)',    // Cyan overlay
        gradient: 'linear-gradient(135deg, rgba(14,116,144,0.65) 0%, rgba(6,182,212,0.4) 100%)'
    },
    PG: {
        image: '/RE ONE Properties LLC.jpeg',
        overlay: 'rgba(153, 27, 27, 0.50)',     // Red overlay
        gradient: 'linear-gradient(135deg, rgba(153,27,27,0.65) 0%, rgba(239,68,68,0.4) 100%)'
    },
    Tent: {
        image: '/land.jpeg',
        overlay: 'rgba(124, 45, 18, 0.50)',     // Orange overlay
        gradient: 'linear-gradient(135deg, rgba(124,45,18,0.65) 0%, rgba(249,115,22,0.4) 100%)'
    },
    Plot: {
        image: '/land.jpeg',
        overlay: 'rgba(124, 45, 18, 0.50)',
        gradient: 'linear-gradient(135deg, rgba(124,45,18,0.65) 0%, rgba(249,115,22,0.4) 100%)'
    },
    Buy: {
        image: '/RE ONE Properties LLC.jpeg',
        overlay: 'rgba(30, 58, 138, 0.50)',      // Blue overlay
        gradient: 'linear-gradient(135deg, rgba(30,58,138,0.65) 0%, rgba(14,165,233,0.4) 100%)'
    },
    Rent: {
        image: '/Unlock Homeownership_ 7 Shocking Rent To Own Housing Secrets.jpeg',
        overlay: 'rgba(5, 46, 22, 0.50)',        // Green overlay
        gradient: 'linear-gradient(135deg, rgba(5,46,22,0.65) 0%, rgba(34,197,94,0.4) 100%)'
    },
    default: {
        image: '/📸 Capturing Luxury & Elegance _ Hotel Photographer in Montreal 🏨✨.jpeg',
        overlay: 'rgba(15, 23, 42, 0.45)',
        gradient: 'linear-gradient(135deg, rgba(15,23,42,0.6) 0%, rgba(51,65,85,0.4) 100%)'
    }
};

const Home = () => {
    const [selectedType, setSelectedType] = useState({ id: '', label: '' });

    useEffect(() => {
        const fetchFirstCategory = async () => {
            try {
                const cats = await categoryService.getActiveCategories();
                if (cats && cats.length > 0) {
                    setSelectedType({ id: cats[0]._id, label: cats[0].displayName });
                }
            } catch (error) {
                console.error("Failed to fetch initial category", error);
            }
        };
        fetchFirstCategory();
    }, []);

    const activeTheme = useMemo(() => {
        if (!selectedType.label) return THEME_MAP.default;
        return THEME_MAP[selectedType.label] || THEME_MAP.default;
    }, [selectedType]);

    const handleTypeSelect = (id, label) => {
        setSelectedType({ id, label });
    };

    return (
        <main className="min-h-screen bg-slate-50 pb-24">
            {/* Hero Background with Image Transition */}
            <div className="relative overflow-hidden min-h-[420px] md:min-h-[480px]">
                {/* Background Image Layer with crossfade */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTheme.image}
                        className="absolute inset-0 w-full h-full"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 1, ease: "easeInOut" }}
                    >
                        <img
                            src={activeTheme.image}
                            alt=""
                            className="w-full h-full object-cover"
                        />
                    </motion.div>
                </AnimatePresence>

                {/* Gradient Overlay on top of image */}
                <motion.div
                    className="absolute inset-0 w-full h-full z-[1]"
                    animate={{
                        background: activeTheme.gradient
                    }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                />

                {/* Bottom fade to white */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-slate-50 to-transparent z-[1]" />

                {/* Content on top */}
                <div className="relative z-[2] flex flex-col min-h-[420px] md:min-h-[480px]">
                    <HeroSection />

                    {/* Spacer to push filter bar to bottom */}
                    <div className="flex-1" />

                    {/* Filter Bar at bottom of hero */}
                    <div className="backdrop-blur-md bg-black/10 pt-2">
                        <PropertyTypeFilter
                            selectedType={selectedType.id}
                            onSelectType={handleTypeSelect}
                        />
                    </div>
                </div>
            </div>

            <ExclusiveOffers />

            <div className="mt-2 max-w-7xl mx-auto">
                <PropertyFeed selectedType={selectedType.id} />
            </div>
        </main>
    );
};

export default Home;
