"use client";

import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { useMemo } from "react";

export default function Projects() {

    {/* BoothBuddy Tech Stack */}
    const boothBuddyTech = [
        { name: "Kotlin" },
        { name: "XML" },
        { name: "Room DB" },
        { name: "test"}
    ];

    {/* Love Letter Tech Stack */}
    const loveLetterTech = [
        { name: "JavaScript" },
        { name: "HTML" },
        { name: "CSS" },
        { name: "React" },
        { name: "Vite" },
        { name: "Client-side data encoding/decoding" },
        { name: "Custom hash routing" },
        { name: "Responsive design" },
        { name: "Animation systems"}
    ];

    {/* Handle opening the project card */}
    const [openProjectId, setOpenProjectId] = useState<Set<string>>(new Set());
    const handleToggle = (id: string) => {
        setOpenProjectId(prev => {
            const next = new Set(prev);

            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }

            return next;
        });
    };
    
    {/* Handle opening the video for the project */}
    const [activeVideo, setActiveVideo] = useState<string | null>(null);

    {/* Project details */}
    const projects = useMemo(() => [
        {
            id: "boothbuddy",
            name: "BoothBuddy", 
            type: "Android App", 
            detailShort: "A booth management system that helps vendors track inventory, optimize pricing, and increase sales through data-driven insights.",
            detail: "BoothBuddy is a mobile-first booth management system designed to help vendors run their business more efficiently through centralized inventory control, pricing optimization, and sales tracking. Originally built to replace fragmented manual workflows, it evolved into a full operational tool that supports real-time decision-making through data-driven insights, reporting, and financial visibility.", 
            skills: boothBuddyTech,
            achievements: [
                { id: "1" , desc: "Improved vendor decision-making with a pricing system that suggests optimal prices based on cost, profit, and operational factors" },
                { id: "2" , desc: "Implemented offline-first data persistence using Room (SQLite ORM) with a structured Entity-DAO architecture for scalable and efficient local data management" },
                { id: "3" , desc: "Optimized app performance and responsiveness using Kotlin Coroutines for asynchronous data operations" },
                { id: "4" , desc: "Built reporting and analytics features including graph-based insights, filtering, and PDF report generation for business tracking"}

            ],   
            video: "/test_video.mp4",
            photo: "/test_img.png",
            link: "https://github.com/AllisonG399/BoothBuddy" 
        },

        {
            id: "lovestory",
            name: "Love Story",
            type: "Interactive Web Application",
            detailShort: `An intereactive web application that allows users to create personalized, shareable love letters with custom styling, animations, and security features.
                    Each letter is encoded into a unique URL, enabling secure, time-limited access without requiring a backend.`,
            detail: `This project is a dynamic web application designed to transform simple messages into personalized, interactive experiences. 
                    Users can create either static cards or fully interactive story-style letters, customizing content, visual themes, animations, and emotional tone. 
                    The application encodes all letter data—including content, styling, expiration settings, and password protection—directly into a shareable URL, eliminating the need for server-side storage. 
                    A custom hash-based routing system enables seamless navigation and decoding of encoded data on load. 
                    The interface is fully responsive, supporting both desktop and mobile interactions with smooth animations and transitions. 
                    The result is a lightweight yet feature-rich platform that combines personalization, privacy, and creative expression.`,
            skills: loveLetterTech,
            achievements: [
                { id: "1" , desc: "Build a fully client-side application that encodes and decodes user-generated content into secure, shareable URLs without backend infrastructure" },
                { id: "2" , desc: "Designed a dynamic UI supporting both static and interactive 'story' modes with customizable animations, themes, and user inputs" },
                { id: "3" , desc: "Implemented password protection and expiration logic within encoded data for secure, time-limited access" },
                { id: "4" , desc: "Developed custom hash-based routing to manage navigation and state without traditional routing libraries" },
                { id: "5" , desc: "Created a responsive, animation-rich experience optimized for both desktop and mobile devices" }
            ],
            video: "/test_video_2.mp4",
            photo: "/test_img_2.png",
            link: "https://github.com/AllisonG399/valentines-story"
        },

    ], []);

    {/* Escape key handler to close video */}
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setActiveVideo(null);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () =>
            window.removeEventListener("keydown", handleEscape);
    }, []);    

    return (

        // Projects Section
        <section 
            id="projects" 
            className="
                flex flex-col items-center
                mt-24 cursor-default
            "
        >

            {/* Outer Container */}
            <div 
                className="
                    px-2 w-full max-w-6xl
                    md:px-4
                "
            >

                {/* Rows Container */}
                <div className="flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Header */}
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <h3 
                                className="
                                    section-subheader
                                "
                            >
                                Experience
                            </h3>
                        </div>

                        {/* Header */}
                        <h2 
                            className="section-header"
                        >
                            Projects
                        </h2>
                    </div>

                    {/* Projects */}
                    {projects.map((project) => {
                        const isOpen = openProjectId.has(project.id);

                        return (

                            // Project Container
                            <div 
                                key={project.id}
                                id={project.id}
                                className={`
                                    group w-full mb-4 overflow-hidden 
                                    bg-surface rounded-2xl border border-border/30 
                                    transition-all duration-500 ease-in-out 
                                    ${isOpen 
                                        ? "max-h-[2000px] shadow-2xl shadow-hover/60" 
                                        : `h-[275px] shadow-lg shadow-accent/10 
                                            hover:border-hover/60 
                                            sm:h-[200px] 
                                            md:h-[250px]
                                        `
                                    }
                                `}
                            >

                                <button
                                    type="button"
                                    onClick={() => handleToggle(project.id)}
                                    aria-expanded={isOpen}
                                    aria-controls={`${project.id}-content`}
                                    aria-label={`${project.name} project details`}
                                    className="
                                        w-full p-5 cursor-pointer 
                                        flex items-start gap-3
                                    "
                                >

                                    {/* Column 1 - Indicator Dot */}
                                    <div
                                        aria-hidden="true"
                                        className={`
                                            w-[15px] h-[15px] mt-1 rounded-full 
                                            transition-colors duration-300 ease-in-out
                                            lg:group-hover:bg-highlight/100 
                                            ${isOpen 
                                                ? "bg-highlight/100" 
                                                : "bg-highlight/50"
                                            }
                                        `}
                                    />

                                    {/* Column 2 - Information */}
                                    <div className="flex flex-col flex-1 text-left">

                                        {/* Title */}
                                        <div className="flex flex-row gap-2 items-center">

                                            {/* Project Name */}
                                            <h4 className="
                                                whitespace-nowrawp flex-shrink-0
                                                text-left font-heading1 text-primaryText font-bold text-base 
                                                md:text-xl 
                                                lg:text-2xl
                                                "
                                            >
                                                {project.name}
                                            </h4>

                                            <div className="h-0.5 w-5 bg-accent/50 rounded-full flex-shrink-0"/>

                                            {/* Project Type */}
                                            <h5 className="
                                                flex-wrap
                                                font-body uppercase text-textMuted text-xs 
                                                md:text-base 
                                                lg:text-lg
                                                "
                                            >
                                                {project.type}
                                            </h5>
                                        </div>

                                        {/* Row 2 - Purpose, Tech, & Hidden Content (Achievements & Video) - Small: Column - Md: Row */}
                                        <div className="
                                            flex flex-col 
                                            md:flex-row md:gap-3 md:w-100
                                            "
                                        >

                                            {/* Small: Row 1 - Md: Column 1 */}
                                            <div className="flex flex-col md:w-1/2">

                                                {/* Purpose */}
                                                <p 
                                                    className={`
                                                        mt-2
                                                        text-left text-sm text-textMuted font-body 
                                                        md:pt-2
                                                        lg:text-base
                                                        ${isOpen 
                                                            ? "md:text-base" 
                                                            : "md:text-sm" 
                                                        }
                                                    `}
                                                >
                                                    {isOpen ? project.detail : project.detailShort}
                                                </p>

                                                {/* Tech Stack */}
                                                <ul
                                                    className={`
                                                        flex flex-row gap-2 mt-2
                                                        transition-all duration-300 ease-in-out 
                                                        md:pt-4 
                                                        ${isOpen 
                                                            ? "opacity-0 -translate-y-2 pointer-events-none" 
                                                            : "opacity-100 translate-y-0"
                                                        }
                                                    `}
                                                >

                                                    {project.skills.slice(0, 3).map((tech) => (
                                                        <li
                                                        key={tech.name}
                                                        className="tech-pill"
                                                        >
                                                            {tech.name}
                                                        </li>
                                                    ))}

                                                    {project.skills.length > 3 && (
                                                        <li className="tech-pill text-textMuted">
                                                        +{project.skills.length - 3}
                                                        </li>
                                                    )}
                                                </ul>

                                                {/* Hidden Content - Row 3 - Achievements - Shown on Expansion */}
                                                <div 
                                                    className={`
                                                        transition-all duration-300 ease-in-out
                                                        ${isOpen 
                                                            ? "opacity-100 translate-y-0" 
                                                            : "opacity-0 -translate-y-2 pointer-events-none"
                                                        }
                                                    `}
                                                >

                                                    {/* Achievements */}
                                                    <div className="mt-2">
                                                        <h5 className="
                                                            uppercase font-medium text-textMuted text-sm font-heading1 
                                                            md:text-base 
                                                            lg:text-lg
                                                            "
                                                        >
                                                            Key Achievements
                                                        </h5>

                                                        {project.achievements.map((item) => (
                                                            <div
                                                            key={item.id}
                                                            className="flex flex-row mt-1"
                                                            >
                                                                <div className="h-[10px] w-[10px] mt-[5px] mr-[6px] rounded-full bg-accent/70"/>

                                                                <p className="
                                                                    flex-1 
                                                                    text-sm text-textMuted font-body 
                                                                    md:text-base
                                                                    "
                                                                >
                                                                    {item.desc}
                                                                </p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                {/* Hidden Content - Row 4 - Photo/Video only visible on small screens */}
                                                {isOpen && (
                                                    <div
                                                        className="mt-4 flex justify-center md:hidden"
                                                    >
                                                        <div className="relative inline-block cursor-pointer"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setActiveVideo(project.video);
                                                            }}
                                                        >

                                                            <img
                                                                src={project.photo}
                                                                alt={`Image of the ${project.name} application`}
                                                                className="
                                                                    h-[200px] p-2 rounded-lg object-cover 
                                                                    border border-border/30
                                                                "
                                                            />

                                                            {/* Play icon */}
                                                            <div className="absolute inset-0 flex items-center justify-center">
                                                                <img
                                                                    src={"/play_icon.png"}
                                                                    alt={""}
                                                                    aria-hidden="true"
                                                                    className="
                                                                        px-2 py-2 h-10 
                                                                        bg-highlight/70 rounded-xl
                                                                        shadow-lg shadow-cardDark/60  
                                                                        hover:bg-hover/90 hover:scale-125 hover:shadow-highlightGlow
                                                                    "
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Small: Row 2 - (Closed - Hidden & Active - Visible) - Md: Column 2 - Photo (on close) & Video (on active) */}
                                            <div
                                                className={`
                                                    w-full h-full
                                                    flex justify-center items-stretch items-center
                                                    md:w-1/2
                                                    ${!isOpen 
                                                        ? "hidden md:flex" 
                                                        : "flex"
                                                    }
                                                `}
                                            >

                                                {/* CLOSED STATE */}
                                                {!isOpen && (
                                                    <div
                                                        className="relative inline-block"
                                                    >
                                                        <img
                                                            src={project.photo}
                                                            alt={project.name}
                                                            className="
                                                                h-full max-h-[200px] w-auto p-2 object-contain 
                                                                rounded-lg border border-border/30
                                                                md:max-h-[180px]
                                                            "
                                                        />
                                                    </div>
                                                )}

                                                {/* OPEN STATE (INLINE VIDEO for md+) */}
                                                {isOpen && (
                                                    <div
                                                        className="hidden md:flex justify-center items-center h-100"
                                                    >
                                                        <div 
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setActiveVideo(project.video);
                                                            }}
                                                            aria-label={`Play ${project.name} demo video`}
                                                            className="relative inline-block cursor-pointer h-100"
                                                        >

                                                            <img
                                                                src={project.photo}
                                                                alt={project.name}
                                                                className="
                                                                    h-full object-contain p-2 
                                                                    rounded-lg border border-border/30
                                                                    md:max-h-[400px] 
                                                                    lg:max-h-[450px]
                                                                "
                                                            />

                                                            {/* Play icon */}
                                                            <div className="absolute inset-0 flex items-center justify-center">
                                                                <img
                                                                    src={"/play_icon.png"}
                                                                    alt={"play video symbol"}
                                                                    className="
                                                                        px-2 py-2 h-10 
                                                                        bg-highlight/70 rounded-xl
                                                                        shadow-lg shadow-cardDark/60  
                                                                        hover:bg-hover/90 hover:scale-125 hover:shadow-highlightGlow 
                                                                        transition-all transition-color duration-300 ease-in-out
                                                                        md:h-[80px] md:w-[80px] md:px-4 md:py-4
                                                                    "
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Hidden Content - Row 4 - Tech Stack & Button - Shown on Expansion */}
                                        <div 
                                            className={`
                                                transition-all duration-300 ease-in-out
                                                ${isOpen 
                                                    ? "opacity-100 translate-y-0" 
                                                    : "opacity-0 -translate-y-2 pointer-events-none"
                                                }
                                            `}
                                        >

                                            {/* Full Tech Stack */}
                                            <div className="mt-5">
                                                <div className="h-[1px] w-100 bg-accent/50 rounded-full mb-2"/>
                                                <span className="
                                                    uppercase font-medium text-textMuted text-sm font-heading1 
                                                    md:text-base 
                                                    lg:text-lg
                                                    "
                                                >
                                                    Tech Stack
                                                </span>

                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {project.skills.map((tech) => (
                                                        <div
                                                        key={tech.name}
                                                        className="tech-pill-large"
                                                        >
                                                            <span className="">
                                                                {tech.name}
                                                            </span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {/* Button Link */}
                                            <div className="w-100 flex justify-center mt-5">
                                                <a
                                                    href={project.link}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="
                                                        px-6 py-1
                                                        inline-flex items-center gap-2 
                                                        bg-highlight rounded-full 
                                                        text-white
                                                        shadow-md shadow-accent/50 
                                                        transition-all transition-color duration-300 ease-in-out
                                                        hover:shadow-highlightGlow hover:bg-hover hover:scale-125
                                                    "
                                                >
                                                    <FontAwesomeIcon 
                                                        icon={faGithub} 
                                                        className="scale-125"
                                                    />

                                                    <span className="uppercase text-surface font-heading1 text-md">
                                                        View
                                                    </span>
                                                </a>
                                            </div>

                                        </div>


                                    </div>

                                    {/* Column 3 - Down Arrow*/}
                                    <svg
                                        aria-hidden="true"
                                        className={`
                                            w-5 h-5 
                                            text-highlight 
                                            transition-transform duration-300 
                                            md:w-7 md:h-7 
                                            lg:w-8 lg:h-8
                                            ${isOpen 
                                                ? "rotate-180" 
                                                : ""
                                            }
                                        `}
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
                                </button>
                            </div>
                        )
                    })}

                    {activeVideo && (
                        <div
                            className="
                                fixed inset-0 z-50 
                                bg-black/80
                                flex items-center justify-center
                            "
                            onClick={() => setActiveVideo(null)}
                        >
                            <div className="w-[90%] max-w-4xl flex justify-center">

                                {/* Wrap video in relative container */}
                                <div className="relative inline-block">

                                    <video
                                    src={activeVideo}
                                    controls
                                    autoPlay
                                    onClick={(e) => e.stopPropagation()}
                                    className="max-h-[80vh] max-w-full object-contain rounded-xl"
                                    />

                                    {/* Close button aligned to video */}
                                    <button
                                        className="
                                            absolute top-2 right-2 px-2
                                            bg-highlight/70 rounded-full
                                            text-white text-xl font-bold
                                        "
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveVideo(null);
                                        }}
                                    >
                                        ✕
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}