'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Header() {
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems = [
        { label: 'Home', href: '#hero' },
        { label: 'Vision & Mission', href: '#vision' },
        { label: 'Services', href: '#services' },
        { label: 'Projects', href: '#projects' },
        { label: 'Experience', href: '#experience' },
        { label: 'Contact', href: '#contact' }
    ];

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMobileOpen(false);
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <header className="sticky top-0 z-50 bg-warm-brown/95 backdrop-blur-sm shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-20">
                    {/* Logo / Company Name */}
                    <Link href="/" className="nav-link flex items-center gap-3 shrink-0">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-secondary flex items-center justify-center">
                            <span className="text-warm-brown font-bold text-lg sm:text-xl" style={{ fontFamily: 'var(--font-serif)' }}>
                                M
                            </span>
                        </div>
                        <div className="hidden sm:block">
                            <p className="text-secondary font-bold text-sm sm:text-base leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>
                                Mudgal Heritage Conservation
                            </p>
                            <p className="text-stone-dark text-xs">Pvt. Ltd.</p>
                        </div>
                        <div className="sm:hidden">
                            <p className="text-secondary font-bold text-sm leading-tight" style={{ fontFamily: 'var(--font-serif)' }}>
                                MHC Pvt. Ltd.
                            </p>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-1">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="nav-link px-3 py-2 text-sm text-stone hover:text-secondary transition-colors rounded"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="lg:hidden p-2 text-stone hover:text-secondary transition-colors"
                        aria-label="Toggle menu"
                    >
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            {mobileOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Navigation */}
                {mobileOpen && (
                    <nav className="lg:hidden pb-4 border-t border-warm-brown-light">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="nav-link block px-3 py-2 text-sm text-stone hover:text-secondary transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                    </nav>
                )}
            </div>
        </header>
    );
}
