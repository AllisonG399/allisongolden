"use client";

import { useEffect, useState } from "react";
import { TypeAnimation } from "react-type-animation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope, faFileArrowDown, faBars, faBookOpen, faLocationArrow } from "@fortawesome/free-solid-svg-icons";

export default function Footer() {

    const [isNavOpen, setIsNavOpen] = useState(false)

    return (
        <>
            {/* Footer - fixed at the bottom of the page, with a semi-transparent background and a blur effect. It is visible on all screen sizes. */}
            <footer className="
                bg-surface/70 backdrop-blur-md backdrop-saturate-150 
                border-t border-border/30 shadow-border/40 shadow-lg
                px-4 py-4 mt-24
                "
            >

                {/* Row 1 - Main Info */}
                <div>

                    {/* Column 1 - Name & Links */}
                    <div>

                        {/* Photo and Name */}
                        <div className="
                            flex flex-row items-center gap-3
                            "
                        >

                            <img 
                                src="favicon_96x96.png"
                                alt="Allison Golden's Initials Logo"
                                className="
                                    w-[55px] h-[55px]
                                "
                            />

                            <div>
                                <span className="
                                    text-primaryText text-xl font-heading2 font-bold uppercase
                                
                                    "
                                >
                                    Allison Golden
                                </span>

                                <div className="flex flex-row items-start gap-1">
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
                            </div>
                        </div>

                        {/* Horizontal Divider */}
                        <div
                            className={`
                                relative w-full h-[2.5px] md:h-[2.5px] overflow-hidden
                                transition-opacity duration-100
                                mt-2 mb-2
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
                            "
                        >

                            {/* Description */}
                            <span className="
                                text-textMuted text-sm font-body text-center
                                w-[70%] 
                                "
                            >
                                Passionate about building impactful solutions through code, design, and problem-solving.
                            </span>

                            {/* Links */}
                            <div className="
                                mt-4 flex flex-row gap-5
                                "
                            >
                                <FontAwesomeIcon 
                                    icon={faGithub}
                                    className="
                                        text-2xl text-highlight
                                    "
                                />

                                <FontAwesomeIcon
                                    icon={faSquareLinkedin}
                                    className="
                                        text-2xl text-highlight
                                    "
                                />

                                <FontAwesomeIcon
                                    icon={faEnvelope}
                                    className="
                                        text-2xl text-highlight
                                    "
                                />

                                <FontAwesomeIcon
                                    icon={faFileArrowDown}
                                    className="
                                        text-2xl text-highlight
                                    "
                                />
                            </div>

                        </div>
                    </div>


                    {/* Column 2 - Navigation */}
                    <div className="
                        mt-6 px-6
                        "
                    >
                        <button
                            onClick={() => setIsNavOpen(!isNavOpen)}
                            className="
                                w-full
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
                                    <FontAwesomeIcon
                                        icon={faBars}
                                        className="
                                            text-xl text-highlight
                                        "
                                    />

                                    {/* Header */}
                                    <span className="
                                            text-primaryText text-base font-heading1 font-bold uppercase
                                        "
                                    >
                                        Navigation
                                    </span>
                                </div>

                                {/* Down Arrow */}
                                <svg
                                    className={`w-5 h-5 text-highlight transition-transform duration-300
                                        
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
                        <div className="h-0.5 w-full bg-accent/50 rounded-full mt-2"/>

                        {/* Hidden Content */}
                        <div className={`
                                flex flex-col gap-2
                                overflow-hidden ps-8
                                transition-all duration-300
                                ${isNavOpen ? "max-h-64 mt-3" : "max-h-0"}
                            `}
                        >

                            {/* Home */}
                            <a
                                href="#hero"
                                className="
                                "
                                onClick={() => setIsNavOpen(false)}
                            >
                                Home
                            </a>

                            {/* Expertise */}
                            <a
                                href="#expertise"
                                className="
                                "
                                onClick={() => setIsNavOpen(false)}
                            >
                                Expertise
                            </a>

                            {/* Projects */}
                            <a
                                href="#projects"
                                className="
                                "
                                onClick={() => setIsNavOpen(false)}
                            >
                                Projects
                            </a>

                            {/* Education */}
                            <a
                                href="#education"
                                className="
                                "
                                onClick={() => setIsNavOpen(false)}
                            >
                                Education
                            </a>

                            {/* Resume */}
                            <a
                                href="#resume"
                                className="
                                "
                                onClick={() => setIsNavOpen(false)}
                            >
                                Resume
                            </a>

                            {/* Contact */}
                            <a
                                href="#contact"
                                className="
                                "
                                onClick={() => setIsNavOpen(false)}
                            >
                                Contact
                            </a>

                        </div>
                        
                    </div>

                    {/* Column 3 - Projects */}
                    <div>

                    </div>

                    {/* Column 4 - Connect */}
                    <div>

                    </div>

                </div>

                {/* Row 2 - Copyright */}
                <div>

                </div>

            </footer>
        </>
    );
}