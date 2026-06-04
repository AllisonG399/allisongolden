"use client";

import { useEffect, useState } from "react";

export default function MobileNavbar() {

    {/* State to track whether the mobile menu is open or closed. When the menu is open, it prevents scrolling on the body to avoid background content from moving. */}
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
    }, [isMenuOpen]);

    const navLinks = [
        { label: "Home", href: "#home", active: true },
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
        <>
            {/* Mobile Navigation bar - fixed at the top of the page, with a semi-transparent background and a blur effect. It is visible on small screens and hidden on medium and larger screens.*/}
            <nav className={`fixed top-0 left-0 right-0 z-50 safe-top transition-all duration-300 md:hidden transition-colors transition-backdrop-blur
                ${scrolled 
                    ? "bg-surface/70 backdrop-blur-md backdrop-saturate-150 border-b border-border/30 shadow-border/40 shadow-lg"
                    : "bg-transparent"
                }
                `}
            >
                
                {/* Container for the navigation links, centered horizontally with padding on the sides. It uses flexbox to space the items evenly and align them vertically. */}
                <div className="px-4 border-none h-16 flex justify-between items-center relative z-50">

                    {/*Main Navigation Link - "Meet Allison" - styled with a larger font size, bold weight, and a custom font. It also has a hover effect that underlines the text with a transition.*/}
                    <a className="relative group min-h-[48px] flex items-center" href="/">
                        <span className="text-lg font-heading1 font-bold tracking-tight text-primaryText">Meet Allison</span>
                        <span className="absolute -bottom-0 left-0 w-0 h-0.5 bg-hover transition-all duration-300 group-hover:w-full"></span>
                    </a>

                    {/* Hamburger Menu Button - styled as a square button with a semi-transparent background and a hover effect that changes the background color. It contains three horizontal lines that represent the menu icon. */}
                    <button className="touch-target relative h-12 w-12 flex items-center justify-center rounded-xl hover:bg-hover/20 transition-colors focus:outline-none focus:ring-2 focus:ring-highlight/30" 
                        aria-label="Open menu" 
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu" 
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <div className="relative w-6 h-6">
                            <span className={`absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 rounded-full bg-highlight transition-transform duration-300
                                ${isMenuOpen ? "rotate-45" : "-translate-y-[-6px]"}
                                `}
                            />
                            <span className={`absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 rounded-full bg-highlight transition-transform duration-300
                                ${isMenuOpen ? "scaleX-0 opacity-0" : "transform-none opacity-100"}
                                `}
                            />
                            <span className={`absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 rounded-full bg-highlight transition-transform duration-300
                                ${isMenuOpen ? "rotate-[-45deg]" : "-translate-y-[6px]"}
                                `}
                            />
                        </div>
                    </button>
                </div>
            </nav>

        
            {/* Mobile Menu - a dropdown menu that appears when the hamburger button is clicked. It contains the same navigation links as the desktop navbar, styled as block elements with padding and rounded corners. The menu has a semi-transparent background and a blur effect, with a transition for smooth opening and closing. */}
            <div 
                id="mobile-menu"
                className={`fixed inset-x-0 top-16 z-40 bg-surface/80 backdrop-blur-xl shadow-xl overflow-hidden rounded-b-3xl border-t border-border/50 transition-all duration-300 ${
                isMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-4 opacity-0 pointer-events-none"
                }`}
            >
                <nav className="flex flex-col p-4 gap-3">

                    {/* Navigation Links - styled as block elements with padding and rounded corners. The active link has a different background color and font weight, while the inactive links have a hover effect that changes the text color and background. */}
                    {navLinks.map((link) => (
                        <a
                        key={link.href}
                        href={link.href}
                        className={`block w-full py-2 px-6 rounded-2xl text-base transition-all duration-200 font-heading1
                            ${
                            link.active
                                ? "bg-highlight/10 text-primaryText font-semibold"
                                : "text-textMuted hover:text-primaryText hover:bg-hover/10"
                            }
                        `}
                        >
                            {link.label}
                        </a>
                    ))}

                    {/* Call-to-Action Button - "Get in touch" - styled as a block element with padding, rounded corners, and a shadow. It has a hover effect that changes the background color and slightly scales the button down, with a transition for smoothness. */}
                    <div className="w-full mt-2">
                        <a
                        href="#contact"
                        aria-label="Get in touch"
                        className="group relative block w-full text-center py-3 px-6 rounded-2xl text-base font-semibold bg-highlight text-surface shadow-md transition-all font-heading1 duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:text-primaryText hover:bg-hover overflow-hidden"
                        >
                            <span className="wideShimmer"></span>

                            <span className="relative z-10">Get in touch</span>
                        </a>
                    </div>
                </nav>
            </div>

            {/* Overlay - a semi-transparent layer that covers the rest of the page when the mobile menu is open, preventing interaction with background content and adding a blur effect. It has a transition for smooth appearance and disappearance. */}
            <div
                className={`fixed inset-0 z-30 bg-cardDark/20 backdrop-blur-sm transition-opacity duration-300 ${
                    isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                }`}
                onClick={() => setIsMenuOpen(false)}
            />

                    
        </>
        

    );
}