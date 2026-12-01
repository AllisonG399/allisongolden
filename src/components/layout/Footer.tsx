"use client";

/* Section links are plain <a> on purpose: they jump within the home page without
   Next.js client navigation, which would leave the navbar's section tracker stale. */
/* eslint-disable @next/next/no-html-link-for-pages */

import { useEffect, useState } from "react";
import TypingText from "@/components/ui/TypingText";
import PrivacyPolicy from "@/components/ui/PrivacyPolicy";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileArrowDown, faBars, faBookOpen, faLocationArrow, faCode, faLocationDot, faCalendarDays} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {

    const [isNavOpen, setIsNavOpen] = useState(false);
    const [isProjectsOpen, setIsProjectsOpen] = useState(false);
    const [isConnectOpen, setIsConnectOpen] = useState(false);
    
    const [isDesktop, setIsDesktop] = useState(false);
    useEffect(() => {
        const media = window.matchMedia("(min-width: 768px)");
        
        const update = () => setIsDesktop(media.matches);

        update();
        media.addEventListener("change", update);
        return () => media.removeEventListener("change", update);
    }, []);
    
    return (
        <>
            {/* Footer */}
            <footer 
                className="
                    px-4 py-4 mt-24 w-full h-full
                    bg-surface/70 backdrop-blur-md backdrop-saturate-150 
                    border-t border-border/30 
                    shadow-border/40 shadow-lg
                "
            >

                <div className="xl:flex xl:justify-center">

                    {/* Row 1 - Main Info */}
                    <div className="
                        flex flex-col w-full h-full 
                        md:flex-row md:items-start md:justify-around
                        2xl:max-w-[80%]
                        "
                    >

                        {/* Column 1 - Name & Links */}
                        <div className="
                            md:basis-1/3 md:min-w-0
                            "
                        >

                            {/* Photo and Name */}
                            <div className="
                                flex flex-row items-center gap-3
                                md:items-center md:justify-start 
                                lg:items-start
                                "
                            >

                                <img 
                                    src="/favicons/favicon_96x96.png"
                                    alt=""
                                    aria-hidden="true"
                                    className="
                                        w-[45px] h-[45px]
                                    "
                                />

                                <div className="
                                    "
                                >
                                    <p className="
                                        text-primaryText text-lg font-heading2 font-bold uppercase
                                        md:text-xl
                                        "
                                    >
                                        Allison Golden
                                    </p>

                                    <div className="flex flex-row items-start gap-1
                                        md:hidden lg:flex
                                        "
                                    >
                                        <p className="
                                            text-accent text-xs font-heading1 font-semibold uppercase
                                            md:text-sm
                                            "
                                        >
                                            Aspiring
                                        </p>

                                        <p className="
                                            text-accent text-xs font-heading1 font-semibold uppercase
                                            md:text-sm
                                            "
                                        >
                                            <TypingText phrases={["Web Developer.", "Android Developer.", "Software Engineer."]} />
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="
                                flex flex-row items-start gap-1 
                                mt-3 hidden
                                md:flex 
                                lg:hidden
                                "
                            >
                                <p 
                                    className="
                                        text-accent text-sm font-heading1 font-semibold uppercase
                                    "
                                    aria-hidden="true"
                                >
                                    Aspiring
                                </p>

                                <p 
                                    className="
                                        text-accent text-sm font-heading1 font-semibold uppercase
                                    "
                                    aria-hidden="true"
                                >
                                    <TypingText phrases={["Web Developer.", "Android Developer.", "Software Engineer."]} />
                                </p>

                                <span className="sr-only">
                                    Aspiring Web Developer, Android Developer, and Software Engineer.
                                </span>
                            </div>

                            {/* Horizontal Divider */}
                            <div
                                aria-hidden="true"
                                className={`
                                    relative w-full h-[2.5px] overflow-hidden
                                    mt-2 mb-2
                                    transition-opacity duration-100
                                    md:hidden md:h-[2.5px]
                                `}
                            >

                                {/* Base Line */}
                                <div className="absolute inset-0 bg-border/20"/>

                                {/* Moving Shine */}
                                <div
                                    className="
                                        absolute top-0 left-[-30%]
                                        h-full w-1/2
                                        bg-gradient-to-r
                                        from-transparent
                                        via-accent/40
                                        to-transparent
                                        blur-[1px]
                                        divider-slide
                                    "
                                />

                            </div>

                            {/* Description & Links */}
                            <div className="
                                flex flex-col w-full items-center
                                md:items-start md:mt-4
                                lg:mt-6
                                "
                            >

                                {/* Description */}
                                <p className="
                                    w-[70%] 
                                    text-textMuted text-xs font-body text-center
                                    md:text-start md:w-[80%] md:text-sm
                                    "
                                >
                                    Passionate about building impactful solutions through code, design, and problem-solving.
                                </p>

                                {/* Links */}
                                <div className="
                                    mt-4 flex flex-row gap-5
                                    md:mt-6
                                    "
                                >
                                    {/* GitHub Page */}
                                    <a
                                        href="https://github.com/AllisonG399"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Visit Allison Golden's Github Page (opens in a new tab)"
                                        className="
                                            group
                                            transition-all duration-300 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon 
                                            icon={faGithub}
                                            aria-hidden="true"
                                            className="
                                                text-2xl text-highlight
                                                md:group-hover:text-cardDark
                                                transition-all duration-300 ease-in-out
                                            "
                                        />
                                    </a>

                                    {/* LinkedIn Page */}
                                    <a
                                        href="https://www.linkedin.com/in/allison-golden301"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Visit Allison Golden's LinkedIn Page (opens in a new tab)"
                                        className="
                                            group
                                            transition-all duration-300 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faSquareLinkedin}
                                            aria-hidden="true"
                                            className="
                                                text-2xl text-highlight
                                                md:group-hover:text-cardDark
                                                transition-all duration-300 ease-in-out
                                            "
                                        />
                                    </a>

                                    {/* Email */}
                                    <a
                                        href="mailto:adgolden301@gmail.com"
                                        aria-label="Send an Email to Allison Golden"
                                        className="
                                            group
                                            transition-all duration-300 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faEnvelope}
                                            aria-hidden="true"
                                            className="
                                                text-2xl text-highlight
                                                md:group-hover:text-cardDark
                                                transition-all duration-300 ease-in-out
                                            "
                                        />
                                    </a>

                                    {/* Download Resume */}
                                    <a
                                        href="/documents/Golden_Allison_Resume.pdf"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="View Allison Golden's Resume in a new tab"
                                        className="
                                            group
                                            transition-all duration-300 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faFileArrowDown}
                                            aria-hidden="true"
                                            className="
                                                text-2xl text-highlight
                                                md:group-hover:text-cardDark
                                                transition-all duration-300 ease-in-out
                                            "
                                        />
                                    </a>
                                </div>

                            </div>
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden md:block md:shrink-0 w-[1px] self-stretch bg-accent/20 rounded-full" aria-hidden="true" />


                        {/* Column 2 - Navigation */}
                        <div className="
                            mt-6 px-6
                            md:mt-0 md:px-0
                            "
                        >
                            {/* Small screens: a toggle button inside the heading.
                                Medium +: the section is always open, so it's a plain heading (no button to tab to). */}
                            <h2 id="footer-navigation-heading">
                                <button
                                    type="button"
                                    onClick={() => setIsNavOpen(!isNavOpen)}
                                    className="
                                        w-full
                                        md:hidden
                                    "
                                    aria-expanded={isNavOpen}
                                    aria-controls="footer-navigation"
                                >

                                    <span className="
                                            flex flex-row items-center justify-between
                                            w-full
                                        "
                                    >

                                        {/* Start of Container */}
                                        <span className="
                                                flex gap-3 justify-start items-center
                                            "
                                        >
                                            {/* Image */}
                                            <FontAwesomeIcon
                                                icon={faBars}
                                                className="
                                                    text-base text-highlight
                                                    md:text-lg md:hidden
                                                "
                                                aria-hidden="true"
                                            />

                                            {/* Header */}
                                            <span className="nav-headers">
                                                Navigation
                                            </span>
                                        </span>

                                        {/* Down Arrow */}
                                        <svg
                                            className={`w-5 h-5 text-highlight transition-transform duration-300
                                                md:hidden
                                                ${isNavOpen ? "rotate-180" : ""
                                            }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </span>
                                </button>

                                <span className="hidden md:block nav-headers">
                                    Navigation
                                </span>
                            </h2>

                            {/* Divider Line */}
                            <div className="h-[0.5px] w-full bg-accent/20 rounded-full mt-2 md:hidden" aria-hidden="true"/>

                            {/* Hidden Content */}
                            <div 
                                className={`
                                    flex flex-col gap-2
                                    overflow-hidden ps-8
                                    transition-all duration-300
                                    md:max-h-none md:mt-3 md:ps-0
                                    ${isNavOpen ? "max-h-64 mt-3" : "max-h-0"}
                                `}
                                id="footer-navigation"
                                role="region"
                                aria-labelledby="footer-navigation-heading"
                                inert={!isNavOpen && !isDesktop}
                            >

                                {/* Home */}
                                <a
                                    href="/#hero"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                    aria-label="Navigate to Home section"
                                >
                                    Home
                                </a>

                                {/* Expertise */}
                                <a
                                    href="/#expertise"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                    aria-label="Navigate to Expertise section"
                                >
                                    Expertise
                                </a>

                                {/* Projects */}
                                <a
                                    href="/#projects"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                    aria-label="Navigate to Projects section"
                                >
                                    Projects
                                </a>

                                {/* Education */}
                                <a
                                    href="/#education"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                    aria-label="Navigate to Education section"
                                >
                                    Education
                                </a>

                                {/* Resume */}
                                <a
                                    href="/#resume"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                    aria-label="Navigate to Resume section"
                                >
                                    Resume
                                </a>

                                {/* Contact */}
                                <a
                                    href="/#contact"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                    aria-label="Navigate to Contact section"
                                >
                                    Contact
                                </a>

                            </div>
                            
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden md:block md:shrink-0 w-[1px] self-stretch bg-accent/20 rounded-full" aria-hidden="true" />

                        {/* Column 3 - Projects */}
                        <div className="
                            mt-3 px-6
                            md:mt-0 md:px-0
                            "
                        >
                            {/* Small screens: a toggle button inside the heading.
                                Medium +: the section is always open, so it's a plain heading (no button to tab to). */}
                            <h2 id="footer-projects-heading">
                                <button
                                    type="button"
                                    onClick={() => setIsProjectsOpen(!isProjectsOpen)}
                                    className="
                                        w-full
                                        md:hidden
                                    "
                                    aria-expanded={isProjectsOpen}
                                    aria-controls="footer-projects"
                                >
                                    <span className="
                                            flex flex-row items-center justify-between
                                            w-full
                                        "
                                    >

                                        {/* Start of Container */}
                                        <span className="
                                                flex gap-3 justify-start items-center
                                            "
                                        >
                                            {/* Image */}
                                            <FontAwesomeIcon
                                                icon={faBookOpen}
                                                className="
                                                    text-base text-highlight
                                                    md:text-lg md:hidden
                                                "
                                                aria-hidden="true"
                                            />

                                            {/* Header */}
                                            <span className="nav-headers">
                                                Projects
                                            </span>
                                        </span>

                                        {/* Down Arrow */}
                                        <svg
                                            className={`w-5 h-5 text-highlight transition-transform duration-300
                                                md:hidden
                                                ${isProjectsOpen ? "rotate-180" : ""
                                            }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </span>
                                </button>

                                <span className="hidden md:block nav-headers">
                                    Projects
                                </span>
                            </h2>

                            {/* Divider Line */}
                            <div className="h-[0.5px] w-full bg-accent/20 rounded-full mt-2 md:hidden" aria-hidden="true"/>

                            {/* Hidden Content */}
                            <div 
                                className={`
                                    flex flex-col gap-2
                                    overflow-hidden ps-8
                                    transition-all duration-300
                                    md:max-h-none md:mt-3 md:ps-0
                                    ${isProjectsOpen ? "max-h-64 mt-3" : "max-h-0"}
                                `}
                                id="footer-projects"
                                role="region"
                                aria-labelledby="footer-projects-heading"
                                inert={!isProjectsOpen && !isDesktop}
                            >

                                {/* BoothBuddy */}
                                <a
                                    href="/#boothbuddy"
                                    className="nav-links"
                                    aria-label="Navigate to project BoothBuddy"
                                >
                                    BoothBuddy
                                </a>

                                {/* Love Story */}
                                <a
                                    href="/#lovestory"
                                    className="
                                        nav-links
                                    "
                                    aria-label="Navigate to project Love Story"
                                >
                                    Love Story
                                </a>
                            </div>

                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden md:block md:shrink-0 w-[1px] self-stretch bg-accent/20 rounded-full" aria-hidden="true" />

                        {/* Column 4 - Connect */}
                        <div className="
                            mt-3 px-6
                            md:mt-0 md:px-0
                            "
                        >
                            {/* Small screens: a toggle button inside the heading.
                                Medium +: the section is always open, so it's a plain heading (no button to tab to). */}
                            <h2 id="footer-connect-heading">
                                <button
                                    type="button"
                                    onClick={() => setIsConnectOpen(!isConnectOpen)}
                                    className="
                                        w-full
                                        md:hidden
                                    "
                                    aria-expanded={isConnectOpen}
                                    aria-controls="footer-connect"
                                >
                                    <span className="
                                            flex flex-row items-center justify-between
                                            w-full
                                        "
                                    >

                                        {/* Start of Container */}
                                        <span className="
                                                flex gap-3 justify-start items-center
                                            "
                                        >
                                            {/* Image */}
                                            <FontAwesomeIcon
                                                icon={faLocationArrow}
                                                className="
                                                    text-base text-highlight
                                                    md:text-lg md:hidden
                                                "
                                                aria-hidden="true"
                                            />

                                            {/* Header */}
                                            <span className="nav-headers">
                                                Connect
                                            </span>
                                        </span>

                                        {/* Down Arrow */}
                                        <svg
                                            className={`w-5 h-5 text-highlight transition-transform duration-300
                                                md:hidden
                                                ${isConnectOpen ? "rotate-180" : ""
                                            }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            aria-hidden="true"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </span>
                                </button>

                                <span className="hidden md:block nav-headers">
                                    Connect
                                </span>
                            </h2>

                            {/* Hidden Content */}
                            <div 
                                className={`
                                    flex flex-col gap-2
                                    overflow-hidden ps-8
                                    transition-all duration-300
                                    md:max-h-none md:mt-3 md:ps-0
                                    ${isConnectOpen ? "max-h-64 mt-3" : "max-h-0"}
                                `}
                                id="footer-connect"
                                role="region"
                                aria-labelledby="footer-connect-heading"
                                inert={!isConnectOpen && !isDesktop}
                            >

                                {/* Email */}
                                <div className="flex flex-row gap-2">
                                    <FontAwesomeIcon
                                        icon={faEnvelope}
                                        className="
                                            text-base text-accent/90
                                        "
                                        aria-hidden="true"
                                    />

                                    <p className="text-textMuted text-sm font-body">
                                        adgolden301@gmail.com
                                    </p>
                                </div>

                                {/* Location */}
                                <div className="flex flex-row gap-2">
                                    <FontAwesomeIcon
                                        icon={faLocationDot}
                                        className="
                                            text-base text-accent/90
                                        "
                                        aria-hidden="true"
                                    />

                                    <p className="text-textMuted text-sm font-body">
                                        United States, Missouri
                                    </p>
                                </div>

                                {/* Open Availability */}
                                <div className="flex flex-row gap-2">
                                    <FontAwesomeIcon
                                        icon={faCalendarDays}
                                        className="
                                            text-base text-accent/90
                                        "
                                        aria-hidden="true"
                                    />

                                    <p className="text-textMuted text-sm font-body">
                                        Open to Opportunities
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>
                </div>

                {/* Horizontal Divider */}
                <div
                    className={`
                        relative w-full h-[2.5px] md:h-[2.5px] overflow-hidden
                        transition-opacity duration-100
                        mt-6 mb-2
                        md:mt-10
                    `}
                    aria-hidden="true"
                >

                    {/* Base Line */}
                    <div className="absolute inset-0 bg-border/20" />

                    {/* Moving Shine */}
                    <div
                        className="
                            absolute top-0 left-[-30%]
                            h-full w-1/2
                            bg-gradient-to-r
                            from-transparent
                            via-accent/40
                            to-transparent
                            blur-[1px]
                            divider-slide
                        "
                    />

                </div>

                {/* Row 2 - Copyright */}
                <div className="
                    flex flex-col items-center
                    md:flex-row md:justify-between md:px-6 md:py-2
                    xl:px-12
                    "
                >
                    <p className="
                        text-textMuted text-xs font-body
                        "
                    >
                       © 2026 Allison Golden. All rights reserved.
                       <span aria-hidden="true" className="mx-2">·</span>
                       <PrivacyPolicy />
                    </p>

                    <div 
                        className="
                            flex flex-row gap-1 justify-center items-center
                            mt-2 md:mt-0
                        "
                    >
                        
                        <FontAwesomeIcon
                            icon={faCode}
                            className="
                                text-base text-accent
                                md:text-lg
                            "
                            aria-hidden="true"
                        />

                        <p 
                            className="
                                text-accent text-xs font-heading1 uppercase font-semibold
                                text-center
                            "
                        >
                            Built with passion. Coded with purpose.
                        </p>

                    </div>
                </div>

            </footer>
        </>
    );
}