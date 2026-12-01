"use client";

import { useState, useRef, type ReactNode, type RefObject } from "react";
import { useModalDialog } from "@/lib/useModalDialog";
import {
    pennCourseWork,
    codecademyFullStackCoursework,
} from "@/data/education";
import type { Course } from "@/types/education";
import Image from "next/image";
import { m, useInView } from "framer-motion";

{/* Framer Motion wrapper around next/image so the logos keep their animations
    while getting responsive, correctly sized files. */}
const MotionImage = m.create(Image);

{/* Gives each coursework item its own in-view tracking.
    Hooks can't be called inside .map(), so each item gets this small component instead. */}
function InViewGate({
    children,
}: {
    children: (ref: RefObject<HTMLDivElement | null>, inView: boolean) => ReactNode;
}) {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: false, amount: 0.2 });
    return <>{children(ref, inView)}</>;
}

export default function Education() {

    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const handleToggle = (index: number) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    {/* Handle opening Penn State selected course details.
        The hook locks scrolling, keeps Tab inside the popup, closes on Escape,
        and returns focus to the course button that opened it. */}
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const dialogRef = useRef<HTMLDivElement>(null);
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    useModalDialog({
        isOpen: selectedCourse !== null,
        onClose: () => setSelectedCourse(null),
        dialogRef,
        initialFocusRef: closeButtonRef,
    });

    const [openCodecademyIndex, setOpenCodecademyIndex] = useState<number | null>(null);
    const handleCodecademyToggle = (index: number) => {
        setOpenCodecademyIndex(prev => (prev === index ? null : index));
    };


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

    const accordianContainer = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1
            },
        },
    };

    const listContainer = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.1,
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

        // Education Section
        <m.section 
            aria-labelledby="education-heading"
            id="education"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }} 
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

                    {/* Header */}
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
                            className="flex flex-row items-center"
                        >
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <p 
                                className="section-subheader"
                            >
                                Foundation
                            </p>
                        </m.div>

                        {/* Header */}
                        <m.h2 
                            id="education-heading"
                            variants={containerItem}
                            className="section-header"
                        >
                            Education
                        </m.h2>
                    </m.div>

                    {/* Vertical Timeline Line */}
                    <m.div 
                        variants={item}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="absolute left-[5px] top-[110px] h-[calc(100%-110px)] w-[2px] bg-accent/40 rounded-full" 
                        aria-hidden="true"
                    />

                    {/* Item 1 - Penn State College */}
                    <m.div 
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="relative flex w-full"
                    >

                        {/* Timeline Dot */}
                        <m.div 
                            variants={containerItem}
                            className="relative z-10 mt-2" 
                            aria-hidden="true"
                        >
                            <div className="h-[12px] w-[12px] rounded-full bg-accent pulse-glow z-10"/>
                        </m.div>

                        {/* Item 1- College - Card */}
                        <m.article 
                            variants={containerItem}
                            className="
                                w-full px-2 py-2 ms-3
                                bg-surface rounded-2xl 
                                shadow-lg shadow-accent/10 
                                border border-border/20 
                                md:flex md:flex-row md:py-4 md:px-4
                            "
                        >

                            {/* Column 1 - Image - Medium to Large Screen Only */}
                            <MotionImage 
                                variants={item}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                src="/images/education/pennState.png"
                                alt=""
                                aria-hidden="true"
                                width={80}
                                height={80}
                                sizes="80px"
                                className="
                                    hidden h-[80px] w-[80px] object-contain shrink-0
                                    p-1 me-4
                                    border border-border/20
                                    rounded-lg bg-surface
                                    md:block
                                "
                            />

                            {/* Card Content - Small Screen --> Full Width - Medium to Large Screen --> Column 2 */}
                            <div className="w-full">

                                {/* Status --> Small Screen ONLY */}
                                <m.div
                                    variants={item}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.2 }} 
                                    className="flex justify-end mb-2 block md:hidden"
                                >
                                    <div 
                                        className="
                                            flex flex-row items-center 
                                            py-1 px-2 
                                            rounded-lg bg-accent/10
                                            border border-border/20
                                        "
                                    >

                                        {/* Animated Loader */}
                                        <div
                                            aria-hidden="true"
                                            className="
                                                h-4 w-4 rounded-full
                                                border-2 border-accent/30 border-t-accent
                                                spin-slow
                                            "
                                        />

                                        <span 
                                            role="status"
                                            aria-label="Degree currently in progress"
                                            className="
                                                ps-2
                                                text-xs font-body text-accent font-bold
                                            "
                                        >
                                            In Progress
                                        </span>
                                    </div>
                                </m.div>

                                {/* Row 1 - Image + Location / Title + Status */}
                                <m.div 
                                    variants={container}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.25 }}
                                    className="flex items-start w-full"
                                >

                                    {/* Column 1 - Image --> Small Screen Only*/}
                                    <MotionImage 
                                        variants={containerItem}
                                        src="/images/education/pennState.png"
                                        alt="Penn State University Logo"
                                        width={60}
                                        height={60}
                                        sizes="60px"
                                        className="
                                            block h-[60px] w-[60px] object-contain shrink-0
                                            p-1 me-2
                                            border border-border/20
                                            rounded-lg bg-surface
                                            md:hidden
                                        "
                                    />

                                    {/* Column 2 - Content */}
                                    <m.div 
                                        variants={container}
                                        className="flex-1 min-w-0"
                                    >

                                        {/* Location */}
                                        <m.h3 
                                            variants={containerItem}
                                            className="
                                                card-header
                                            "
                                        >
                                            Pennsylvania State University
                                        </m.h3>

                                        {/* Title */}
                                        <m.p
                                            variants={containerItem}
                                            className="
                                                colored-body-text
                                            "
                                        >
                                            Associate of Science in Information Sciences and Technology (Application Development)
                                        </m.p>

                                        {/* Expected Date and GPA*/}
                                        <m.p 
                                            variants={containerItem}
                                            className="
                                                secondary-body-text
                                            "
                                        >
                                            GPA: 3.84
                                        </m.p>

                                        {/* Description --> Medium to Large Screen ONLY */}
                                        <m.p 
                                            variants={containerItem}
                                            className="
                                                mt-3 hidden md:block
                                                secondary-body-text
                                            "
                                        >
                                            Focused on building a strong foundation in software development, system design, and modern application development.
                                        </m.p>

                                    </m.div>

                                    {/* Column 3 - Status --> Medium to Large Screen ONLY */}
                                    <m.div 
                                        variants={containerItem}
                                        aria-label="Degree currently in progress"
                                        className="
                                            hidden shrink-0 ms-8
                                            py-1 px-2 
                                            rounded-lg bg-accent/10
                                            border border-border/20
                                            md:flex md:item-center
                                            lg:ms-12
                                        "
                                    >

                                        {/* Animated Loader */}
                                        <div
                                            aria-hidden="true"
                                            className="
                                                h-5 w-5
                                                rounded-full
                                                border-2 border-accent/30 border-t-accent
                                                spin-slow
                                            "
                                        />

                                        <span
                                            className="
                                                ps-2
                                                text-sm font-body text-accent font-bold
                                            "
                                        >
                                            In Progress
                                        </span>
                                    </m.div>
                                </m.div>

                                {/* Row 2 - Description --> Small Screens ONLY*/}
                                <m.p 
                                    variants={item}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.25 }}
                                    className="
                                        block mt-2
                                        secondary-body-text
                                        md:hidden
                                    "
                                >
                                    Focused on building a strong foundation in software development, system design, and modern application development.
                                </m.p>

                                {/* Row 3 - Relevant Coursework Container */}
                                <div className="mt-4 flex flex-col gap-2">
                                    <m.h4 
                                        variants={item}
                                        initial="hidden"
                                        whileInView="show"
                                        viewport={{ once: true, amount: 0.25 }}
                                        className="card-section-header"
                                    >
                                        Relevant Coursework
                                    </m.h4>

                                    <ul className="flex flex-col gap-2">
                                        {/* Penn State Coursework Items */}
                                        {pennCourseWork.map((coursework, index) => {
                                            const isOpen = openIndex === index;
                                            return (
                                                <InViewGate key={index}>
                                                    {(pennHidden, inView) => {
                                                        const shouldAnimate = isOpen && inView;

                                                        return (
                                                        <m.li
                                                            variants={item}
                                                            initial="hidden"
                                                            whileInView="show"
                                                            viewport={{ once: true, amount: 0.25 }}
                                                            key={index}
                                                            className={`
                                                                w-full py-2 px-2 overflow-hidden 
                                                                flex flex-col justify-center
                                                                rounded-lg bg-surface 
                                                                border border-border/40
                                                                transition-all duration-500 ease-in-out
                                                                md:px-3
                                                                ${isOpen 
                                                                    ? "max-h-[500px] shadow-2xl shadow-hover/60" 
                                                                    : "min-h-[40px] md:min-h-[50px] md:hover:bg-hover/10 md:hover:border-hover/60"
                                                                }
                                                            `}
                                                        >

                                                            {/* Coursework Category --> Expands to show list of courses */}
                                                            {/* The heading wraps the button (a heading inside a button loses its heading role).
                                                                The h5 has no styles of its own, so it looks the same as before. */}
                                                            <h5>
                                                                <button 
                                                                    onClick={() => handleToggle(index)}
                                                                    aria-expanded={isOpen}
                                                                    aria-controls={`coursework-panel-${index}`}
                                                                    id={`coursework-button-${index}`}
                                                                    aria-label={`${coursework.name}, ${coursework.courseList.length} courses, ${isOpen ? "Collapse" : "Expand"}`}
                                                                    className="
                                                                        w-full text-left
                                                                        transition-transform duration-500 ease-in-out
                                                                    "
                                                                >
                                                                    <m.span 
                                                                        variants={container}
                                                                        className="flex flex-row items-center gap-2 w-full"
                                                                    >

                                                                        {/* Coursework Image */}
                                                                        <MotionImage 
                                                                            variants={containerItem}
                                                                            aria-hidden="true"
                                                                            src={coursework.img}
                                                                            alt=""
                                                                            width={28}
                                                                            height={28}
                                                                            sizes="(min-width: 768px) 28px, 20px"
                                                                            className="
                                                                                h-5 w-5 shrink-0
                                                                                md:h-7 md:w-7
                                                                            "
                                                                        />

                                                                        {/* Coursework Category */}
                                                                        <m.span 
                                                                            variants={containerItem}
                                                                            className="
                                                                                block flex-1 min-w-0 text-left
                                                                                dropdown-section-header
                                                                                md:ps-3
                                                                            "
                                                                        >
                                                                            {coursework.name}
                                                                        </m.span>

                                                                        {/* Right Side - Courses + Arrow */}
                                                                        <m.span 
                                                                            variants={container}
                                                                            className="ms-auto shrink-0 flex items-center gap-1 md:gap-2"
                                                                        >

                                                                            {/* Number of Courses */}
                                                                            <m.span 
                                                                                variants={containerItem}
                                                                                className="
                                                                                    block whitespace-nowrap
                                                                                    font-body text-textMuted text-xs
                                                                                    md:text-sm
                                                                                    lg:text-base
                                                                                "
                                                                            >
                                                                                {coursework.courseList.length} Courses
                                                                            </m.span>

                                                                            {/* Down Arrow Icon */}
                                                                            <m.svg
                                                                                variants={containerItem}
                                                                                aria-hidden="true"
                                                                                animate={{ rotate: isOpen ? 180 : 0 }}
                                                                                transition={{ duration: 0.1 }}
                                                                                className={`
                                                                                    w-4 h-4 
                                                                                    text-highlight 
                                                                                    transition-transform duration-300 
                                                                                    md:w-6 md:h-6
                                                                                    `
                                                                                }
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
                                                                            </m.svg>
                                                                        </m.span>
                                                                    </m.span>
                                                                </button>
                                                            </h5>


                                                            {/* Hidden Content - Coursework List */}
                                                            <m.div
                                                                ref={pennHidden}
                                                                variants={accordianContainer}
                                                                initial="hidden"
                                                                animate={shouldAnimate ? "show" : "hidden"}
                                                                id={`coursework-panel-${index}`}
                                                                role="region"
                                                                aria-labelledby={`coursework-button-${index}`} 
                                                                aria-hidden={!isOpen}
                                                                inert={!isOpen}
                                                                className={`
                                                                    transition-all duration-500 ease-in-out
                                                                    overflow-hidden
                                                                    ${isOpen 
                                                                        ? "opacity-100 translate-y-0 mt-2 pb-2" 
                                                                        : "opacity-0 -translate-y-3 max-h-0"
                                                                    }
                                                                `}
                                                            >

                                                                {/* Animated Divider */}
                                                                <m.div
                                                                    variants={containerItem}
                                                                    aria-hidden="true"
                                                                    className={`
                                                                        relative w-full h-[1.5px] overflow-hidden
                                                                        transition-opacity duration-100
                                                                        md:h-[2.5px]
                                                                        ${isOpen 
                                                                            ? "opacity-100" 
                                                                            : "opacity-0"
                                                                        }
                                                                    `}
                                                                >

                                                                    {/* Base Line */}
                                                                    <div className="absolute inset-0 bg-border/20" />

                                                                    {/* Moving Shine */}
                                                                    <div
                                                                        className="
                                                                            absolute top-0 left-[-30%]
                                                                            h-full w-1/2
                                                                            bg-gradient-to-r from-transparent via-accent/40 to-transparent blur-[1px]
                                                                            divider-slide
                                                                        "
                                                                    />
                                                                </m.div>

                                                                <m.ul
                                                                    variants={listContainer}
                                                                    className="flex flex-row flex-wrap gap-3 mt-4"
                                                                >
                                                                    {pennCourseWork[index].courseList.map((course, courseIndex) => (
                                                                        <m.li
                                                                            variants={containerItem}
                                                                            key={courseIndex} 
                                                                        >
                                                                            <button 
                                                                                onClick={() => setSelectedCourse(course)}
                                                                                aria-label={`View details for ${course.name}`}
                                                                                className="course-pill"
                                                                            >
                                                                        
                                                                                {course.name}
                                                                        
                                                                            </button>
                                                                        </m.li>
                                                                    ))}
                                                                </m.ul>

                                                                {/* Information Hint */}
                                                                <m.div 
                                                                    variants={containerItem}
                                                                    className="
                                                                        mt-5
                                                                        flex flex-row items-center 
                                                                        md:items-end 
                                                                    "
                                                                >
                                                                    <img
                                                                        src="/icons/ui/information-icon.png"
                                                                        alt=""
                                                                        aria-hidden="true"
                                                                        className="
                                                                            inline-block h-3 w-3 ms-2
                                                                            md:h-4 md:w-4
                                                                        "
                                                                    />
                                                                    <span 
                                                                        className="
                                                                            ms-2 w-2/3
                                                                            text-xs text-textMuted font-body
                                                                            lg:text-sm 
                                                                            "
                                                                        >
                                                                        Select a course to view its key concepts and description.
                                                                    </span>
                                                                </m.div>
                                                            </m.div>
                                                    
                                                        </m.li>
                                                        );
                                                    }}
                                                </InViewGate>
                                            )
                                        })}
                                    </ul>

                                    {/* Penn State - Specific course information */}
                                    {selectedCourse && (
                                        <div
                                            ref={dialogRef}
                                            role="dialog"
                                            aria-modal="true"
                                            aria-labelledby="course-modal-title"
                                            aria-describedby="course-modal-description"
                                            className="
                                                fixed inset-0 z-50 px-4
                                                bg-cardDark/40
                                                backdrop-blur-sm
                                                flex items-center justify-center
                                                animate-in fade-in duration-300
                                            "
                                            onClick={() => setSelectedCourse(null)}
                                        >

                                            <h2
                                                className="sr-only"
                                            >
                                                {selectedCourse.name} Course Information
                                            </h2>

                                            {/* Modal */}
                                            <div
                                                className="
                                                    relative z-10 overflow-hidden
                                                    flex flex-col
                                                    w-full max-w-2xl min-h-[50vh] max-h-[75vh]
                                                    bg-surface rounded-2xl
                                                    border border-border/20
                                                    shadow-2xl
                                                    animate-in fade-in zoom-in-95 duration-300
                                                "
                                                onClick={(e) => e.stopPropagation()}
                                            >

                                                {/* Scrollable Content */}
                                                <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">

                                                    {/* Header */}
                                                    <div className="flex items-start justify-between gap-4">
                                                        
                                                        <h2 
                                                            id="course-modal-title"
                                                            className="
                                                                font-heading2 text-primaryText text-lg font-bold
                                                                md:text-xl 
                                                                lg:text-2xl
                                                            "
                                                        >
                                                            {selectedCourse.name}
                                                        </h2>

                                                        {/* Close Button */}
                                                        <button
                                                            ref={closeButtonRef}
                                                            type="button"
                                                            aria-label="Close course details"
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                setSelectedCourse(null);
                                                            }}
                                                            className="
                                                                text-highlight text-xl
                                                                transition-colors transition-all ease-in-out duration-300
                                                                md:hover:text-hover md:hover:text-bold
                                                                md:text-2xl 
                                                                lg:text-3xl
                                                            "
                                                        >
                                                            ✕
                                                        </button>
                                                    </div>

                                                    {/* Animated Divider */}
                                                    <div
                                                        aria-hidden="true"
                                                        className={`
                                                            relative w-full h-[2.5px] mt-2 overflow-hidden
                                                            transition-opacity duration-100
                                                            md:h-[3.5px]
                                                        `}
                                                    >

                                                        {/* Base Line */}
                                                        <div className="absolute inset-0 bg-border/20" />

                                                        {/* Moving Shine */}
                                                        <div
                                                            className="
                                                                absolute top-0 left-[-30%]
                                                                h-full w-1/2
                                                                bg-gradient-to-r from-transparent via-accent/40 to-transparent blur-[1px]
                                                                divider-slide
                                                            "
                                                        />
                                                    </div>

                                                    {/* Description */}
                                                    <p 
                                                        id="course-modal-description"
                                                        className="
                                                            mt-4
                                                            font-body text-textMuted leading-relaxed text-sm
                                                            md:text-base
                                                        "
                                                    >
                                                        {selectedCourse.description}
                                                    </p>

                                                    {/* Concepts */}
                                                    <ul className="mt-6 flex flex-wrap gap-2 md:gap-4">
                                                        {selectedCourse.concepts.map(
                                                            (concept: string, idx: number) => (
                                                                <li
                                                                    key={idx}
                                                                    className="
                                                                        py-1 px-3 rounded-full
                                                                        bg-hover/5 border border-border/20
                                                                        text-xs text-primaryText font-body
                                                                        md:text-sm 
                                                                    "
                                                                >
                                                                    {concept}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </m.article>
                    </m.div>

                    {/* Item 2 - CodeCademy Full Stack */}
                    <m.div 
                        variants={container}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="relative flex w-full"
                    >

                        {/* Timeline Dot */}
                        <m.div 
                            variants={containerItem}
                            className="relative z-10 mt-2" 
                            aria-hidden="true"
                        >
                            <div 
                                className="
                                    h-[12px] w-[12px] z-10
                                    rounded-full bg-accent 
                                    pulse-glow
                                "
                            />
                        </m.div>

                        {/* Item 2 - Codecademy - Card */}
                        <m.article 
                            variants={containerItem}
                            className="
                                w-full px-2 py-2 ms-3 
                                bg-surface rounded-2xl 
                                shadow-lg shadow-accent/10 
                                border border-border/20 
                                md:flex md:flex-row md:py-4 md:px-4
                            "
                        >

                            {/* Column 1 - Image - Medium to Large Screen Only */}
                            <MotionImage 
                                variants={item}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.2 }}
                                src="/images/education/codecademy.png"
                                alt=""
                                aria-hidden="true"
                                width={80}
                                height={80}
                                sizes="80px"
                                className="
                                    hidden
                                    h-[80px] w-[80px] p-1 me-4 object-contain shrink-0
                                    border border-border/20
                                    rounded-lg bg-surface
                                    md:block
                                "
                            />

                            {/* Card Content - Small Screen --> Full Width - Medium to Large Screen --> Column 2 */}
                            <div className="w-full">

                                {/* Status --> Small Screen ONLY */}
                                <m.div 
                                    variants={item}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.2 }}
                                    className="flex justify-end mb-2 block md:hidden"
                                >
                                    <div 
                                        className="
                                            flex flex-row items-center
                                            py-1 px-2 
                                            rounded-lg bg-accent/10
                                            border border-border/20
                                        "
                                    >

                                        {/* Animated Loader */}
                                        <div
                                            aria-hidden="true"
                                            className="
                                                h-4 w-4
                                                rounded-full
                                                border-2 border-accent/30 border-t-accent
                                                spin-slow
                                            "
                                        />

                                        <span 
                                            role="status"
                                            aria-label="Certificate currently in progress"
                                            className="
                                                text-xs font-body text-accent font-bold ps-2
                                            "
                                        >
                                            In Progress
                                        </span>
                                    </div>
                                </m.div>

                                {/* Row 1 - Image + Location / Title + Status */}
                                <m.div 
                                    variants={container}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.25 }}
                                    className="flex items-start w-full"
                                >

                                    {/* Column 1 - Image --> Small Screen Only*/}
                                    <MotionImage 
                                        variants={containerItem}
                                        src="/images/education/codecademy.png"
                                        alt="CodeCademy Logo"
                                        width={60}
                                        height={60}
                                        sizes="60px"
                                        className="
                                            block p-1 me-2
                                            h-[60px] w-[60px] object-contain shrink-0
                                            border border-border/20
                                            rounded-lg bg-surface
                                            md:hidden
                                        "
                                    />

                                    {/* Column 2 - Content */}
                                    <m.div 
                                        variants={container}
                                        className="flex-1 min-w-0 "
                                    >

                                        {/* Location */}
                                        <m.h3 
                                            variants={containerItem}
                                            className="
                                                card-header
                                            "
                                        >
                                            Codecademy
                                        </m.h3>

                                        {/* Title */}
                                        <m.p 
                                            variants={containerItem}
                                            className="
                                                colored-body-text
                                            "
                                        >
                                            Full-Stack Engineer Career Path Certificate
                                        </m.p>

                                        {/* Expected Date and GPA*/}
                                        <m.p 
                                            variants={containerItem}
                                            className="
                                                secondary-body-text
                                            "
                                        >
                                            
                                        </m.p>

                                        {/* Description --> Medium to Large Screen ONLY */}
                                        <m.p 
                                            variants={containerItem}
                                            className="
                                                mt-3 hidden md:block
                                                secondary-body-text
                                            "
                                        >
                                            Comprehensive training in full-stack web development, including modern JavaScript, front-end frameworks, back-end development, and databases.
                                        </m.p>
                                    </m.div>

                                    {/* Column 3 - Status --> Medium to Large Screen ONLY */}
                                    <m.div 
                                        variants={containerItem}
                                        aria-label="Certificate currently in progress"
                                        className="
                                            hidden shrink-0 ms-8
                                            py-1 px-2 
                                            rounded-lg bg-accent/10
                                            border border-border/20
                                            md:flex md:item-center
                                            lg:ms-12
                                        "
                                    >

                                        {/* Animated Loader */}
                                        <div
                                            aria-hidden="true"
                                            className="
                                                h-5 w-5
                                                rounded-full
                                                border-2 border-accent/30 border-t-accent
                                                spin-slow
                                            "
                                        />

                                        <span 
                                            className="
                                                ps-2
                                                text-sm font-body text-accent font-bold 
                                            "
                                        >
                                            In Progress
                                        </span>
                                    </m.div>
                                </m.div>

                                {/* Row 2 - Description --> Small Screens ONLY*/}
                                <m.p 
                                    variants={item}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.25 }}
                                    className="
                                        block mt-2
                                        secondary-body-text
                                        md:hidden
                                        "
                                    >
                                    Comprehensive training in full-stack web development, including modern JavaScript, front-end frameworks, back-end development, and databases.
                                </m.p>

                                {/* Row 3 - Curriculum Highlights Container */}
                                <div className="mt-4 flex flex-col gap-2">
                                    <m.h4 
                                        variants={item}
                                        initial="hidden"
                                        whileInView="show"
                                        viewport={{ once: true, amount: 0.25 }}
                                        className="card-section-header"
                                    >
                                        Curriculum Highlights
                                    </m.h4>

                                    <ul className="flex flex-col gap-2">
                                        {/* CodeCademy - Full Stack Engineer - Coursework Items */}
                                        {codecademyFullStackCoursework.map((coursework, index) => {
                                            const isCodecademyOpen = openCodecademyIndex === index;
                                            return (
                                                <InViewGate key={index}>
                                                    {(ccFullStackHidden, inView) => {
                                                        const shouldAnimate = isCodecademyOpen && inView;

                                                        return (
                                                        <m.li
                                                            variants={item}
                                                            initial="hidden"
                                                            whileInView="show"
                                                            viewport={{ once: true, amount: 0.25 }}
                                                            key={index}
                                                            className={`
                                                                w-full py-2 px-2
                                                                flex flex-col justify-center
                                                                bg-surface rounded-lg
                                                                border border-border/40
                                                                overflow-hidden transition-all duration-500 ease-in-out
                                                                md:px-3
                                                                ${isCodecademyOpen 
                                                                    ? "max-h-[500px] shadow-2xl shadow-hover/60" 
                                                                    : "min-h-[40px] md:min-h-[50px] md:hover:bg-hover/10 md:hover:border-hover/60"
                                                                }
                                                            `}
                                                        >
                                                            {/* The heading wraps the button (a heading inside a button loses its heading role).
                                                                The h5 has no styles of its own, so it looks the same as before. */}
                                                            <h5>
                                                                <button 
                                                                    onClick={() => handleCodecademyToggle(index)}
                                                                    aria-expanded={isCodecademyOpen}
                                                                    aria-controls={`cc-coursework-panel-${index}`}
                                                                    id={`cc-coursework-button-${index}`}
                                                                    aria-label={`${coursework.name}, ${coursework.concepts.length} topics, ${isCodecademyOpen ? "Collapse" : "Expand"}`}
                                                                    className="
                                                                        w-full text-left
                                                                        transition-transform duration-300 ease-in-out
                                                                    "
                                                                >

                                                                    <m.span 
                                                                        variants={container}
                                                                        className="flex flex-row items-center gap-2 w-full"
                                                                    >

                                                                        {/* Coursework Image */}
                                                                        <MotionImage 
                                                                            variants={containerItem}
                                                                            aria-hidden="true"
                                                                            src={coursework.img}
                                                                            alt=""
                                                                            width={28}
                                                                            height={28}
                                                                            sizes="(min-width: 768px) 28px, 20px"
                                                                            className="
                                                                                h-5 w-5 shrink-0
                                                                                md:h-7 md:w-7
                                                                            "
                                                                        />

                                                                        {/* Coursework Category */}
                                                                        <m.span 
                                                                            variants={containerItem}
                                                                            className="
                                                                                block flex-1 min-w-0 text-left
                                                                                dropdown-section-header
                                                                                md:ps-3
                                                                            "
                                                                        >
                                                                            {coursework.name}
                                                                        </m.span>

                                                                        {/* Right Side - Courses + Arrow */}
                                                                        <m.span 
                                                                            variants={container}
                                                                            className="ms-auto shrink-0 flex items-center gap-1 md:gap-2"
                                                                        >

                                                                            {/* Number of Courses */}
                                                                            <m.span 
                                                                                variants={containerItem}
                                                                                className="
                                                                                    block whitespace-nowrap
                                                                                    font-body text-textMuted text-xs
                                                                                    md:text-sm
                                                                                    lg:text-base
                                                                                "
                                                                            >
                                                                                {coursework.concepts.length} Topics
                                                                            </m.span>

                                                                            {/* Down Arrow Icon */}
                                                                            <m.svg
                                                                                variants={containerItem}
                                                                                aria-hidden="true"
                                                                                animate={{ rotate: isCodecademyOpen ? 180 : 0 }}
                                                                                transition={{ duration: 0.1 }}
                                                                                focusable="false"
                                                                                className={`
                                                                                    w-4 h-4 
                                                                                    text-highlight 
                                                                                    transition-transform duration-300 
                                                                                    md:w-6 md:h-6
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
                                                                            </m.svg>
                                                                        </m.span>
                                                                    </m.span>
                                                                </button>
                                                            </h5>

                                                            {/* Hidden Content - Coursework List */}
                                                            <m.div 
                                                                ref={ccFullStackHidden}
                                                                variants={accordianContainer}
                                                                initial="hidden"
                                                                animate={shouldAnimate ? "show" : "hidden"}
                                                                id={`cc-coursework-panel-${index}`}
                                                                role="region"
                                                                aria-labelledby={`cc-coursework-button-${index}`}
                                                                aria-hidden={!isCodecademyOpen}
                                                                className={`
                                                                    transition-all duration-500 ease-in-out
                                                                    overflow-hidden
                                                                    ${isCodecademyOpen 
                                                                        ? "opacity-100 translate-y-0 mt-2 pb-2" 
                                                                        : "opacity-0 -translate-y-3 max-h-0"
                                                                    }
                                                                `}
                                                            >

                                                                {/* Animated Divider */}
                                                                <m.div
                                                                    variants={containerItem}
                                                                    aria-hidden="true"
                                                                    className={`
                                                                        relative w-full h-[1.5px] overflow-hidden
                                                                        transition-opacity duration-100
                                                                        md:h-[2.5px]
                                                                        ${isCodecademyOpen 
                                                                            ? "opacity-100" 
                                                                            : "opacity-0"
                                                                        }
                                                                    `}
                                                                >

                                                                    {/* Base Line */}
                                                                    <div className="absolute inset-0 bg-border/20" />

                                                                    {/* Moving Shine */}
                                                                    <div
                                                                        className="
                                                                            absolute top-0 left-[-30%]
                                                                            h-full w-1/2
                                                                            bg-gradient-to-r from-transparent via-accent/40 to-transparent blur-[1px]
                                                                            divider-slide
                                                                        "
                                                                    />
                                                                </m.div>

                                                                {/* Curriculum Key Concepts */}
                                                                <m.ul
                                                                    variants={listContainer} 
                                                                    className="flex flex-wrap gap-3 mt-4"
                                                                >
                                                                    {codecademyFullStackCoursework[index].concepts.map((concept, courseIndex) => (
                                                                
                                                                        <m.li
                                                                            variants={containerItem}
                                                                            className="course-pill-noClick"
                                                                            key={courseIndex}
                                                                        >
                                                                            {concept}
                                                                        </m.li>
                                                                    ))}
                                                                </m.ul>
                                                            </m.div>
                                                        </m.li>
                                                        );
                                                    }}
                                                </InViewGate>
                                            )
                                        })}
                                    </ul>
                                </div>
                            </div>
                        </m.article>
                    </m.div>
                </div>
            </div>
        </m.section>
    );
}