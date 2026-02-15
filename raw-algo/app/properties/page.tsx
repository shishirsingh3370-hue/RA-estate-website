"use client";

import { Header } from "@/components/layout/Header";
import { FilterBar } from "@/components/properties/FilterBar";
import { PropertyCard } from "@/components/properties/PropertyCard";
import { Footer } from "@/components/layout/Footer";

export default function PropertiesPage() {
    const properties = [
        {
            id: 1,
            title: "Aura Grand Penthouses",
            locality: "Shibuya, Tokyo",
            price: "$3,250,000",
            specs: { beds: 4, baths: 3.5, sqm: "320 m²" },
            image: "/estate photo/2nd.jpeg", // Mapped to existing asset
            tags: ["AI-Optimized", "Sustainable"]
        },
        {
            id: 2,
            title: "The Nordic Monolith",
            locality: "Oslo, Norway",
            price: "$1,850,000",
            specs: { beds: 3, baths: 2, sqm: "210 m²" },
            image: "/estate photo/1st.webp", // Mapped to existing asset
            tags: ["Generative Design"]
        },
        {
            id: 3,
            title: "Azure Horizon Villas",
            locality: "Santorini, Greece",
            price: "$5,400,000",
            specs: { beds: 6, baths: 5, sqm: "550 m²" },
            image: "/estate photo/3rd.webp", // Mapped to existing asset
            tags: ["Luxury", "Smart Home"]
        },
        // Duplicate data to fill grid for demo
        {
            id: 4,
            title: "Obsidian Heights",
            locality: "New York, USA",
            price: "$8,100,000",
            specs: { beds: 5, baths: 4, sqm: "420 m²" },
            image: "/estate photo/2nd.jpeg",
            tags: ["Commercial", "High-Rise"]
        },
        {
            id: 5,
            title: "Sylvan Retreat",
            locality: "Kyoto, Japan",
            price: "$2,200,000",
            specs: { beds: 3, baths: 2, sqm: "180 m²" },
            image: "/estate photo/1st.webp",
            tags: ["Historic", "Restored"]
        },
        {
            id: 6,
            title: "Elysium Coast",
            locality: "Gold Coast, Australia",
            price: "$4,500,000",
            specs: { beds: 5, baths: 5.5, sqm: "600 m²" },
            image: "/estate photo/3rd.webp",
            tags: ["Coastal", "Modern"]
        }
    ];

    return (
        <main className="min-h-screen bg-[#f8f9fa] flex flex-col">
            <Header />

            {/* Sticky Header Section */}
            <div className="sticky top-0 z-40">
                <FilterBar />
            </div>

            {/* Properties Grid */}
            <section className="flex-1 w-full max-w-[1920px] mx-auto p-4 md:p-8 lg:p-12">
                <div className="flex items-end justify-between mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] tracking-tight">
                        Premium Listings
                    </h1>
                    <p className="text-sm text-neutral-500 font-medium">
                        Showing {properties.length} results
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property) => (
                        <PropertyCard key={property.id} property={property} />
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
