"use client";

import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileArrowDown, faBars, faBookOpen, faLocationArrow, faCode, faLocationDot, faCalendarDays} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {

    const [isNavOpen, setIsNavOpen] = useState(false);
    const [isProjectsOpen, setIsProjectsOpen] = useState(false);
    const [isConnectOpen, setIsConnectOpen] = useState(false);
    
    return (
        <>
            {/* Footer - fixed at the bottom of the page, with a semi-transparent background and a blur effect. It is visible on all screen sizes. */}
            <footer className="
                bg-surface/70 backdrop-blur-md backdrop-saturate-150 
                border-t border-border/30 shadow-border/40 shadow-lg
                px-4 py-4 mt-24 w-full h-full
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
                                md:items-center md:justify-start lg:items-start
                                "
                            >

                                <img 
                                    src="favicon_96x96.png"
                                    alt="Allison Golden's Initials Logo"
                                    className="
                                        w-[45px] h-[45px]
                                    "
                                />

                                <div className="
                                    "
                                >
                                    <span className="
                                        text-primaryText text-lg font-heading2 font-bold uppercase
                                        md:text-xl
                                        "
                                    >
                                        Allison Golden
                                    </span>

                                    <div className="flex flex-row items-start gap-1
                                        md:hidden lg:flex
                                        "
                                    >
                                        <h1 className="
                                            text-accent text-xs font-heading1 font-semibold uppercase
                                            md:text-sm
                                            "
                                        >
                                            Aspiring
                                        </h1>

                                        <h1 className="
                                            text-accent text-xs font-heading1 font-semibold uppercase
                                            md:text-sm
                                            "
                                        >
                                            <TypeAnimation
                                                sequence={[
                                                "Web Developer.", 2000,
                                                "Android Developer.", 2000,
                                                "Software Engineer.", 2000,
                                                ]}
                                                speed={50}
                                                repeat={Infinity}
                                            />
                                        </h1>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-row items-start gap-1 mt-3
                                hidden md:flex lg:hidden
                                "
                            >
                                <h1 className="
                                    text-accent text-sm font-heading1 font-semibold uppercase
                                    "
                                >
                                    Aspiring
                                </h1>

                                <h1 className="
                                    text-accent text-sm font-heading1 font-semibold uppercase
                                    "
                                >
                                    <TypeAnimation
                                        sequence={[
                                        "Web Developer.", 2000,
                                        "Android Developer.", 2000,
                                        "Software Engineer.", 2000,
                                        ]}
                                        speed={50}
                                        repeat={Infinity}
                                    />
                                </h1>
                            </div>

                            {/* Horizontal Divider */}
                            <div
                                className={`
                                    relative w-full h-[2.5px] md:h-[2.5px] overflow-hidden
                                    transition-opacity duration-100
                                    mt-2 mb-2
                                    md:hidden
                                `}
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
                                        animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                                        md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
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
                                <span className="
                                    text-textMuted text-xs font-body text-center
                                    w-[70%] 
                                    md:text-start md:w-[80%] md:text-sm
                                    "
                                >
                                    Passionate about building impactful solutions through code, design, and problem-solving.
                                </span>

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
                                        aria-label="Visit my Github Page"
                                        className="
                                            group
                                            transition-all duration-500 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon 
                                            icon={faGithub}
                                            className="
                                                text-2xl text-highlight
                                                group-hover:text-3xl group-hover:text-hover/40
                                                transition-all duration-500 ease-in-out
                                            "
                                        />
                                    </a>

                                    {/* LinkedIn Page */}
                                    <a
                                        href="https://www.linkedin.com/in/allison-golden301"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label="Visit my LinkedIn Page"
                                        className="
                                            group
                                            transition-all duration-500 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faSquareLinkedin}
                                            className="
                                                text-2xl text-highlight
                                                group-hover:text-3xl group-hover:text-hover/40
                                                transition-all duration-500 ease-in-out
                                            "
                                        />
                                    </a>

                                    {/* Email */}
                                    <a
                                        href="mailto:adgolden301@gmail.com"
                                        aria-label="Send an Email"
                                        className="
                                            group
                                            transition-all duration-500 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faEnvelope}
                                            className="
                                                text-2xl text-highlight
                                                group-hover:text-3xl group-hover:text-hover/40
                                                transition-all duration-500 ease-in-out
                                            "
                                        />
                                    </a>

                                    {/* Download Resume */}
                                    <a
                                        href="/resume.pdf"
                                        download="Golden_Allison_Resume.pdf"
                                        aria-label="Download my Resume"
                                        className="
                                            group
                                            transition-all duration-500 ease-in-out
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faFileArrowDown}
                                            className="
                                                text-2xl text-highlight
                                                group-hover:text-3xl group-hover:text-hover/40
                                                transition-all duration-500 ease-in-out
                                            "
                                        />
                                    </a>
                                </div>

                            </div>
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden md:block md:shrink-0 w-[1px] self-stretch bg-accent/20 rounded-full" />


                        {/* Column 2 - Navigation */}
                        <div className="
                            mt-6 px-6
                            md:mt-0 md:px-0
                            "
                        >
                            <button
                                onClick={() => setIsNavOpen(!isNavOpen)}
                                className="
                                    w-full
                                    md:pointer-events-none
                                "
                            >

                                <div className="
                                        flex flex-row items-center justify-between
                                        w-full
                                    "
                                >

                                    {/* Start of Container */}
                                    <div className="
                                            flex gap-3 justify-start items-center
                                        "
                                    >
                                        {/* Image */}
                                        <div className="md:hidden">
                                            <FontAwesomeIcon
                                                icon={faBars}
                                                className="
                                                    text-base text-highlight
                                                    md:text-lg
                                                "
                                            />
                                        </div>

                                        {/* Header */}
                                        <span className="
                                                nav-headers
                                            "
                                        >
                                            Navigation
                                        </span>
                                    </div>

                                    {/* Down Arrow */}
                                    <svg
                                        className={`w-5 h-5 text-highlight transition-transform duration-300
                                            md:hidden
                                            ${isNavOpen ? "rotate-180" : ""
                                        }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </button>

                            {/* Divider Line */}
                            <div className="h-[0.5px] w-full bg-accent/20 rounded-full mt-2 md:hidden"/>

                            {/* Hidden Content */}
                            <div className={`
                                    flex flex-col gap-2
                                    overflow-hidden ps-8
                                    transition-all duration-300
                                    md:max-h-none md:mt-3 md:ps-0
                                    ${isNavOpen ? "max-h-64 mt-3" : "max-h-0"}
                                `}
                            >

                                {/* Home */}
                                <a
                                    href="#hero"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                >
                                    Home
                                </a>

                                {/* Expertise */}
                                <a
                                    href="#expertise"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                >
                                    Expertise
                                </a>

                                {/* Projects */}
                                <a
                                    href="#projects"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                >
                                    Projects
                                </a>

                                {/* Education */}
                                <a
                                    href="#education"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                >
                                    Education
                                </a>

                                {/* Resume */}
                                <a
                                    href="#resume"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                >
                                    Resume
                                </a>

                                {/* Contact */}
                                <a
                                    href="#contact"
                                    className="
                                        nav-links
                                    "
                                    onClick={() => setIsNavOpen(false)}
                                >
                                    Contact
                                </a>

                            </div>
                            
                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden md:block md:shrink-0 w-[1px] self-stretch bg-accent/20 rounded-full" />

                        {/* Column 3 - Projects */}
                        <div className="
                            mt-3 px-6
                            md:mt-0 md:px-0
                            "
                        >
                            <button
                                onClick={() => setIsProjectsOpen(!isProjectsOpen)}
                                className="
                                    w-full
                                    md:pointer-events-none
                                "
                            >
                                <div className="
                                        flex flex-row items-center justify-between
                                        w-full
                                    "
                                >

                                    {/* Start of Container */}
                                    <div className="
                                            flex gap-3 justify-start items-center
                                        "
                                    >
                                        {/* Image */}
                                        <div className="md:hidden">
                                            <FontAwesomeIcon
                                                icon={faBookOpen}
                                                className="
                                                    text-base text-highlight
                                                    md:text-lg
                                                "
                                            />
                                        </div>

                                        {/* Header */}
                                        <span className="
                                                nav-headers
                                            "
                                        >
                                            Projects
                                        </span>
                                    </div>

                                    {/* Down Arrow */}
                                    <svg
                                        className={`w-5 h-5 text-highlight transition-transform duration-300
                                            md:hidden
                                            ${isProjectsOpen ? "rotate-180" : ""
                                        }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </button>

                            {/* Divider Line */}
                            <div className="h-[0.5px] w-full bg-accent/20 rounded-full mt-2 md:hidden"/>

                            {/* Hidden Content */}
                            <div className={`
                                    flex flex-col gap-2
                                    overflow-hidden ps-8
                                    transition-all duration-300
                                    md:max-h-none md:mt-3 md:ps-0
                                    ${isProjectsOpen ? "max-h-64 mt-3" : "max-h-0"}
                                `}
                            >

                                {/* BoothBuddy */}
                                <a
                                    href="#boothbuddy"
                                    className="nav-links"
                                >
                                    BoothBuddy
                                </a>

                                {/* Love Story */}
                                <a
                                    href="#lovestory"
                                    className="
                                        nav-links
                                    "
                                >
                                    Love Story
                                </a>
                            </div>

                        </div>

                        {/* Vertical Divider */}
                        <div className="hidden md:block md:shrink-0 w-[1px] self-stretch bg-accent/20 rounded-full" />

                        {/* Column 4 - Connect */}
                        <div className="
                            mt-3 px-6
                            md:mt-0 md:px-0
                            "
                        >
                            <button
                                onClick={() => setIsConnectOpen(!isConnectOpen)}
                                className="
                                    w-full
                                    md:pointer-events-none
                                "
                            >
                                <div className="
                                        flex flex-row items-center justify-between
                                        w-full
                                    "
                                >

                                    {/* Start of Container */}
                                    <div className="
                                            flex gap-3 justify-start items-center
                                        "
                                    >
                                        {/* Image */}
                                        <div className="md:hidden">
                                            <FontAwesomeIcon
                                                icon={faLocationArrow}
                                                className="
                                                    text-base text-highlight
                                                    md:text-lg
                                                "
                                            />
                                        </div>

                                        {/* Header */}
                                        <span className="
                                                nav-headers
                                            "
                                        >
                                            Connect
                                        </span>
                                    </div>

                                    {/* Down Arrow */}
                                    <svg
                                        className={`w-5 h-5 text-highlight transition-transform duration-300
                                            md:hidden
                                            ${isConnectOpen ? "rotate-180" : ""
                                        }`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M19 9l-7 7-7-7"
                                        />
                                    </svg>
                                </div>
                            </button>

                            {/* Hidden Content */}
                            <div className={`
                                    flex flex-col gap-2
                                    overflow-hidden ps-8
                                    transition-all duration-300
                                    md:max-h-none md:mt-3 md:ps-0
                                    ${isConnectOpen ? "max-h-64 mt-3" : "max-h-0"}
                                `}
                            >

                                {/* Email */}
                                <div className="flex flex-row gap-2">
                                    <FontAwesomeIcon
                                        icon={faEnvelope}
                                        className="
                                            text-base text-accent/90
                                        "
                                    />

                                    <span className="text-textMuted text-sm font-body">
                                        adgolden301@gmail.com
                                    </span>
                                </div>

                                {/* Location */}
                                <div className="flex flex-row gap-2">
                                    <FontAwesomeIcon
                                        icon={faLocationDot}
                                        className="
                                            text-base text-accent/90
                                        "
                                    />

                                    <span className="text-textMuted text-sm font-body">
                                        United States, Missouri
                                    </span>
                                </div>

                                {/* Open Availability */}
                                <div className="flex flex-row gap-2">
                                    <FontAwesomeIcon
                                        icon={faCalendarDays}
                                        className="
                                            text-base text-accent/90
                                        "
                                    />

                                    <span className="text-textMuted text-sm font-body">
                                        Open to Opportunities
                                    </span>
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
                            animate-[dividerSlide_2.5s_ease-in-out_infinite_alternate]
                            md:animate-[dividerSlide_4s_ease-in-out_infinite_alternate]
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
                    <span className="
                        text-textMuted text-xs font-body
                        "
                    >
                       © 2026 Allison Golden. All rights reserved.
                    </span>

                    <div className="flex flex-row gap-1 justify-center items-center">
                        
                        <FontAwesomeIcon
                            icon={faCode}
                            className="
                                text-xl text-accent
                            "
                        />

                        <span className="
                            text-accent text-xs font-heading1 uppercase font-semibold
                            "
                        >
                            Built with passion. Coded with purpose.
                        </span>

                    </div>
                </div>

            </footer>
        </>
    );
}