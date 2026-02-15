"use client";
import { IconArrowNarrowRight } from "@tabler/icons-react";
import { useState, useRef, useId, useEffect } from "react";
import { cn } from "@/lib/utils";

// Make sure we have a utility for classnames if not already
// If not exists, I'll need to create it or just inline it, but user mentioned shadcn structure which usually implies a utils file.
// I'll check if lib/utils exists, if not I'll create it or use local function.
// Actually, looking at previous steps, I installed clsx and tailwind-merge. 
// I'll assume lib/utils might not exist yet based on my previous `Button.tsx` where I defined `cn` locally.
// To be safe and clean, I'll define `cn` locally in this file or create lib/utils. 
// Standard shadcn has lib/utils.ts. I'll create it if I haven't. 
// Wait, in Button.tsx I defined it locally. I should probably standardise this. 
// For now, to stick to the requested code structure, I'll keep the imports, but if cn is missing I'll add it.
// The provided code didn't import cn, but typically shadcn components do.
// The provided code DOES NOT use `cn`. It uses template literals. So I will paste the code AS IS from the user request mostly.
// Wait, the user provided code has: `className="[perspective:1200px] ..."`
// It does NOT import `cn`. So I don't need it.

interface SlideData {
    title: string;
    button: string;
    src: string;
    category?: string;
    location?: string;
    specifications?: {
        area: string;
        year: string;
        materials: string[];
    };
    cta_link?: string;
}

interface SlideProps {
    slide: SlideData;
    index: number;
    current: number;
    handleSlideClick: (index: number) => void;
}

const Slide = ({ slide, index, current, handleSlideClick }: SlideProps) => {
    const slideRef = useRef<HTMLLIElement>(null);
    const xRef = useRef(0);
    const yRef = useRef(0);
    const frameRef = useRef<number | null>(null);

    useEffect(() => {
        const animate = () => {
            if (!slideRef.current) return;
            const x = xRef.current;
            const y = yRef.current;
            slideRef.current.style.setProperty("--x", `${x}px`);
            slideRef.current.style.setProperty("--y", `${y}px`);
            frameRef.current = requestAnimationFrame(animate);
        };
        frameRef.current = requestAnimationFrame(animate);
        return () => {
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, []);

    const handleMouseMove = (event: React.MouseEvent) => {
        const el = slideRef.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        xRef.current = event.clientX - (r.left + Math.floor(r.width / 2));
        yRef.current = event.clientY - (r.top + Math.floor(r.height / 2));
    };

    const handleMouseLeave = () => {
        xRef.current = 0;
        yRef.current = 0;
    };

    const imageLoaded = (event: React.SyntheticEvent<HTMLImageElement>) => {
        event.currentTarget.style.opacity = "1";
    };

    const { src, button, title, category, location, specifications } = slide;

    return (
        <div className="[perspective:1200px] [transform-style:preserve-3d]">
            <li
                ref={slideRef}
                className="flex flex-1 flex-col items-center justify-center relative text-center text-white opacity-100 transition-all duration-300 ease-in-out w-[70vmin] h-[70vmin] mx-[4vmin] z-10 group/slide"
                onClick={() => handleSlideClick(index)}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{
                    transform:
                        current !== index
                            ? "scale(0.98) rotateX(8deg)"
                            : "scale(1) rotateX(0deg)",
                    transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                    transformOrigin: "bottom",
                }}
            >
                <div
                    className="absolute top-0 left-0 w-full h-full bg-[#1D1F2F] rounded-[1%] overflow-hidden transition-all duration-150 ease-out border border-transparent group-hover/slide:border-white/40"
                    style={{
                        transform:
                            current === index
                                ? "translate3d(calc(var(--x) / 30), calc(var(--y) / 30), 0)"
                                : "none",
                    }}
                >
                    {/* Image with Zoom on Hover */}
                    <img
                        className="absolute inset-0 w-[120%] h-[120%] object-cover opacity-100 transition-all duration-600 ease-in-out group-hover/slide:scale-110"
                        style={{
                            opacity: current === index ? 1 : 0.5,
                        }}
                        alt={title}
                        src={src}
                        onLoad={imageLoaded}
                        loading="eager"
                        decoding="sync"
                    />
                    {current === index && (
                        <div className="absolute inset-0 bg-black/30 transition-all duration-1000 group-hover/slide:bg-black/50" />
                    )}
                </div>

                <article
                    className={`relative p-[4vmin] transition-opacity duration-1000 ease-in-out ${current === index ? "opacity-100 visible" : "opacity-0 invisible"
                        }`}
                >
                    {location && (
                        <div className="text-xs font-mono uppercase tracking-widest mb-2 opacity-80 translate-y-2 group-hover/slide:translate-y-0 transition-transform duration-500 delay-100">
                            {location}
                        </div>
                    )}

                    <h2 className="text-lg md:text-2xl lg:text-4xl font-semibold relative mb-4">
                        {title}
                    </h2>

                    <div className="flex justify-center">
                        <button className="px-6 py-3 text-sm text-black bg-white rounded-full hover:bg-neutral-200 transition-colors">
                            {button}
                        </button>
                    </div>

                    {/* Quick Facts Overlay - Reveals on Hover */}
                    {specifications && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-8 w-full max-w-xs opacity-0 translate-y-4 group-hover/slide:opacity-100 group-hover/slide:translate-y-0 transition-all duration-500 ease-out pointer-events-none">
                            <div className="flex justify-between text-xs font-mono text-neutral-300 border-t border-white/20 pt-2">
                                <span>{specifications.year}</span>
                                <span>{specifications.area}</span>
                            </div>
                            <div className="text-xs text-neutral-400 mt-1 capitalize text-center">
                                {specifications.materials.join(" • ")}
                            </div>
                        </div>
                    )}
                </article>
            </li>
        </div>
    );
};

interface CarouselControlProps {
    type: string;
    title: string;
    handleClick: () => void;
}

const CarouselControl = ({
    type,
    title,
    handleClick,
}: CarouselControlProps) => {
    return (
        <button
            className={`w-10 h-10 flex items-center mx-2 justify-center bg-neutral-200 dark:bg-neutral-800 border-3 border-transparent rounded-full focus:border-[#6D64F7] focus:outline-none hover:-translate-y-0.5 active:translate-y-0.5 transition duration-200 ${type === "previous" ? "rotate-180" : ""
                }`}
            title={title}
            onClick={handleClick}
        >
            <IconArrowNarrowRight className="text-neutral-600 dark:text-neutral-200" />
        </button>
    );
};

interface CarouselProps {
    slides: SlideData[];
}

export function Carousel({ slides }: CarouselProps) {
    const [current, setCurrent] = useState(0);

    const handlePreviousClick = () => {
        const previous = current - 1;
        setCurrent(previous < 0 ? slides.length - 1 : previous);
    };

    const handleNextClick = () => {
        const next = current + 1;
        setCurrent(next === slides.length ? 0 : next);
    };

    const handleSlideClick = (index: number) => {
        if (current !== index) {
            setCurrent(index);
        }
    };

    const id = useId();

    return (
        <div
            className="relative w-[70vmin] h-[70vmin] mx-auto"
            aria-labelledby={`carousel-heading-${id}`}
        >
            <ul
                className="absolute flex mx-[-4vmin] transition-transform duration-1000 ease-in-out"
                style={{
                    transform: `translateX(-${current * (100 / slides.length)}%)`,
                }}
            >
                {slides.map((slide, index) => (
                    <Slide
                        key={index}
                        slide={slide}
                        index={index}
                        current={current}
                        handleSlideClick={handleSlideClick}
                    />
                ))}
            </ul>

            <div className="absolute flex justify-center w-full top-[calc(100%+1rem)]">
                <CarouselControl
                    type="previous"
                    title="Go to previous slide"
                    handleClick={handlePreviousClick}
                />

                <CarouselControl
                    type="next"
                    title="Go to next slide"
                    handleClick={handleNextClick}
                />
            </div>
        </div>
    );
}
