import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface HeaderProps {
    theme?: 'light' | 'dark';
}

export function Header({ theme = 'dark' }: HeaderProps) {
    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Properties", href: "/properties" },
        { label: "Architecture", href: "/architecture" },
        { label: "Lifestyle", href: "/lifestyle" },
        { label: "Contact", href: "/consultation" }, // Updated to point to new consultation page
    ];

    const textColor = theme === 'light' ? 'text-charcoal' : 'text-white';
    const hoverColor = theme === 'light' ? 'hover:text-neutral-600' : 'hover:text-neutral-400';
    const mobileIconColor = theme === 'light' ? 'text-charcoal' : 'text-white';

    return (
        <header className={`fixed top-0 left-0 w-full z-[100] px-8 py-6 ${textColor} bg-black/50 backdrop-blur-md transition-colors duration-300 pointer-events-none`}>
            <div className="flex items-center justify-between max-w-[1920px] mx-auto">
                <Link href="/" className="text-2xl font-bold tracking-tighter pointer-events-auto">
                    RAW ALGO
                </Link>

                <nav className="hidden md:flex items-center gap-8 pointer-events-auto">
                    {navLinks.map((link) => (
                        <Link
                            key={link.label}
                            href={link.href}
                            className={`text-sm font-medium ${textColor} ${hoverColor} transition-colors uppercase tracking-wide`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                <div className="hidden md:block pointer-events-auto">
                    <Link href="/consultation">
                        <Button variant={theme === 'light' ? 'outline' : 'primary'}>
                            Book a Consultation
                        </Button>
                    </Link>
                </div>

                {/* Mobile Menu Icon Placeholder */}
                <button className={`md:hidden ${mobileIconColor} pointer-events-auto`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
                </button>
            </div>
        </header>
    );
}
