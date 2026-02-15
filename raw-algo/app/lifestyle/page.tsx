import { Header as Navbar } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function LifestylePage() {
    return (
        <div className="bg-charcoal min-h-screen text-white selection:bg-silver selection:text-charcoal uppercase">
            <Navbar />

            <main className="pt-24 pb-20">
                {/* Hero / Deep Dive */}
                <section className="min-h-[80vh] flex flex-col justify-center items-center px-[5vw] text-center">
                    <h1 className="text-[12vw] font-bold font-heading leading-none tracking-tighter mb-8">
                        LIFESTYLE
                    </h1>
                    <p className="text-xl md:text-2xl font-light text-silver max-w-2xl mx-auto normal-case">
                        Beyond architecture. A curation of existence.
                    </p>
                </section>

                {/* Section 1: The Raw Aesthetic */}
                <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-white/10">
                    <div className="relative h-[50vh] md:h-auto bg-neutral-800 overflow-hidden group">
                        {/* Placeholder for slow-motion video */}
                        <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 to-neutral-800 opacity-80" />
                        <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-100 transition-opacity duration-700">
                            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-105" />
                        </div>
                    </div>
                    <div className="flex flex-col justify-center p-[5vw] border-l border-white/10">
                        <h2 className="text-6xl font-bold font-heading mb-6 tracking-tight">THE RAW AESTHETIC</h2>
                        <p className="text-lg text-silver/80 font-light leading-relaxed normal-case">
                            Curated interior design principles focusing on concrete, glass, and light.
                            We strip away the non-essential to reveal the soul of structure.
                            Every beam, every shadow, every texture is intentional.
                        </p>
                    </div>
                </section>

                {/* Section 2: Smart Living */}
                <section className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-0 border-t border-white/10 bg-white text-charcoal">
                    <div className="flex flex-col justify-center p-[5vw] order-2 md:order-1">
                        <h2 className="text-6xl font-bold font-heading mb-6 tracking-tight">SMART LIVING</h2>
                        <p className="text-lg text-neutral-600 font-light leading-relaxed normal-case">
                            How our AI-driven architecture optimizes your daily routine.
                            Seamless integration of technology that anticipates your needs before you do.
                            Living spaces that adapt to your circadian rhythms and workflow.
                        </p>
                    </div>
                    <div className="relative h-[50vh] md:h-auto bg-neutral-200 order-1 md:order-2 overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-bl from-gray-200 to-white opacity-80" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1558002038-109177381792?auto=format&fit=crop&q=80')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700 scale-105" />
                        </div>
                    </div>
                </section>

                {/* Section 3: Global Neighborhoods */}
                <section className="py-32 px-[5vw] border-t border-white/10">
                    <h2 className="text-8xl font-bold font-heading mb-20 text-center tracking-tighter">GLOBAL HUBS</h2>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {['Tokyo', 'Berlin', 'Santorini'].map((city, i) => (
                            <div key={city} className="aspect-[3/4] relative group overflow-hidden border border-white/20">
                                <div className={`absolute inset-0 bg-neutral-900 transition-transform duration-700 ${i === 0 ? 'bg-[url("https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80")]' : i === 1 ? 'bg-[url("https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&q=80")]' : 'bg-[url("https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80")]'} bg-cover bg-center grayscale group-hover:grayscale-0 group-hover:scale-110`} />
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/0 transition-colors duration-500" />
                                <div className="absolute bottom-6 left-6">
                                    <h3 className="text-4xl font-bold font-heading">{city}</h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="h-[50vh] flex items-center justify-center border-t border-white/10">
                    <p className="text-silver/50 text-sm tracking-widest">EST. 2026 — RAW ALGO</p>
                </section>
            </main>

            <Footer />
        </div>
    );
}
