"use client";

/* Section links are plain <a> on purpose: they jump within the home page without
   Next.js client navigation, which would leave the navbar's section tracker stale. */
/* eslint-disable @next/next/no-html-link-for-pages */

import { useEffect, useState, useRef } from "react";
import { navLinks } from "@/data/navigation";

export default function MobileNavbar() {

    {/* State to track whether the mobile menu is open or closed. 
        When the menu is open, it prevents scrolling on the body to avoid background content from moving. */}
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "";
    }, [isMenuOpen]);

    {/* State to track whether the screen has been scrolled down.
        When the screen is scrolled down, it sets the nav bar background to white and blurred.
        When the screen is all the way at the top, the nav bar blends in with the background. */}
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    useEffect(() => {
        const handleScroll = () => {
            const scrollTop = window.scrollY;
            const documentHeight =
                document.documentElement.scrollHeight - window.innerHeight;

            const progress =
                documentHeight > 0
                    ? Math.min((scrollTop / documentHeight) * 100, 100)
                    : 0;

            setScrolled(scrollTop > 10);
            setScrollProgress(progress);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);


    {/* State to track what section is active on the screen.
        The current section active on the screen is highlighted in the menu. */}    
    const [activeSection, setActiveSection] = useState("hero");
    useEffect(() => {
        const sections = document.querySelectorAll("section[id]");

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            {
                rootMargin: "-25% 0px -50% 0px",
                threshold: 0,
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    {/* State to track "Meet Allison" click to resume to hero page
        On click hero is underlined */}
    const [clicked, setClicked] = useState(false);
    const handleClick = () => {
        setClicked(true);
        setIsMenuOpen(false)

        setTimeout(() => {
            setClicked(false);
        }, 500);
    };

    {/* Keyboard handling while the menu is open:
        - Escape closes the menu and puts focus back on the menu button
        - Tab / Shift+Tab cycle between the menu button and the menu links,
          so focus can't wander behind the blur overlay */}
    const buttonRef = useRef<HTMLButtonElement>(null);
    const menuRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
        if (!isMenuOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsMenuOpen(false);
                buttonRef.current?.focus();
                return;
            }

            if (e.key !== "Tab" || !buttonRef.current || !menuRef.current) return;

            const focusable = [
                buttonRef.current,
                ...Array.from(menuRef.current.querySelectorAll<HTMLElement>("a[href]")),
            ];
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            const active = document.activeElement as HTMLElement | null;

            if (!active || !focusable.includes(active)) {
                e.preventDefault();
                first.focus();
            } else if (e.shiftKey && active === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && active === last) {
                e.preventDefault();
                first.focus();
            }
        };

        document.addEventListener("keydown", handleKeyDown);

        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [isMenuOpen]);

    {/* Close the menu if the screen grows past the mobile breakpoint while it's open */}
    useEffect(() => {
        const media = window.matchMedia("(min-width: 768px)");
        const handleChange = () => {
            if (media.matches) setIsMenuOpen(false);
        };

        media.addEventListener("change", handleChange);
        return () => media.removeEventListener("change", handleChange);
    }, []);

    return (
        <>
            {/* Mobile Navigation bar */}
            <nav className={`
                    fixed top-0 left-0 right-0 z-50 safe-top 
                    transition-all duration-300 transition-colors transition-backdrop-blur
                    md:hidden
                    ${scrolled 
                        ? "bg-surface/70 backdrop-blur-md backdrop-saturate-150 border-b border-border/30 shadow-border/40 shadow-lg"
                        : "bg-transparent"
                    }
                `}
                aria-label="Mobile navigation"
            >

                {/* Scroll Progress Bar */}
                <div
                    aria-hidden="true"
                    className="
                        absolute top-0 left-0 h-[3px] w-full
                        origin-left pointer-events-none
                        bg-accent
                    "
                    style={{
                        transform: `scaleX(${scrollProgress / 100})`,
                    }}
                />
                
                {/* Container for the navigation links */}
                <div className="
                    px-4 h-16 z-50
                    border-none
                    flex justify-between items-center relative
                    "
                >

                    {/* Main Navigation Link - "Meet Allison" */}
                    <a
                        href="/#hero"
                        onClick={handleClick}
                        className="
                            relative min-h-[48px] flex items-center
                            focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight focus-visible:ring-offset-2
                        "
                    >
                        <span className="text-lg font-heading1 font-bold tracking-tight text-primaryText">
                            Meet Allison
                        </span>

                        <span
                            className={`
                                absolute bottom-0 left-0 h-0.5 
                                bg-hover
                                transition-all duration-500
                                ${clicked ? "w-full" : "w-0"}
                            `}
                        />
                    </a>

                    {/* Hamburger Menu Button */}
                    <button className="
                        touch-target relative h-12 w-12 flex items-center justify-center rounded-xl transition-colors
                        focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight focus-visible:ring-offset-2
                        " 
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-controls="mobile-menu"
                        aria-expanded={isMenuOpen}
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        ref={buttonRef}
                    >
                        {/* In Windows High Contrast (forced colors) mode, background colours are removed,
                            so the bars switch to the system ButtonText colour to stay visible. */}
                        <span aria-hidden="true" className="relative block w-6 h-6">
                            <span className={`
                                absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 
                                rounded-full bg-highlight forced-colors:forced-color-adjust-none forced-colors:bg-[ButtonText]
                                transition-transform duration-300
                                ${isMenuOpen ? "rotate-45" : "-translate-y-[-6px]"}
                                `}
                            />
                            <span className={`
                                absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 
                                rounded-full bg-highlight forced-colors:forced-color-adjust-none forced-colors:bg-[ButtonText]
                                transition-transform duration-300
                                ${isMenuOpen ? "scaleX-0 opacity-0" : "transform-none opacity-100"}
                                `}
                            />
                            <span className={`
                                absolute left-0 top-1/2 h-0.5 w-6 -translate-y-1/2 
                                rounded-full bg-highlight forced-colors:forced-color-adjust-none forced-colors:bg-[ButtonText]
                                transition-transform duration-300
                                ${isMenuOpen ? "rotate-[-45deg]" : "-translate-y-[6px]"}
                                `}
                            />
                        </span>
                    </button>
                </div>
            </nav>

        
            {/* Drop Down Menu */}
            {/* inert removes the closed menu's links from the Tab order and from screen readers.
                md:hidden keeps it out of the page entirely on larger screens. */}
            <div
                id="mobile-menu"
                ref={menuRef}
                inert={!isMenuOpen}
                className={`
                    fixed inset-x-0 top-16 z-40 overflow-hidden
                    md:hidden
                    bg-surface/80 backdrop-blur-xl shadow-xl 
                    rounded-b-3xl border-t border-border/50 
                    transition-all duration-300 
                    ${isMenuOpen
                        ? "translate-y-0 opacity-100"
                        : "-translate-y-4 opacity-0 pointer-events-none"
                    }
                `}
            >
                <nav 
                    className="flex flex-col p-4 gap-3"
                    aria-label="Mobile menu"
                >

                    {/* Navigation Links */}
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={`/${link.href}`}
                            aria-current={
                                activeSection === link.href.replace("#", "")
                                    ? "page"
                                    : undefined
                            }
                            onClick={() => setIsMenuOpen(false)}
                            className={`
                                block w-full py-2 px-6 rounded-2xl text-base transition-all duration-200 font-heading1
                                ${activeSection === link.href.replace("#", "")
                                    ? "bg-highlight/10 text-primaryText font-semibold"
                                    : "text-textMuted hover:text-primaryText hover:bg-hover/10"
                                }
                            `}
                        >
                            {link.label}
                        </a>
                    ))}

                    {/* Call-to-Action Button - "Get in touch" */}
                    <div className="w-full mt-2">
                        <a
                            href="/#contact"
                            onClick={() => setIsMenuOpen(false)}
                            className="
                                group relative block w-full text-center py-3 px-6 overflow-hidden
                                text-base font-semibold text-surface font-heading1
                                shadow-md bg-highlight rounded-2xl 
                                transition-all duration-300 
                                hover:-translate-y-0.5 hover:shadow-lg hover:text-primaryText hover:bg-hover
                            "
                        >
                            <span className="wideShimmer"/>
                            <span className="relative z-10">
                                Get in touch
                            </span>
                        </a>
                    </div>
                </nav>
            </div>

            {/* Blur Overlay */}
            <div
                className={`
                    fixed inset-0 z-30 bg-cardDark/20 backdrop-blur-sm transition-opacity duration-300 
                    ${isMenuOpen 
                        ? "opacity-100" 
                        : "opacity-0 pointer-events-none"
                    }
                `}
                onClick={() => setIsMenuOpen(false)}
                aria-hidden="true"
            />
        </>
    );
}