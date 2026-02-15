'use client';

import { useRef } from 'react';
import { useCanvasSequence } from '@/lib/hooks/useCanvasSequence';
import { HeroOverlay } from './HeroOverlay';

export function HeroSequence() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const { isLoading, progress } = useCanvasSequence({
        canvasRef,
        triggerRef: containerRef,
        frameCount: 153,
        folderPath: '/estate_sequence',
        imageNamePrefix: 'ezgif-frame-',
    });

    return (
        <section ref={containerRef} id="hero-container" className="relative h-screen w-full bg-black overflow-hidden">
            {isLoading && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black text-white">
                    <div className="text-4xl font-bold">{progress}%</div>
                </div>
            )}

            <canvas ref={canvasRef} className="absolute inset-0 w-full h-full object-cover" />
            <HeroOverlay timelineTriggerRef={containerRef} />
        </section>
    );
}
