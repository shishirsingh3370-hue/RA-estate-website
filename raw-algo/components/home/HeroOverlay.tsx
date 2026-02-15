'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroOverlayProps {
    timelineTriggerRef: React.RefObject<HTMLElement | null>;
}

export function HeroOverlay({ timelineTriggerRef }: HeroOverlayProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const welcomeTextRef = useRef<HTMLDivElement>(null);
    const raRef = useRef<HTMLHeadingElement>(null);
    const ctaRef = useRef<HTMLDivElement>(null);
    const expertiseRef = useRef<HTMLDivElement>(null);
    const finalBrandRef = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        if (!timelineTriggerRef.current) return;

        const ctx = gsap.context(() => {
            // Timeline synced with the same trigger as the canvas sequence
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: timelineTriggerRef.current,
                    start: "top top",
                    end: "+=400%", // Match the canvas sequence pinning duration
                    scrub: 0.5,
                }
            });

            // Parallax Scroll for RA Watermark
            // Scale down from 1.2 to 0.8, Opacity 0.4 to 0.1, Vertical movement
            tl.fromTo(raRef.current,
                {
                    scale: 1.2,
                    opacity: 0.15, // Reduced opacity
                    y: 0
                },
                {
                    scale: 0.8,
                    opacity: 0.1,
                    y: "30vh", // Parallax effect
                    ease: "none",
                    scrollTrigger: {
                        trigger: timelineTriggerRef.current,
                        start: "top top",
                        end: "bottom top",
                        scrub: true
                    }
                },
                0
            );

            // Phase 1: 0% - 15%
            // Welcome text fades in/out
            tl.fromTo(welcomeTextRef.current, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "none" }, 0)
                .to(welcomeTextRef.current, { opacity: 0, duration: 0.05, ease: "none" }, 0.1);

            // Phase 2: 30% - 55%
            // CTA Left in/out
            tl.fromTo(ctaRef.current, { opacity: 0, x: -50 }, { opacity: 1, x: 0, duration: 0.05 }, 0.3)
                .to(ctaRef.current, { opacity: 0, x: -50, duration: 0.05 }, 0.55);

            // Phase 3: 60% - 85%
            // Expertise Right in/out
            tl.fromTo(expertiseRef.current, { opacity: 0, x: 50 }, { opacity: 1, x: 0, duration: 0.05 }, 0.6)
                .to(expertiseRef.current, { opacity: 0, x: 50, duration: 0.05 }, 0.85);

            // Phase 4: Final Brand Reveal (Independent of RA now)
            tl.fromTo(finalBrandRef.current, { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.05 }, 0.98);
        }, containerRef);

        return () => ctx.revert();
    }, [timelineTriggerRef]);

    return (
        <div ref={containerRef} className="absolute inset-0 z-10 pointer-events-none mix-blend-difference text-white">
            {/* RA Watermark - Parallax Element */}
            <h2 ref={raRef} className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-bold font-heading z-[5] mix-blend-screen pointer-events-none select-none opacity-15 leading-none">
                RA
            </h2>

            {/* Phase 1: Welcome Text */}
            <div ref={welcomeTextRef} className="absolute inset-0 flex items-center justify-center opacity-0">
                <h1 className="text-[8vw] font-bold font-heading tracking-[0.15em] uppercase text-center leading-none">
                    WELCOME
                </h1>
            </div>

            {/* Phase 2: CTA Left */}
            <div ref={ctaRef} className="absolute inset-0 flex items-center justify-start px-[10vw] opacity-0">
                <div className="max-w-md">
                    <h2 className="text-6xl font-bold font-heading mb-4">YOUR MOVE</h2>
                    <p className="text-xl font-light">Step into a space defined by raw elegance.</p>
                </div>
            </div>

            {/* Phase 3: Expertise Right */}
            <div ref={expertiseRef} className="absolute inset-0 flex items-center justify-end px-[10vw] opacity-0">
                <div className="text-right max-w-md">
                    <h2 className="text-6xl font-bold font-heading mb-4">OUR EXPERTISE</h2>
                    <p className="text-xl font-light">Crafting environments that breathe.</p>
                </div>
            </div>

            {/* Phase 4: Final Brand Reveal */}
            <div ref={finalBrandRef} className="absolute inset-0 flex items-center justify-center opacity-0 z-[90]">
                <h1 className="text-[12vw] font-bold font-heading tracking-tighter mix-blend-overlay">
                    RAW ALGO
                </h1>
            </div>
        </div>
    );
}
