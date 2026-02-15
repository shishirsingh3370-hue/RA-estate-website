import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface UseCanvasSequenceProps {
    canvasRef: React.RefObject<HTMLCanvasElement | null>;
    frameCount: number;
    folderPath: string;
    imageNamePrefix?: string;
    fileExtension?: string;
    triggerRef: React.RefObject<HTMLElement | null>;
}

export function useCanvasSequence({
    canvasRef,
    frameCount,
    folderPath,
    imageNamePrefix = '',
    fileExtension = 'jpg',
    triggerRef
}: UseCanvasSequenceProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [progress, setProgress] = useState(0);
    const imagesRef = useRef<HTMLImageElement[]>([]);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const context = canvas.getContext('2d');
        if (!context) return;

        let loadedCount = 0;
        const images: HTMLImageElement[] = [];

        // Preload images
        const loadImages = () => {
            for (let i = 1; i <= frameCount; i++) {
                const img = new Image();
                const formattedIndex = i.toString().padStart(3, '0');
                img.src = `${folderPath}/${imageNamePrefix}${formattedIndex}.${fileExtension}`;

                img.onload = () => {
                    loadedCount++;
                    setProgress(Math.round((loadedCount / frameCount) * 100));
                    if (loadedCount === frameCount) {
                        setIsLoading(false);
                        renderFrame(0); // Render first frame
                    }
                };

                img.onerror = () => {
                    // console.error(`Failed to load image: ${img.src}`);
                    // Fail silently to avoid spamming the console
                    loadedCount++;
                    if (loadedCount === frameCount) {
                        setIsLoading(false);
                        renderFrame(0);
                    }
                };

                images.push(img);
            }
            imagesRef.current = images;
        };

        const renderFrame = (index: number) => {
            const img = imagesRef.current[index];
            if (img && context) {
                canvas.width = window.innerWidth;
                canvas.height = window.innerHeight;

                // "Cover" behavior for canvas image
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;

                context.clearRect(0, 0, canvas.width, canvas.height);
                context.drawImage(img, x, y, img.width * scale, img.height * scale);
            }
        };

        loadImages();

        // GSAP ScrollTrigger
        const seq = { frame: 0 };

        if (triggerRef.current) {
            const tween = gsap.to(seq, {
                frame: frameCount - 1,
                snap: "frame",
                ease: "none",
                scrollTrigger: {
                    trigger: triggerRef.current,
                    start: "top top",
                    end: "+=400%", // Scroll distance matches overlay timeline
                    scrub: 0.5,
                    pin: true,
                    onUpdate: () => {
                        renderFrame(Math.round(seq.frame));
                    }
                }
            });

            return () => {
                tween.kill();
                ScrollTrigger.getAll().forEach(t => t.kill());
            };
        }

    }, [canvasRef, frameCount, folderPath, imageNamePrefix, fileExtension, triggerRef]);

    // Handle Resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current && imagesRef.current[0]) {
                // Re-render current frame if needed, mainly handled by onUpdate or next frame
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, [canvasRef]);

    return { isLoading, progress };
}
