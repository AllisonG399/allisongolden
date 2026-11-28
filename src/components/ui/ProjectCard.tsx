import { useRef, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faCirclePlay, faChevronRight, faGlobe, faFilePdf, faDownload, faAngleDown } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "@/types/project";
import { m } from "framer-motion";
import Image from "next/image";

type ProjectCardProps = {
    project: Project;
    isOpen: boolean;
    handleToggle: (id: string) => void;
    setActiveVideo: (video: string) => void;
};

export default function ProjectCard({
    project,
    isOpen,
    handleToggle,
    setActiveVideo,
}: ProjectCardProps) {

    {/* Motion for framer-motion */}
    const container = {
        hidden: {},
        show: {
            transition: {
                delayChildren: 0.3,
                staggerChildren: 0.2,
            },
        },
    };

    const item = {
        hidden: {
            opacity: 0,
            y: 10,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (
        // Project Container
        <m.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            key={project.id}
            id={project.id}
            className={`
                w-full mb-4 overflow-hidden 
                bg-surface rounded-2xl border border-border/30 
                transition-all duration-500 ease-in-out 
                ${isOpen 
                    ? "shadow-2xl shadow-hover/60" 
                    : `shadow-lg shadow-accent/10 
                        md:hover:border-hover/60 
                    `
                }
            `}
        >

            {/* DONE - Button to open and close - indicator dot, name, project type, and down arrow */}
            <m.button
                variants={item}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                type="button"
                onClick={() => handleToggle(project.id)}
                aria-expanded={isOpen}
                aria-controls={`${project.id}-content`}
                aria-label={`${project.name} project details`}
                className="
                    group w-full px-5 pt-5 pb-3 cursor-pointer 
                    flex justify-between items-center gap-3
                    md:hover:bg-hover/5
                "
            >

                {/* Indicator Dot and Title */}
                <div className="
                    flex flex-row items-center gap-4
                    "
                >
                    {/* Indicator Dot */}
                    <div
                        aria-hidden="true"
                        className={`
                            w-[15px] h-[15px] rounded-full shrink-0
                            transition-colors duration-300 ease-in-out
                            md:group-hover:bg-highlight/100 
                            xl:w-[20px] xl:h-[20px]
                            ${isOpen 
                                ? "bg-highlight/100" 
                                : "bg-highlight/50"
                            }
                        `}
                    />

                    {/* Title */}
                    <div className="flex flex-row gap-2 items-center">

                        {/* Project Name */}
                        <h3 className="
                            whitespace-nowrap flex-shrink-0
                            card-header
                            "
                        >
                            {project.name}
                        </h3>

                        <div aria-hidden="true" className="h-0.5 w-5 bg-accent/50 rounded-full flex-shrink-0"/>

                        {/* Project Type */}
                        <p className="
                            flex-wrap
                            font-body uppercase text-textMuted text-xs 
                            md:text-base 
                            lg:text-lg
                            "
                        >
                            {project.type}
                        </p>
                    </div>
                </div>

                {/* Down Arrow*/}
                <svg
                    aria-hidden="true"
                    className={`
                        w-5 h-5 shrink-0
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
                
            </m.button>

            {/* Project Card Front Information - Short Purpose, 3+ Tech Skill, and Photo (medium +) */}    
            <div 
                aria-hidden={isOpen}
                className={`
                    grid px-5 pb-3
                    transition-[grid-template-rows] duration-500 ease-in-out 
                    ${!isOpen 
                        ? "grid-rows-[1fr]" 
                        : "grid-rows-[0fr]"
                    }
                `}
            >

                <m.div 
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.25}}
                    className="
                        overflow-hidden flex flex-col
                        sm:flex-row sm:gap-4
                    "
                >

                    {/* Short Purpose & Tech Skill */}
                    <m.div 
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="
                            sm:flex-1
                        "
                    >

                        {/* Purpose */}
                        <m.p 
                            variants={item}
                            className={`
                                body-text
                            `}
                        >
                            {project.detailShort}
                        </m.p>

                        {/* Tech Stack */}
                        <m.h4 
                            variants={item}
                            className="sr-only"
                        >
                            Technologies Used
                        </m.h4>

                        <m.ul
                            variants={item}
                            aria-hidden={isOpen}
                            className={`
                                flex flex-row gap-2 mt-2
                                transition-all duration-300 ease-in-out 
                                md:pt-2 
                                ${isOpen 
                                    ? "opacity-0 -translate-y-2 pointer-events-none" 
                                    : "opacity-100 translate-y-0"
                                }
                            `}
                        >

                            {project.skills.slice(0, 3).map((tech) => (
                                <li
                                key={tech.name}
                                className="pill-noClick"
                                >
                                    {tech.name}
                                </li>
                            ))}

                            {project.skills.length > 3 && (
                                <li className="pill-noClick">
                                +{project.skills.length - 3}
                                </li>
                            )}
                        </m.ul>
                    </m.div>

                    {/* Image */}
                    <m.div 
                        variants={item}
                        className="
                            flex justify-center
                            mt-5
                            sm:flex-1 sm:mt-0
                        "
                    >

                        <Image
                            src={project.photo}
                            alt={`Screenshot of the ${project.name} application`}
                            width={project.photoWidth}
                            height={project.photoHeight}
                            // Shown at max 200px tall, so its width is 200 × the photo's aspect ratio
                            sizes={`${Math.ceil((200 * project.photoWidth) / project.photoHeight)}px`}
                            className="
                                h-full w-auto object-contain 
                                rounded-lg border border-border/30
                                max-h-[200px]
                            "
                        />
                    </m.div>
                </m.div>
            </div>

            {/* Hidden Content - Shown on Expansion */}
            <div 
                id={`${project.id}-content`}
                aria-hidden={!isOpen}
                // inert removes the hidden links/buttons from keyboard tab order while collapsed
                inert={!isOpen}
                className={`grid transition-[grid-template-rows] duration-500 ease-in-out px-5 ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
            >
                <div 
                    className="
                        overflow-hidden
                    "
                >

                    {/* Column 1: Purpose Extend. & Key Achievement - Column 2: Video 
                        Small Screen: Rows */}
                    <div className="
                        flex flex-col
                        md:flex-row md:gap-4
                        lg:gap-8
                        "
                    >

                        {/* Column 1: Purpose Extend. & Key Achievement */}
                        <m.div 
                            variants={container}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="md:flex-1"
                        >

                            {/* Purpose Extended */}
                            <m.div
                                variants={item}
                            >
                                <p 
                                    className={`
                                        body-text
                                    `}
                                >
                                    {project.detail}
                                </p>
                            </m.div>

                            {/* Achievements */}
                            <m.div 
                                variants={item}
                                className="mt-2"
                            >
                                <h4 className="
                                    mt-5
                                    card-section-header
                                    "
                                >
                                    Key Achievements
                                </h4>

                                <ul>
                                    {project.achievements.map((item) => (
                                        <li
                                            key={item.id}
                                            className="
                                                flex flex-row flex-1 items-center 
                                                mt-1
                                                body-text"
                                        >
                                            ● {item.desc}
                                        </li>
                                    ))}
                                </ul>
                            </m.div>
                        </m.div>

                        {/* Column 2: Video */}
                        <m.div 
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.25 }}
                            className="
                                mt-5 flex justify-center
                                md:flex-1 md:mt-0
                            "
                        >
                            
                            <button 
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveVideo(project.video);
                                }}
                                aria-label={`Play ${project.name} demo video`}
                                className="relative inline-block cursor-pointer h-full flex items-center justify-center"
                            >

                                <Image
                                    src={project.photo}
                                    alt={`Screenshot of the ${project.name} application`}
                                    width={project.photoWidth}
                                    height={project.photoHeight}
                                    sizes="(min-width: 768px) 600px, 360px"
                                    className="
                                        object-contain
                                        rounded-lg border border-border/30
                                        max-h-[250px]
                                        md:max-h-[350px] md:max-w-[85%]
                                        lg:max-h-[400px]
                                    "
                                />

                                {/* Play icon */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <FontAwesomeIcon
                                        icon={faCirclePlay}
                                        className="
                                            text-4xl text-highlight
                                            bg-surface/60 px-1 py-2 rounded-full
                                            transition-all duration-300 ease-in-out
                                            md:hover:text-5xl md:hover:text-hover 
                                            lg:text-5xl lg:hover:text-6xl
                                        "
                                    />
                                </div>
                            </button>
                        </m.div>
                    </div>

                    {/* Full Tech Stack */}
                    <m.div 
                        variants={item}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="mt-5"
                    >
                        <div className="h-[1px] w-100 bg-accent/50 rounded-full mb-2" aria-hidden="true"/>
                        <h4 className="
                            card-section-header
                            "
                        >
                            Tech Stack
                        </h4>

                        <ul 
                            className="mt-2 flex flex-wrap gap-2"
                        >
                            {project.skills.map((tech) => (
                                <li
                                key={tech.name}
                                className="pill-noClick"
                                >
                                    {tech.name}
                                </li>
                            ))}
                        </ul>
                    </m.div>

                    {/* Button Link */}
                    <m.div 
                        variants={item}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="
                            w-full mt-8 pb-6
                            flex flex-row flex-wrap justify-center gap-3
                            sm:gap-5
                            md:gap-8
                        "
                    >
                        {/* GitHub */}
                        <a
                            href={project.link}
                            aria-label={`View ${project.name} source code on GitHub`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="
                                text-button-cont group
                            "
                        >
                            <FontAwesomeIcon 
                                icon={faGithub}
                                aria-hidden="true" 
                                className="
                                    text-button-icon 
                                    md:group-hover:text-primaryText
                                    "
                            />

                            <span className="text-button 
                                md:group-hover:text-primaryText md:group-hover:font-bold
                                "
                            >
                                View Github
                            </span>

                            <FontAwesomeIcon
                                icon={faChevronRight}
                                aria-hidden="true"
                                className="
                                    text-button-arrow 
                                    md:group-hover:text-primaryText
                                    "
                            />
                        </a>

                        {/* Live Website */}
                        {project.liveLink && (
                            <a
                                href={project.liveLink}
                                aria-label={`View ${project.name} live`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="
                                    text-button-cont group
                                "
                            >
                                <FontAwesomeIcon 
                                    icon={faGlobe}
                                    aria-hidden="true" 
                                    className="text-button-icon 
                                    md:group-hover:text-primaryText
                                    "
                                />

                                <span className="
                                    text-button 
                                    md:group-hover:text-primaryText md:group-hover:font-bold
                                    "
                                >
                                    Live Website
                                </span>

                                <FontAwesomeIcon
                                    icon={faChevronRight}
                                    aria-hidden="true"
                                    className="text-button-arrow 
                                        md:group-hover:text-primaryText
                                    "
                                />
                            </a>
                        )}

                    
                        {/* Case Study */}
                        {project.caseStudy && (
                            <a
                                href={project.caseStudy}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View the case study on ${project.name}`}
                                className="
                                    text-button-cont group
                                "
                            >
                                <FontAwesomeIcon 
                                    icon={faFilePdf}
                                    aria-hidden="true" 
                                    className="text-button-icon 
                                    md:group-hover:text-primaryText
                                    "
                                />

                                <span className="
                                    text-button 
                                    md:group-hover:text-primaryText md:group-hover:font-bold
                                    "
                                >
                                    Case Study
                                </span>

                                <FontAwesomeIcon
                                    icon={faAngleDown}
                                    aria-hidden="true"
                                    className="text-button-arrow 
                                        md:group-hover:text-primaryText
                                    "
                                />
                            </a>
                        )}
                    </m.div>
                </div>

            </div>
        </m.div>
    );
}