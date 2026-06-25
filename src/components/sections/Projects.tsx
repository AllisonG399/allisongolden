"use client";

import { useState, useEffect, useRef } from "react";
import ProjectCard from "../ProjectCard";
import { projects } from "../../data/projects";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";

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
    
    {/* Handle opening the video for the project */}
    const [activeVideo, setActiveVideo] = useState<string | null>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    useEffect(() => {
        if (activeVideo) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [activeVideo]);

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
    
    {/* Move focus modal */}
    useEffect(() => {
        if (activeVideo) {
            closeButtonRef.current?.focus();
        }
    }, [activeVideo]);



    return (

        // Projects Section
        <section 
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

                    {/* DONE - Header */}
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <span 
                                className="
                                    section-subheader
                                "
                            >
                                Experience
                            </span>
                        </div>

                        {/* Header */}
                        <h2 
                            className="section-header"
                        >
                            Projects
                        </h2>
                    </div>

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
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="video-dialog-title"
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
                                Project Demo Video
                            </h2>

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
                                                md:text-3xl md:hover:text-hover 
                                            "
                                        />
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