"use client";

import { Carousel } from "@/components/ui/carousel";

export function CarouselSection() {
    const slideData = [
        {
            title: "THE GLASS MONOLITH",
            category: "Commercial / Brutalist",
            location: "Berlin, Germany",
            button: "View Details",
            src: "/estate photo/2nd.jpeg",
            specifications: {
                area: "12,500 sq ft",
                year: "2025",
                materials: ["Poured Concrete", "Low-E Glass", "Anodized Aluminum"]
            }
        },
        {
            title: "NEO-TRADITIONAL SUITES",
            category: "Residential / Luxury",
            location: "Auckland, NZ",
            button: "View Details",
            src: "/estate photo/1st.webp",
            specifications: {
                area: "4,200 sq ft",
                year: "2026",
                materials: ["White Marble", "Oak Timber", "Brass Accents"]
            }
        },
        {
            title: "THE VERTICAL GARDEN",
            category: "Sustainable High-Rise",
            location: "Singapore",
            button: "View Details",
            src: "/estate photo/3rd.webp",
            specifications: {
                area: "45,000 sq ft",
                year: "2024",
                materials: ["Recycled Steel", "Vertical Soil Systems", "Solar Glass"]
            }
        },
    ];
    return (
        <div className="relative overflow-hidden w-full min-h-screen bg-black flex items-center justify-center py-20">
            <Carousel slides={slideData} />
        </div>
    );
}
