"use client";

import { useMemo } from "react";

export default function Education() {

    return (

        // Education Section
        <section id="education" className="flex flex-col md:items-center md:justify-center min-h-screen md:mt-16 mt-24 cursor-default">

            {/* Outer Container */}
            <div className="px-2 md:px-4 w-full max-w-6xl">

                {/* Rows Container */}
                <div className="relative flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Header */}
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full"/>
                            <span className="text-textMuted font-heading1 text-base md:text-lg lg:text-xl uppercase pl-4">Foundation</span>
                        </div>

                        {/* Header */}
                        <span className="text-primaryText font-heading2 text-4xl md:text-5xl lg:text-6xl  font-bold mt-2">
                            Education
                        </span>
                    </div>

                    {/* Vertical Timeline Line */}
                    <div className="absolute left-2 top-[110px] h-full w-[2px] bg-accent"/>

                    {/* Row 2 - Item 1 - College */}
                    <div className="relative flex w-full">

                        {/* Timeline Dot */}
                        <div className="relative z-10 mt-6">
                            <div className="h-4 w-4 rounded-full bg-hover shadow-lg shadow-highlightGlow"/>
                        </div>

                        {/* Item 1 - Card */}
                        <div className="w-full bg-surface px-6 py-6 ms-4 rounded-2xl shadow-lg shadow-accent/10 border border-border/20">

                        </div>

                    </div>

                </div>


            </div>
        </section>
    );
}