"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FilterBar() {
    return (
        <div className="w-full bg-black border-b border-white/10 pt-24 pb-8 px-8">
            <div className="max-w-[1920px] mx-auto flex flex-col lg:flex-row gap-6 items-center justify-between">
                {/* Search */}
                <div className="relative w-full lg:max-w-md group">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-500 group-focus-within:text-white transition-colors" />
                    <input
                        type="text"
                        placeholder="Residence in Tokyo, NYC, London..."
                        className="w-full bg-neutral-900/50 border border-white/10 rounded-full py-3 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-1 focus:ring-white/50 transition-all"
                    />
                </div>

                {/* Filters */}
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-center lg:justify-end">
                    {/* Dropdown Mocks - using simple buttons for now as shadcn Select would require more setup, keeping it visual first as requested "Dropdown" type but simple UI */}
                    {["Property Type", "Price Range", "Location"].map((label) => (
                        <button
                            key={label}
                            className="px-4 py-2 rounded-full border border-white/10 text-xs font-medium text-neutral-300 hover:bg-white hover:text-black transition-all flex items-center gap-2"
                        >
                            {label}
                            <span className="opacity-50">▼</span>
                        </button>
                    ))}

                    <Button variant="default" size="icon" className="rounded-full bg-white text-black hover:bg-neutral-200">
                        <SlidersHorizontal className="h-4 w-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
