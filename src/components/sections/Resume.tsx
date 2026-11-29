"use client";

import { useRef } from "react";
import { m, useInView } from "framer-motion";

export default function Resume() {

    {/* Only load the PDF preview once the viewer is close to the screen.
        Loading it with the page cost a large download and Chrome's PDF plugin up front. */}
    const viewerRef = useRef<HTMLDivElement>(null);
    const shouldLoadPdf = useInView(viewerRef, { once: true, margin: "600px 0px" });

    {/* Motion for framer-motion */}
    const container = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            },
        },
    };

    const containerItem = {
        hidden: {
            opacity: 0,
            y: 10
        },
        show: {
            opacity: 1,
            y: 0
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
                duration: 1.3,
                type: "spring" as const,
                stiffness: 80,
                damping: 12,
            },
        },
    };

    return (

        // Resume Section
        <section 
            aria-labelledby="resume-heading"
            id="resume" 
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
                <div className="relative flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Header */}
                    <m.div 
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="
                            flex flex-col items-start w-full
                        "
                    >

                        {/* Header Divider */}
                        <m.div 
                            variants={containerItem}
                            className="
                                flex flex-row items-center
                            "
                        >
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <p className="section-subheader">
                                Credentials
                            </p>
                        </m.div>

                        {/* Header */}
                        <m.h2 
                            id="resume-heading"
                            variants={containerItem}
                            className="section-header"
                        >
                            Resume
                        </m.h2>
                    </m.div>

                    {/* Resume Viewer */}
                    <div className="
                            w-full rounded-2xl border border-border/20 bg-surface
                            shadow-2xl shadow-accent/10
                            mb-8
                        "
                    >

                        {/* Resume Viewer */}
                        <div
                            className="
                                w-full
                                rounded-2xl
                                overflow-hidden
                                border border-border/20
                                bg-surface
                                shadow-lg shadow-accent/10
                            "
                        >

                            {/* Viewer Toolbar */}
                            <m.div
                                variants={container}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                className="
                                    flex gap-2 flex-row items-center justify-between flex-wrap
                                    px-4 py-3
                                    border-b border-border/20
                                    bg-hover/5
                                "
                            >

                                {/* File Name */}
                                <m.div 
                                    variants={containerItem}
                                    className="flex items-center gap-2"
                                >

                                    {/* PDF Dot */}
                                    <div className="h-3 w-3 rounded-full bg-accent" aria-hidden="true"/>

                                    <p className="font-body text-primaryText text-sm md:text-base font-semibold">
                                        Golden_Allison_Resume.pdf
                                    </p>

                                </m.div>

                            

                                {/* Download */}
                                <m.a
                                    aria-label="Download Allison Golden's resume as a PDF"
                                    variants={containerItem}
                                    href="/documents/Golden_Allison_Resume.pdf"
                                    download="Golden_Allison_Resume.pdf"
                                    className="
                                        py-2 px-4 shrink-0
                                        rounded-2xl
                                        bg-highlight
                                        text-surface text-sm font-semibold font-heading1
                                        shadow-md shadow-accent/20
                                        md:hover:bg-hover/30 md:hover:text-primaryText md:hover:shadow-xl
                                        transition-all duration-500 ease-in-out
                                    "
                                >
                                    Download
                                </m.a>
                            </m.div>

                            {/* PDF Viewer */}
                            <m.div
                                ref={viewerRef}
                                variants={item}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                className="h-[75vh] w-full overflow-hidden bg-[#2b2b31] p-4"
                            >

                                {!shouldLoadPdf ? (
                                    <div
                                        className="w-full h-full rounded-xl bg-white"
                                        aria-hidden="true"
                                    />
                                ) : (
                                <object
                                    data="/documents/Golden_Allison_Resume.pdf#view=FitH"
                                    type="application/pdf"
                                    aria-label="Preview of Allison Golden's resume"
                                    className="
                                        w-full h-full
                                        rounded-xl
                                        bg-white
                                    "
                                >

                                    {/* Fallback */}
                                    <div className="flex flex-col items-center justify-center h-full text-center p-6">
                                        <p className="text-primaryText mb-4 font-body text-sm 
                                                    md:text-base
                                            "
                                        >
                                            Unable to preview PDF in this browser.
                                        </p>

                                        <a
                                            href="/documents/Golden_Allison_Resume.pdf"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Open resume PDF in a new tab"
                                            className="
                                                py-2 px-4
                                                rounded-2xl
                                                bg-highlight
                                                text-surface
                                                font-semibold
                                            "
                                        >
                                            Open Resume
                                        </a>
                                    </div>
                                </object>
                                )}
                            </m.div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}