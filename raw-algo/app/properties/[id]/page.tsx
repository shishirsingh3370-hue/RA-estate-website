'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Header as Navbar } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import Image from "next/image";
import { Bed, Bath, Layers, MapPin } from "lucide-react";

export default function PropertyDetailPage() {
    const params = useParams();
    const [loading, setLoading] = useState(true);
    // Mock property data
    const [property, setProperty] = useState<any>(null);

    useEffect(() => {
        // Simulate fetch delay
        const timer = setTimeout(() => {
            setProperty({
                title: "Ethereal Heights",
                location: "Shibuya, Tokyo",
                price: "$2,400,000",
                description: "A masterpiece of concrete and glass, suspending you above the urban chaos. Ethereal Heights offers a sanctuary of silence with panoramic views of the skyline. Designed for the discerning individual who seeks solace in structure.",
                specs: { beds: 3, baths: 2, size: "128m²" },
                features: ["Smart Climate Control", "Soundproof Glass", "Private Elevator", "Zen Garden"],
                image: "https://images.unsplash.com/photo-1600596542815-e32c8cc13bc9?auto=format&fit=crop&q=80"
            });
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="bg-white min-h-screen text-charcoal selection:bg-charcoal selection:text-white uppercase">
            <Navbar theme="light" /> {/* Assuming Navbar accepts theme prop, or default is fine */}

            <main className="pt-24 min-h-screen">
                {loading ? (
                    <div className="px-[5vw] animate-pulse space-y-8">
                        <div className="h-[60vh] bg-neutral-200 w-full rounded-sm" />
                        <div className="space-y-4 max-w-2xl">
                            <div className="h-12 bg-neutral-200 w-3/4 rounded-sm" />
                            <div className="h-6 bg-neutral-200 w-1/2 rounded-sm" />
                            <div className="h-24 bg-neutral-200 w-full rounded-sm" />
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="relative h-[70vh] w-full bg-neutral-900 overflow-hidden">
                            <Image
                                src={property.image}
                                alt={property.title}
                                fill
                                className="object-cover opacity-90"
                            />
                            <div className="absolute bottom-0 left-0 p-[5vw] text-white">
                                <h1 className="text-6xl md:text-8xl font-bold font-heading tracking-tighter mb-4">{property.title}</h1>
                                <div className="flex items-center gap-2 text-xl font-light">
                                    <MapPin className="w-5 h-5" />
                                    {property.location}
                                </div>
                            </div>
                        </div>

                        <div className="px-[5vw] py-20 grid grid-cols-1 md:grid-cols-3 gap-12">
                            <div className="col-span-2 space-y-12">
                                <div>
                                    <h2 className="text-2xl font-bold mb-6 border-b border-neutral-200 pb-4">Overview</h2>
                                    <p className="text-lg leading-relaxed normal-case text-neutral-600">
                                        {property.description}
                                    </p>
                                </div>

                                <div className="grid grid-cols-3 gap-4 border border-neutral-200 p-8">
                                    <div className="flex flex-col items-center">
                                        <Bed className="w-8 h-8 mb-2 text-neutral-400" />
                                        <span className="font-bold text-xl">{property.specs.beds} Beds</span>
                                    </div>
                                    <div className="flex flex-col items-center border-l border-neutral-200">
                                        <Bath className="w-8 h-8 mb-2 text-neutral-400" />
                                        <span className="font-bold text-xl">{property.specs.baths} Baths</span>
                                    </div>
                                    <div className="flex flex-col items-center border-l border-neutral-200">
                                        <Layers className="w-8 h-8 mb-2 text-neutral-400" />
                                        <span className="font-bold text-xl">{property.specs.size}</span>
                                    </div>
                                </div>

                                <div>
                                    <h2 className="text-2xl font-bold mb-6 border-b border-neutral-200 pb-4">Features</h2>
                                    <ul className="grid grid-cols-2 gap-4">
                                        {property.features.map((feature: string) => (
                                            <li key={feature} className="flex items-center gap-2 text-neutral-600 normal-case">
                                                <div className="w-2 h-2 bg-charcoal" />
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="col-span-1">
                                <div className="bg-charcoal text-white p-8 sticky top-24">
                                    <h3 className="text-3xl font-bold mb-2">{property.price}</h3>
                                    <p className="text-silver mb-8 text-sm">Estimated Price</p>

                                    <button className="w-full py-4 bg-white text-charcoal font-bold hover:bg-silver transition-colors mb-4 uppercase tracking-widest">
                                        Schedule Viewing
                                    </button>
                                    <button className="w-full py-4 border border-white/20 text-white font-bold hover:bg-white/10 transition-colors uppercase tracking-widest">
                                        Download Brochure
                                    </button>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </main>
            <Footer />
        </div>
    );
}
