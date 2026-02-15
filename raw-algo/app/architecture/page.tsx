'use client';

import { SplineScene } from "@/components/ui/splite";
import { Card } from "@/components/ui/card";
import { Spotlight } from "@/components/ui/spotlight";
import { Header } from "@/components/layout/Header";
import { ChatInput } from "@/components/ui/chat-input";
import { toast } from "sonner";

export default function ArchitecturePage() {
    return (
        <main className="min-h-screen bg-black/[0.96] antialiased bg-grid-white/[0.02] relative overflow-hidden">
            <Header />

            {/* Background Spotlight */}
            <Spotlight
                className="-top-40 left-0 md:left-60 md:-top-20"
                fill="white"
            />

            <div className="flex flex-col h-full w-full pt-32">
                <section className="w-full h-screen relative flex items-center justify-center p-8">
                    <Card className="w-full h-[80vh] bg-black/[0.96] border-white/10 relative overflow-hidden ring-1 ring-white/10">
                        <div className="absolute inset-0 z-0">
                            <SplineScene
                                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                                className="w-full h-full"
                            />
                        </div>

                        <div className="relative z-10 p-8 md:p-12 pointer-events-none">
                            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 mb-4">
                                Why Choose Us / <br />
                                Technology Introduction
                            </h1>
                            <p className="text-neutral-300 text-lg leading-relaxed max-w-lg text-left mx-0">
                                We leverage generative design and AI algorithms to explore thousands of architectural possibilities, ensuring your property is optimized for space, light, and sustainability before the first brick is laid.
                            </p>
                        </div>
                    </Card>
                </section>

                {/* Footer / Chat Input Section */}
                <footer className="flex flex-col items-center justify-center w-full py-20 border-t border-neutral-800 bg-black mt-auto z-10 relative">
                    <div className="max-w-xl w-full px-4 mb-6 transition-all duration-300 ease-in-out hover:shadow-[0_0_20px_rgba(255,255,255,0.05)]">
                        <h3 className="text-white text-center mb-6 text-sm uppercase tracking-widest opacity-70">
                            Start a Conversation
                        </h3>
                        <ChatInput
                            onSend={() => toast.success("Message sent to our architects!")}
                            placeholder="Ask about our design process..."
                        />
                    </div>
                    <div className="text-neutral-600 text-xs mt-4">
                        Our AI design assistants are online.
                    </div>
                </footer>
            </div>
        </main>
    );
}
