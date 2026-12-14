import { useRef, useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { faPlay, faGlobe, faFilePdf, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import type { Project } from "@/types/project";
import { m } from "framer-motion";
import Image from "next/image";
import StatusBadge from "./StatusBadge";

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

    {/* Expanded layout: first paragraph is the intro beside the video, the rest flow below it */}
    const [intro, ...rest] = project.detail;

    {/* Tall (phone) screenshots get a narrower framed video column */}
    const isPortrait = project.photoHeight > project.photoWidth;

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

            {/* Button to open and close - indicator dot, name, project type, and down arrow.
                The heading wraps the button (a heading inside a button loses its heading role).
                The h3 has no styles of its own, so the button looks exactly as before. */}
            <h3>
                <m.button
                    variants={item}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.2 }}
                    type="button"
                    onClick={() => handleToggle(project.id)}
                    aria-expanded={isOpen}
                    aria-controls={`${project.id}-content`}
                    aria-label={`${project.name} project details${project.inProgress ? ", in progress" : ""}`}
                    className="
                        group w-full px-5 pt-5 pb-3 cursor-pointer
                        block text-left
                        md:hover:bg-hover/5
                    "
                >

                    {/* In Progress - Small Screen ONLY, own row at the top right (above the down arrow) */}
                    {project.inProgress && (
                        <span className="flex justify-end mb-2 md:hidden">
                            <StatusBadge />
                        </span>
                    )}

                    {/* Title row - title on the left, (badge +) down arrow always on the far right
                        Small Screen: top-aligned so the arrow lines up with the project name */}
                    <span className="
                        flex flex-row justify-between items-start gap-3
                        md:items-center
                        "
                    >

                        {/* Indicator Dot and Title */}
                        <span className="
                            flex flex-row items-start gap-4 min-w-0
                            md:items-center
                            "
                        >
                            {/* Indicator Dot - lined up with the project name on small screens */}
                            <span
                                aria-hidden="true"
                                className={`
                                    w-[15px] h-[15px] rounded-full shrink-0
                                    mt-1.5 md:mt-0
                                    transition-colors duration-300 ease-in-out
                                    md:group-hover:bg-highlight/100 
                                    xl:w-[20px] xl:h-[20px]
                                    ${isOpen 
                                        ? "bg-highlight/100" 
                                        : "bg-highlight/50"
                                    }
                                `}
                            />

                            {/* Title - Small Screen: name with type below / Medium +: name ── type */}
                            <span className="
                                flex flex-col items-start min-w-0
                                md:flex-row md:items-center md:gap-2
                                "
                            >

                                {/* Project Name - wraps on small screens instead of running under the arrow */}
                                <span className="
                                    block break-words
                                    card-header
                                    md:whitespace-nowrap md:flex-shrink-0
                                    "
                                >
                                    {project.name}
                                </span>

                                {/* Dash between name and type - Medium + ONLY */}
                                <span aria-hidden="true" className="hidden h-0.5 w-5 bg-accent/50 rounded-full flex-shrink-0 md:block"/>

                                {/* Project Type */}
                                <span className="
                                    block font-body uppercase text-textMuted text-xs 
                                    md:text-base 
                                    lg:text-lg
                                    "
                                >
                                    {project.type}
                                </span>
                            </span>
                        </span>

                        {/* In Progress (Medium + ONLY) and Down Arrow */}
                        <span className="flex flex-row items-center gap-4 shrink-0 lg:gap-6">

                            {project.inProgress && (
                                <StatusBadge className="hidden md:inline-flex" />
                            )}

                            {/* Down Arrow*/}
                            <svg
                                aria-hidden="true"
                                className={`
                                    w-5 h-5 shrink-0
                                    mt-1 md:mt-0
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
                        </span>
                    </span>

                </m.button>
            </h3>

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

                    {/* Story Layout
                        Small Screen: one column in DOM order - Intro, Paragraphs, Achievements, Video, Tech Stack, Links
                        Medium +: grid areas -
                            Intro + Links | Video
                            Paragraphs (full card width)
                            Achievements (full width, 2 columns)
                            Tech Stack (full width) */}
                    <div className={`
                        grid grid-cols-1 gap-y-5 pb-6
                        md:gap-x-8 md:gap-y-6
                        md:[grid-template-areas:'intro_media'_'links_media'_'body_body'_'achievements_achievements'_'tech_tech']
                        lg:gap-x-12
                        ${isPortrait
                            ? "md:grid-cols-[13fr_7fr]"
                            : "md:grid-cols-[1fr_1fr]"
                        }
                        `}
                    >

                        {/* Intro - first paragraph */}
                        <m.p
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                body-text
                                md:[grid-area:intro] md:self-end
                                md:text-primaryText md:text-base
                                lg:text-lg
                            "
                        >
                            {intro}
                        </m.p>

                        {/* Remaining Paragraphs */}
                        {rest.length > 0 && (
                            <m.div
                                variants={item}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.1 }}
                                className="
                                    flex flex-col gap-4
                                    md:[grid-area:body]
                                "
                            >
                                {rest.map((paragraph, index) => (
                                    <p key={index} className="body-text">
                                        {paragraph}
                                    </p>
                                ))}
                            </m.div>
                        )}

                        {/* Achievements */}
                        <m.div
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                md:[grid-area:achievements]
                            "
                        >
                            <h4 className="
                                card-section-header
                                "
                            >
                                Key Achievements
                            </h4>

                            <ul className="
                                mt-2 grid grid-cols-1 gap-y-2
                                md:grid-cols-2 md:gap-x-8 md:gap-y-3
                                "
                            >
                                {project.achievements.map((achievement) => (
                                    <li
                                        key={achievement.id}
                                        className="
                                            flex flex-row items-start gap-2
                                            body-text
                                        "
                                    >
                                        <span aria-hidden="true" className="text-highlight">●</span>
                                        <span>{achievement.desc}</span>
                                    </li>
                                ))}
                            </ul>
                        </m.div>

                        {/* Video - screenshot with a "Watch Demo" overlay */}
                        <m.div
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.25 }}
                            className="
                                flex justify-center
                                md:[grid-area:media] md:self-center
                            "
                        >

                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveVideo(project.video);
                                }}
                                aria-label={`Watch Demo: ${project.name}`}
                                className={`
                                    group relative overflow-hidden cursor-pointer
                                    flex items-center justify-center
                                    rounded-xl border border-border/30
                                    shadow-lg shadow-accent/10
                                    ${isPortrait
                                        ? "w-full max-w-[360px] bg-cardDark/10 py-5"
                                        : "w-full"
                                    }
                                `}
                            >

                                {/* Tall screenshots: blurred copy fills the frame behind the phone shot */}
                                {isPortrait && (
                                    <Image
                                        src={project.photo}
                                        alt=""
                                        aria-hidden="true"
                                        fill
                                        sizes="200px"
                                        className="object-cover scale-110 blur-2xl opacity-60"
                                    />
                                )}

                                <Image
                                    src={project.photo}
                                    alt={`Screenshot of the ${project.name} application`}
                                    width={project.photoWidth}
                                    height={project.photoHeight}
                                    sizes={isPortrait
                                        ? "220px"
                                        : "(min-width: 768px) 50vw, 100vw"
                                    }
                                    className={`
                                        relative object-contain
                                        ${isPortrait
                                            ? "h-auto w-auto max-h-[300px] rounded-lg border border-border/30 md:max-h-[360px] lg:max-h-[400px]"
                                            : "h-auto w-full"
                                        }
                                    `}
                                />

                                {/* Overlay - light blur + dim, clears on hover (medium +) */}
                                <div
                                    aria-hidden="true"
                                    className="
                                        absolute inset-0
                                        bg-gradient-to-t from-cardDark/70 via-cardDark/30 to-cardDark/10
                                        backdrop-blur-[2px]
                                        transition-all duration-500 ease-in-out
                                        md:group-hover:backdrop-blur-0 md:group-hover:opacity-60
                                    "
                                />

                                {/* Play button + label */}
                                <div
                                    aria-hidden="true"
                                    className="
                                        absolute inset-0
                                        flex flex-col items-center justify-center gap-3
                                    "
                                >
                                    <span className="
                                        flex items-center justify-center
                                        h-14 w-14 rounded-full
                                        bg-surface/90 text-highlight
                                        ring-4 ring-highlight/40
                                        transition-all duration-300 ease-in-out
                                        md:h-16 md:w-16
                                        md:group-hover:scale-110 md:group-hover:ring-highlight/80
                                        lg:h-20 lg:w-20
                                        "
                                    >
                                        <FontAwesomeIcon
                                            icon={faPlay}
                                            className="
                                                ms-1 text-xl
                                                md:text-2xl
                                                lg:text-3xl
                                            "
                                        />
                                    </span>

                                    <span className="
                                        font-heading1 font-bold uppercase tracking-widest
                                        text-surface text-xs
                                        drop-shadow
                                        md:text-sm
                                        "
                                    >
                                        Watch Demo
                                    </span>
                                </div>
                            </button>
                        </m.div>

                        {/* Full Tech Stack */}
                        <m.div
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                md:[grid-area:tech]
                            "
                        >
                            <div className="h-[1px] w-full bg-accent/50 rounded-full mb-2" aria-hidden="true"/>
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

                        {/* Button Links - last on small screens, under the intro on medium +
                            GitHub is the main (solid) button when present; the rest are outlined */}
                        <m.div
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                w-full mt-3
                                flex flex-col gap-3
                                sm:flex-row sm:flex-wrap sm:justify-center
                                md:[grid-area:links] md:self-start md:mt-0
                                md:justify-start
                            "
                        >
                            {/* GitHub - main (only shown when the project has a repo link) */}
                            {project.link && (
                                <a
                                    href={project.link}
                                    aria-label={`View GitHub: ${project.name} source code (opens in new tab)`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-button link-button-primary group"
                                >
                                    <FontAwesomeIcon
                                        icon={faGithub}
                                        aria-hidden="true"
                                        className="link-button-icon"
                                    />
                                    <span>View GitHub</span>
                                    <FontAwesomeIcon
                                        icon={faArrowUpRightFromSquare}
                                        aria-hidden="true"
                                        className="link-button-arrow"
                                    />
                                </a>
                            )}

                            {/* Live Website */}
                            {project.liveLink && (
                                <a
                                    href={project.liveLink}
                                    aria-label={`Live Website: ${project.name} (opens in new tab)`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-button link-button-secondary group"
                                >
                                    <FontAwesomeIcon
                                        icon={faGlobe}
                                        aria-hidden="true"
                                        className="link-button-icon"
                                    />
                                    <span>Live Website</span>
                                    <FontAwesomeIcon
                                        icon={faArrowUpRightFromSquare}
                                        aria-hidden="true"
                                        className="link-button-arrow"
                                    />
                                </a>
                            )}

                            {/* Case Study */}
                            {project.caseStudy && (
                                <a
                                    href={project.caseStudy}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={`Case Study: ${project.name} PDF (opens in new tab)`}
                                    className="link-button link-button-secondary group"
                                >
                                    <FontAwesomeIcon
                                        icon={faFilePdf}
                                        aria-hidden="true"
                                        className="link-button-icon"
                                    />
                                    <span>Case Study</span>
                                    <span aria-hidden="true" className="link-button-tag">
                                        PDF
                                    </span>
                                </a>
                            )}
                        </m.div>
                    </div>
                </div>

            </div>
        </m.div>
    );
}
