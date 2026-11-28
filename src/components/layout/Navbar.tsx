"use client";

import { useEffect, useState } from "react";

export default function Navbar() {

    {/* Menu navigation links */}
    const navLinks = [
        { label: "Home", href: "#hero" },
        { label: "Expertise", href: "#expertise" },
        { label: "Projects", href: "#projects" },
        { label: "Education", href: "#education" },
        { label: "Resume", href: "#resume" },
    ]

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
                    ? (scrollTop / documentHeight) * 100
                    : 0;

            setScrolled(scrollTop > 10);
            setScrollProgress(progress);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => window.removeEventListener("scroll", handleScroll);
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

    return (

        // Navigation bar 
        <nav
            aria-label="Main navigation"
            className={`
                fixed top-0 left-0 right-0 z-50 safe-top hidden
                transition-all duration-500 transition-colors transition-backdrop-blur
                md:block
                ${scrolled
                    ? "bg-surface/70 backdrop-blur-md backdrop-saturate-150 border-b border-border/30 shadow-border/40 shadow-lg"
                    : "bg-transparent"
                }
            `}
        >

            {/* Scroll Progress Bar */}
            <div
                aria-hidden="true"
                className="absolute top-0 left-0 h-[3px] w-full origin-left bg-accent"
                style={{
                    transform: `scaleX(${scrollProgress / 100})`,
                }}
            />

            {/* Container for the navigation links */}
            <div className="2xl:max-w-[80%] mx-auto px-4 sm:px-6 h-16 flex justify-between items-center relative z-50">

                {/*Main Navigation Link - "Meet Allison" */}
                <a className="
                    relative group min-h-[48px] flex items-center cursor-pointer
                    "
                    href="#hero"
                >
                    <span className="
                        text-xl font-bold tracking-tight text-primaryText font-heading1
                        xl:text-2xl
                        "
                    >
                        Meet Allison
                    </span>
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-hover transition-all duration-300 group-hover:w-full"/>
                </a>

                {/* Navigation Links Container */}
                <div className="flex items-center gap-3">

                    {/* Secondary Container */}
                    <div className="nav-container">

                        {/* Navigation Links */}
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={`
                                    nav-pill
                                    ${activeSection === link.href.replace("#", "") 
                                        ? 'nav-pill-active' 
                                        : 'nav-pill-inactive'
                                    }
                                `}
                                aria-current={
                                    activeSection === link.href.replace("#", "")
                                    ? "page"
                                    : undefined
                                }
                            >
                                <span className="relative z-10">{link.label}</span>
                            </a>
                        ))}
                    </div>

                    {/* Call-to-Action Button - "Contact" */}
                    <a className="
                        group relative ml-1 inline-flex h-11 items-center justify-center overflow-hidden rounded-full px-6
                        cursor-pointer 
                        text-sm font-heading1 text-surface font-bold 
                        transform transition-all duration-300 
                        hover:scale-105 hover:-translate-y-0.5 hover:shadow-lg hover:text-primaryText
                        xl:text-base
                        " 
                        href="#contact"
                    >
                        <span className="absolute inset-0 bg-highlight rounded-full transition-all duration-300 group-hover:bg-hover/40"/>
                        <span className="shimmer"/>
                        <span className="relative z-10">
                            Contact
                        </span>
                    </a>
                </div>
            </div>
        </nav>
    
    );
}