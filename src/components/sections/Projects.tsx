"use client";

import { useState, useRef } from "react";
import ProjectCard from "@/components/ui/ProjectCard";
import { useModalDialog } from "@/lib/useModalDialog";
import { projects } from "@/data/projects";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import { m } from "framer-motion";

export default function Projects() {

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
    
    {/* Handle opening the video for the project.
        The hook locks scrolling, keeps Tab inside the popup, closes on Escape,
        and returns focus to the "Watch Demo" button that opened it. */}
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const activeProject = projects.find((project) => project.video === activeVideo);
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    useModalDialog({
        isOpen: activeVideo !== null,
        onClose: () => setActiveVideo(null),
        dialogRef,
        initialFocusRef: closeButtonRef,
    });

    {/* Motion for framer-motion */}
    const headerContainer = {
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
            y:0,
            transition: {
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (

        // Projects Section
        <m.section 
            aria-labelledby="project-heading"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount:0.25 }}
            id="projects" 
            className="
                flex flex-col items-center
                pt-[150px] cursor-default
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

                    {/* Header */}
                    <m.div 
                        variants={headerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="
                            flex flex-col items-start w-full
                        "
                    >

                        {/* Header Divider */}
                        <m.div 
                            variants={item}
                            className="flex flex-row items-center"
                        >
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <p
                                className="
                                    section-subheader
                                "
                            >
                                Experience
                            </p>
                        </m.div>

                        {/* Header */}
                        <m.h2 
                            id="project-heading"
                            variants={item}
                            className="section-header"
                        >
                            Projects
                        </m.h2>
                    </m.div>

                    {/* Projects */}
                    {projects.map((project) => (
                        <ProjectCard
                            key={project.id}
                            project={project}
                            isOpen={openProjectId.has(project.id)}
                            handleToggle={handleToggle}
                            setActiveVideo={setActiveVideo}
                        />
                    ))}

                    {activeVideo && (
                        <div
                            ref={dialogRef}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="video-dialog-title"
                            aria-describedby="video-dialog-description"
                            className="
                                fixed inset-0 z-50
                                bg-cardDark/40
                                backdrop-blur-sm
                                flex items-center justify-center
                            "
                            onClick={() => setActiveVideo(null)}
                        >

                            <h2
                                id="video-dialog-title"
                                className="sr-only"
                            >
                                {activeProject ? `${activeProject.name} demo video` : "Project Demo Video"}
                            </h2>

                            <div className="w-[90%] max-w-4xl flex flex-col items-center">

                                {/* Wrap video in relative container */}
                                <div className="relative inline-block">

                                    {/* The only sound is background music (no speech), so there's nothing to caption.
                                        The description below covers what the video shows. Viewers can mute with the controls. */}
                                    <video
                                        src={activeVideo}
                                        controls
                                        autoPlay
                                        playsInline
                                        onClick={(e) => e.stopPropagation()}
                                        className="max-h-[80vh] max-w-full object-contain rounded-xl"
                                    />

                                    {/* Close button aligned to video */}
                                    <button
                                        ref={closeButtonRef}
                                        type="button"
                                        aria-label="Close video"
                                        className="
                                            absolute top-2 right-2 
                                        "
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setActiveVideo(null);
                                        }}
                                    >
                                        
                                        <FontAwesomeIcon
                                            aria-hidden="true"
                                            icon={faCircleXmark}
                                            className="
                                                text-2xl text-highlight
                                                bg-surface/60 px-0.5 py-1 rounded-full
                                                transition-all duration-300 ease-in-out
                                                md:text-3xl md:hover:text-cardDark 
                                            "
                                        />
                                    </button>
                                </div>

                                {/* Text alternative for the video - a small pill that opens on request.
                                    Screen readers hear it automatically through the dialog's aria-describedby,
                                    even while it's closed. */}
                                <details
                                    onClick={(e) => e.stopPropagation()}
                                    className="group mt-3 w-full max-w-2xl"
                                >
                                    <summary className="
                                        mx-auto w-fit list-none [&::-webkit-details-marker]:hidden
                                        flex items-center gap-1.5 cursor-pointer
                                        px-3 py-1 rounded-full
                                        bg-surface/80 border border-border/30
                                        font-heading1 font-semibold text-xs text-primaryText
                                        transition-colors duration-300
                                        md:hover:bg-surface
                                        focus:outline-none focus-visible:ring-2 focus-visible:ring-highlight
                                    ">
                                        Video description
                                        <svg
                                            aria-hidden="true"
                                            className="w-3 h-3 text-highlight transition-transform duration-300 group-open:rotate-180"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </summary>

                                    <p
                                        id="video-dialog-description"
                                        className="
                                            mt-2 p-3
                                            rounded-xl bg-surface/95 border border-border/30
                                            body-text text-primaryText
                                        "
                                    >
                                        {activeProject?.videoDescription}
                                    </p>
                                </details>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            
        </m.section>
    );
}