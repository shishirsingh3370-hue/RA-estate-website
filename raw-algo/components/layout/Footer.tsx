"use client";

import Link from "next/link";

export function Footer() {
    return (
        <footer className="w-full bg-black text-white py-12 border-t border-neutral-800">
            <div className="max-w-[1920px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start">
                    <Link href="/" className="text-2xl font-bold tracking-tighter mb-2">
                        RAW ALGO
                    </Link>
                    <p className="text-xs text-neutral-500">
                        © {new Date().getFullYear()} Raw Algo Real Estate. All rights reserved.
                    </p>
                </div>

                <div className="flex gap-8 text-sm text-neutral-400">
                    <Link href="/properties" className="hover:text-white transition-colors">Properties</Link>
                    <Link href="/architecture" className="hover:text-white transition-colors">Architecture</Link>
                    <Link href="#" className="hover:text-white transition-colors">Legal</Link>
                </div>
            </div>
        </footer>
    );
}
