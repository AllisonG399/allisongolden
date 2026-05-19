"use client";

import { use, useMemo } from "react";
import { useEffect, useState } from "react";

export default function Education() {

     const [openIndex, setOpenIndex] = useState<number | null>(null);
        const handleToggle = (index: number) => {
            setOpenIndex(prev => (prev === index ? null : index));
        };

    const pennSoftwareDevelopment = [
        {
            name: "Object-Oriented Design & Software",
            description: ""
        },
        {
            name: "",
            description: ""
        }
    ];

    const PennCourseWork = useMemo(() => [
        {
            name: "Software Development",
            img: "",
            numOfCourses: "3",
            courseList: pennSoftwareDevelopment
        }
    ], []);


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
                    <div className="absolute left-[5px] top-[110px] h-full w-[2px] bg-accent/40 rounded-full"/>

                    {/* Row 2 - Item 1 - College */}
                    <div className="relative flex w-full">

                        {/* Timeline Dot */}
                        <div className="relative z-10 mt-2">
                            <div className="h-[12px] w-[12px] rounded-full bg-accent animate-[pulseGlow_3s_ease-in-out_infinite] z-10"/>
                        </div>

                        {/* Item 1 - Card */}
                        <div className="w-full bg-surface px-2 py-2 ms-3 rounded-2xl shadow-lg shadow-accent/10 border border-border/20">

                            {/* Column 1 - Image - Medium to Large Screen Only */}
                            <div>
                                <img 
                                    src="/pennstate.png"
                                    alt="Penn State University Logo"
                                    className="hidden md:block h-20 w-auto object-contain"/>
                            </div>

                            {/* Card Content - Small Screen --> Full Width - Medium to Large Screen --> Column 2 */}
                            <div className="w-full">

                                {/* Status --> Small Screen ONLY */}
                                <div className="flex justify-end mb-2">
                                    <div className="flex flex-row py-1 px-2 rounded-lg border border-border/20 items-center bg-accent/80">
                                        <img 
                                            src="/Icons/In-Progress.png"
                                            alt="In Progress"
                                            className="h-4 w-4 mr-2"
                                        />

                                        <span className="text-xs font-body text-surface">
                                            In Progress
                                        </span>
                                    </div>
                                </div>

                                {/* Row 1 - Image + Location / Title + Status */}
                                <div className="flex flex-row">

                                    {/* Column 1 - Image --> Small Screen ONLY */}
                                    <div className="w-[100px]">
                                        <img 
                                            src="/pennstate.png"
                                            alt="Penn State University Logo"
                                            className="block md:hidden object-cover"/>
                                    </div>

                                    {/* Column 2 - Location + Title */}
                                    <div className="ms-3">

                                        {/* Location */}
                                        <div>
                                            <span className="font-heading1 text-primaryText font-bold text-base">
                                                Pennsylvania State University
                                            </span>
                                        </div>


                                        {/* Title */}
                                        <div>
                                            <span className="font-body text-textMuted text-sm leading-none">
                                                Associate of Science in Information Sciences and Technology (Application Development)
                                            </span>
                                        </div>

                                        {/* Expected Date and GPA*/}
                                        <div>
                                            <span className="font-body text-primaryText text-xs">
                                                Expected Dec 2026 | GPA: 3.84
                                            </span>
                                        </div>

                                    </div>

                                    {/* Column 3 - Status --> Medium to Large Screen ONLY */}
                                    <div>

                                    </div>

                                </div>

                                {/* Row 2 - Description --> Small Screens ONLY*/}
                                <div className="mt-3">
                                    <p className="font-body text-primaryText text-xs">
                                        Focused on building a strong foundation in software development, system design, and modern application development.
                                    </p>
                                </div>

                                {/* Row 3 - Relevant Coursework Container */}
                                <div className="mt-3">
                                    <span className="font-heading1 text-primaryText font-bold text-sm">
                                        Relevant Coursework
                                    </span>

                                    {/* Penn State Coursework Items */}
                                    {PennCourseWork.map((coursework, index) => {
                                        const isOpen = openIndex === index;

                                        return (
                                            <div
                                                key={index}
                                                className={`
                                                    ${isOpen ? "" : "" }
                                                `}
                                            >
                                                <button 
                                                    onClick={() => handleToggle(index)}
                                                    className=""
                                                >

                                                    {/* Coursework Image */}
                                                    <div>

                                                    </div>

                                                    {/* Coursework Category */}
                                                    <div>

                                                    </div>

                                                    {/* Number of Courses */}
                                                    <div>

                                                    </div>

                                                    {/* Down Arrow Icon */}
                                                    <div>

                                                    </div>

                                                    {/* Hidden Content - Coursework List */}
                                                    <div 
                                                        className={`
                                                            ${isOpen ? "" : ""}
                                                        `}
                                                    >

                                                    </div>

                                                </button>

                                            </div>
                                        )
                                    })}

                                    

                                </div>


                            </div>

                        </div>

                    </div>

                </div>


            </div>
        </section>
    );
}