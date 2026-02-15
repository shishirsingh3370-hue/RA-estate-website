"use client";

import Image from "next/image";
import { Heart, Bed, Bath, Layers } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface PropertyProps {
    property: {
        title: string;
        locality: string;
        price: string;
        specs: {
            beds: number;
            baths: number;
            sqm: string;
        };
        image: string; // src path
        tags: string[];
    };
}

export function PropertyCard({ property }: PropertyProps) {
    const [isLiked, setIsLiked] = useState(false);

    // Mock ID for now since property interface doesn't have one yet
    const propertyId = property.title.toLowerCase().replace(/\s+/g, '-');

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="group relative bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-neutral-100"
        >
            <Link href={`/properties/${propertyId}`} className="block h-full">
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
                    <Image
                        src={property.image}
                        alt={property.title}
                        fill
                        className="object-cover transition-all duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                    />

                    {/* Badges */}
                    <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                        {property.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-black rounded-sm shadow-sm">
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* Like Button */}
                    <button
                        onClick={(e) => {
                            e.preventDefault(); // Prevent navigation when clicking like
                            setIsLiked(!isLiked);
                        }}
                        className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-sm hover:bg-white transition-colors z-10"
                    >
                        <Heart className={cn("h-4 w-4 transition-colors", isLiked ? "fill-red-500 text-red-500" : "text-neutral-700")} />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <h3 className="text-lg font-bold text-neutral-900 leading-tight group-hover:text-charcoal transition-colors">
                                {property.title}
                            </h3>
                            <p className="text-sm text-neutral-500 font-medium">{property.locality}</p>
                        </div>
                        <p className="text-lg font-bold text-neutral-900">{property.price}</p>
                    </div>

                    <div className="h-px w-full bg-neutral-100 my-4" />

                    <div className="flex items-center justify-between text-neutral-600">
                        <div className="flex items-center gap-2">
                            <Bed className="h-4 w-4 text-neutral-400" />
                            <span className="text-xs font-semibold">{property.specs.beds} Beds</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Bath className="h-4 w-4 text-neutral-400" />
                            <span className="text-xs font-semibold">{property.specs.baths} Baths</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Layers className="h-4 w-4 text-neutral-400" />
                            <span className="text-xs font-semibold">{property.specs.sqm}</span>
                        </div>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}
