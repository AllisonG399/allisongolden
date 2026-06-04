"use client";

import { useEffect, useState } from "react";

export default function Navbar() {

    const navLinks = [
        { label: "Home", href: "#hero", active: true },
        { label: "Expertise", href: "#expertise" },
        { label: "Projects", href: "#projects" },
        { label: "Education", href: "#education" },
        { label: "Resume", href: "#resume" },
    ]

    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        // Navigation bar - fixed at the top of the page, with a transparent background and hidden on small screens (visible on medium and larger screens).
        <nav
            className={`fixed top-0 left-0 right-0 z-50 safe-top transition-all duration-500 hidden md:block transition-colors transition-backdrop-blur
            ${scrolled
                ? "bg-surface/70 backdrop-blur-md backdrop-saturate-150 border-b border-border/30 shadow-border/40 shadow-lg"
                : "bg-transparent"
            }`}
        >

            {/* Container for the navigation links, centered horizontally with padding on the sides. It uses flexbox to space the items evenly and align them vertically. */}
            <div className="xl:max-w-[80%] mx-auto px-4 sm:px-6 h-16 flex justify-between items-center relative z-50">

                {/*Main Navigation Link - "Meet Allison" - styled with a larger font size, bold weight, and a custom font. It also has a hover effect that underlines the text with a transition.*/}
                <a className="relative group min-h-[48px] flex items-center">
                    <span className="text-xl font-bold tracking-tight text-primaryText font-heading1">Meet Allison</span>
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-hover transition-all duration-300 group-hover:w-full"></span>
                </a>

                {/*Set of Navigation Links - */}
                <div className="flex items-center gap-3">

                    {/* Secondary Container - contains item spacing and styling for the navigation links. It has a rounded border and a semi-transparent background, with padding around the items. */}
                    <div className="nav-container">

                        {/* Navigation Links - styled as pill-shaped buttons with a transition for hover effects. The active link has a different background and text color, while inactive links change appearance on hover. */}
                        {navLinks.map((link) => (
                            <a
                            key={link.href}
                            href={link.href}
                            className={`nav-pill 
                                ${link.active ? 'nav-pill-active' : 'nav-pill-inactive'}`}
                            >
                                <span className="relative z-10">{link.label}</span>
                            </a>
                        ))}
                    </div>

                    {/* Call-to-Action Button - "Contact" - styled as a pill-shaped button with a semi-transparent background and a shadow. It has a hover effect that changes the background color, adds a shadow, and slightly scales the button up, with a transition for smoothness. */}
                    <a className="group relative ml-1 inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-6 text-sm font-heading1 text-surface font-bold transform transition-all duration-300 hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg hover:text-primaryText" tabIndex={0}>
                        <span className="absolute inset-0 bg-highlight rounded-full transition-all duration-300 group-hover:bg-hover/40"></span>
                        <span className="shimmer"></span>
                        <span className="relative z-10">Contact</span>
                    </a>
                </div>
            </div>
        </nav>
    
    );
}