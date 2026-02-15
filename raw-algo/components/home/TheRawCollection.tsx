import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function TheRawCollection() {
    const collections = [
        {
            id: "monolith-01",
            title: "The Glass Monolith",
            location: "Berlin, Germany",
            specs: "12,500 sq ft | Glass + Anodized Aluminum",
            link: "/properties/glass-monolith",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
            span: "md:col-span-2",
        },
        {
            id: "villas-02",
            title: "Azure Horizon Villas",
            location: "Santorini, Greece",
            specs: "6 Beds | Smart Home Integration",
            link: "/properties/azure-villas",
            image: "/assets/santorini-villas.webp",
            span: "md:col-span-1",
        }
    ];

    return (
        <section className="bg-charcoal py-32 px-[5vw] text-white">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                <div>
                    <h2 className="text-6xl md:text-8xl font-bold font-heading tracking-tighter mb-4">
                        THE RAW <br /> COLLECTION
                    </h2>
                    <p className="text-silver text-lg max-w-md font-light">
                        Curated selection of algorithmic architecture.
                    </p>
                </div>
                <div className="mt-8 md:mt-0">
                    <Link href="/properties#glass-monolith" className="group flex items-center gap-2 text-white hover:text-silver transition-colors">
                        <span className="uppercase tracking-widest text-sm font-bold">View Details</span>
                        <ArrowUpRight className="w-5 h-5 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {collections.map((item) => (
                    <Link
                        key={item.id}
                        href={item.link}
                        className={`group relative w-full aspect-[16/9] overflow-hidden block ${item.span}`}
                    >
                        <div className="absolute inset-0 bg-neutral-900">
                            <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover transition-all duration-500 ease-out group-hover:scale-110 filter grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                            />
                            <div className="absolute inset-0 bg-black/40 group-hover:opacity-0 transition-opacity duration-500 ease-in-out" />
                        </div>

                        <div className="absolute bottom-0 left-0 p-8 w-full z-10 transition-transform duration-500 group-hover:-translate-y-2">
                            <div className="border-l border-white/50 pl-4">
                                <h3 className="text-3xl font-bold font-heading mb-2 leading-none">{item.title}</h3>
                                <p className="text-silver text-sm uppercase tracking-wider mb-1">{item.location}</p>
                                <p className="text-white/60 text-xs">{item.specs}</p>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
