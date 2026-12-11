"use client";
import { useId, useState } from "react";
import TypingText from "@/components/ui/TypingText";
import Image from "next/image";
import TapHint from "@/components/ui/TapHint";
import { techStack } from "@/data/techStack";
import { m } from "framer-motion";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileArrowDown } from "@fortawesome/free-solid-svg-icons";

{/* Skills list doubled so the marquee loops seamlessly */}
const loopSkills = [...techStack, ...techStack];

{/* The three overlapping "About" cards.
    closedOffset: how far each card sits down (partly hidden) on medium screens and up,
    plus the hover/focus rise. openOffset: the raised position once tapped open. */}
const heroCards = [
    {
        title: "Development Focus",
        description: [
            "Full-stack application development with React, Next.js, Kotlin, Java, and database-driven systems.",
        ],
        layout: "items-start pl-2 pr-4 -rotate-3 translate-y-2",
        textAlign: "text-left",
        zIndex: "z-10",
        closedOffset: "md:translate-y-1/2 md:hover:translate-y-2 md:has-[:focus-visible]:translate-y-2",
        openOffset: "md:translate-y-2",
    },
    {
        title: "Education",
        description: [
            "Pennsylvania State University",
            "Information Sciences and Technology (Application Development)",
            "GPA: 3.84",
        ],
        layout: "items-center -mx-2 pl-1 pr-1 translate-y-1 md:-mx-6",
        textAlign: "text-center",
        zIndex: "z-20",
        closedOffset: "md:translate-y-1/4 md:hover:translate-y-1 md:has-[:focus-visible]:translate-y-1",
        openOffset: "md:translate-y-1",
    },
    {
        title: "Projects",
        description: [
            "Built 3+ applications, including BoothBuddy — a business management system for inventory, sales, and financial tracking.",
        ],
        layout: "items-end pl-4 pr-2 rotate-3 translate-y-2",
        textAlign: "text-right",
        zIndex: "z-10",
        closedOffset: "md:translate-y-1/2 md:hover:translate-y-2 md:has-[:focus-visible]:translate-y-2",
        openOffset: "md:translate-y-2",
    },
];

{/* Same raised glow the cards get on hover (.card-container:hover in globals.css),
    reused for keyboard focus and for a card that has been tapped open.
    The outline is a ring (not a border) so it doesn't change the card's size and re-wrap the text. */}
const raisedCardStyle = {
    focus: "has-[:focus-visible]:shadow-[0_-5px_35px_0] has-[:focus-visible]:shadow-hover/80",
    open: "shadow-[0_-5px_35px_0] shadow-hover/80 ring-1 ring-hover/50",
};

export default function Hero() {

    {/* Which About card is tapped open (null = none) */}
    const [openCard, setOpenCard] = useState<number | null>(null);
    const cardIdPrefix = useId();

    {/* Motion for framer-motion */}
    const mediaContainer = {
        hidden: {},
        show: {
            transition: {
            delayChildren: 0.4,
            staggerChildren: 0.08,
            },
        },
    };
    {/* Only staggers the children. The card's own fade-in is a CSS animation
        (animate-fade-in) so the text inside can paint before JavaScript loads. */}
    const bottomContainer = {
        hidden: {},
        show: {
            transition: {
            delayChildren: 0.2,
            staggerChildren: 0.3,
            },
        },
    };
    const iconItem = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 },
    };
    const icon = {
        hidden: {
            opacity: 0,
            y: 30,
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

        // Hero Section
        <m.section 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            id="hero" 
            className="
                flex flex-col min-h-screen mt-24 
                md:items-center md:justify-center
                cursor-default
            "
        >
            
            {/* Outer Container */}
            <div className="
                px-2 w-full max-w-6xl
                md:px-4
                "
            >

                {/* Rows Container */}
                <div className="flex flex-col items-center gap-10 w-full">

                    {/* Row 1 - Introduction Container */}
                    {/* CSS animations (not Framer) so the heading - the page's LCP element - paints before JavaScript loads */}
                    <div
                        className="
                            flex flex-col items-start w-full
                        "
                    >
                        <h1
                            className="
                                animate-fade-up motion-reduce:animate-none [animation-delay:200ms]
                                text-xl uppercase tracking-wide text-accent font-heading2 font-semibold
                                sm:text-2xl
                                lg:text-3xl
                                xl:text-4xl
                            "
                        >
                            Hi, I&apos;m Allison
                        </h1>

                        <div
                            className="
                                animate-fade-up motion-reduce:animate-none [animation-delay:300ms]
                                flex flex-row items-start gap-2
                                xl:mt-4
                            "
                        >
                            <span className="
                                text-2xl font-bold text-primaryText font-heading1
                                sm:text-3xl
                                lg:text-4xl
                                xl:text-5xl
                                "
                            >
                                I&apos;m
                            </span>

                            <span className="sr-only">
                                {" "}a Web Developer, Android Developer, and Software Engineer
                            </span>

                            <p className="
                                text-2xl font-bold text-primaryText font-heading1
                                sm:text-3xl
                                lg:text-4xl
                                xl:text-5xl
                                "
                                aria-hidden="true"
                            >
                                <TypingText phrases={["a Web Developer.", "an Android Developer.", "a Software Engineer."]} />
                            </p>
                        </div>
                    </div>

                    {/* Row 2 Container - 2 Columns */}
                    <div className="
                        flex flex-col items-center 
                        gap-4 pr-0 pl-0 w-full
                        sm:pr-6 sm:pl-3
                        md:pr-0 md:pl-0 md:items-start md:flex-row
                        "
                    >


                        {/* Column 1 - Image Card */}
                        <m.div
                            variants={mediaContainer} 
                            className="
                                relative flex flex-row items-center gap-4 
                                group cursor-pointer
                                md:flex-col md:items-start
                            "
                        >

                            {/* Perspective Wrapper - CSS animation so the headshot can paint before JavaScript loads */}
                            <div
                                className="
                                    animate-fade-up motion-reduce:animate-none [animation-delay:100ms]
                                    flex justify-center
                                    group perspective 
                                    md:justify-start
                                "
                            >

                                <div className="
                                    relative w-48 h-64 
                                    sm:w-64 sm:h-80 
                                    md:w-[14rem] md:h-[18rem]
                                    lg:w-72 lg:h-96 
                                    xl:w-80 xl:h-[26rem]
                                    "
                                >

                                    {/* Thickness Layer */}
                                    <div className="thickness-layer"/>

                                    {/* Main Card */}
                                    <div className="
                                        card absolute inset-0 overflow-hidden 
                                        rounded-2xl bg-surface 
                                        border-2 border-neutral-100 
                                        shadow-2xl shadow-primaryText/60
                                        transition-all duration-500 
                                        group-hover:border-none ease-in-out group-hover:shadow-accent group-hover:shadow-2xl/30 group-hover:ring-2 group-hover:ring-hover/50
                                        "
                                    >

                                        <Image
                                            src="/images/profile/headshot.jpeg"
                                            alt="Professional headshot of Allison Golden" 
                                            fill
                                            sizes="(min-width: 1280px) 320px, (min-width: 1024px) 288px, (min-width: 640px) 256px, 192px"
                                            className="object-cover grayscale img "
                                            priority
                                        />

                                        {/* Overlays */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" aria-hidden="true" />
                                        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-black/5" aria-hidden="true"/>

                                        {/* Shine */}
                                        <div className="shine" aria-hidden="true"/>
                                    </div>

                                    <TapHint className="
                                        -translate-y-1/4 translate-x-1/4 touch-none
                                        md:hidden
                                        "
                                    />

                                </div>
                            </div>

                            {/* Links */}
                            <div className="
                                w-full flex flex-col items-center gap-4 cursor-pointer
                                md:justify-between md:flex-row md:mt-2
                                lg:mt-4
                                "
                            >

                                {/* Github */}
                                <m.a
                                    variants={iconItem}
                                    href="https://github.com/AllisonG399"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Visit my Github Page (opens in a new tab)"
                                >
                                    <FontAwesomeIcon 
                                        icon={faGithub} 
                                        className="
                                            px-4 py-2 
                                            text-3xl text-highlight 
                                            [@media(hover:hover)]:hover:text-cardDark
                                            [@media(hover:hover)]:hover:scale-125
                                            transition-all duration-300
                                            xl:text-4xl
                                        "
                                    />
                                </m.a>

                                {/* LinkedIn */}
                                <m.a
                                    variants={iconItem}
                                    href="https://www.linkedin.com/in/allison-golden301"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Visit my LinkedIn Page (opens in a new tab)"
                                >
                                    <FontAwesomeIcon 
                                        icon={faSquareLinkedin} 
                                        className="
                                            px-4 py-2 
                                            text-3xl text-highlight 
                                            [@media(hover:hover)]:hover:text-cardDark
                                            [@media(hover:hover)]:hover:scale-125
                                            transition-all duration-300
                                            xl:text-4xl
                                        "
                                    />
                                </m.a>

                                {/* Resume */}
                                <m.a
                                    variants={iconItem}
                                    href="/documents/Golden_Allison_Resume.pdf"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="View Allison Golden's Resume in a new tab"
                                >
                                    <FontAwesomeIcon 
                                        icon={faFileArrowDown} 
                                        className="
                                            px-4 py-2 
                                            text-3xl text-highlight 
                                            [@media(hover:hover)]:hover:text-cardDark
                                            [@media(hover:hover)]:hover:scale-125
                                            transition-all duration-300
                                            xl:text-4xl
                                        "
                                    />
                                </m.a>
                            </div>
                        </m.div>

                        {/* Column 2 - About Me Information */}
                        <m.div 
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.15 }}
                            variants={bottomContainer}
                            className="
                                animate-fade-in motion-reduce:animate-none
                                relative flex flex-col w-full min-w-0 mt-10 overflow-hidden overflow-clip
                                rounded-2xl bg-surface
                                border border-border/30
                                md:mt-0
                                lg:w-3/4 lg:ml-10
                            "
                        >

                            {/* Column 2 - Row 1 - Main 3 Card Container
                                overflow-clip (with overflow-hidden as a fallback for older browsers) clips the
                                cards without making this box scrollable. With overflow-hidden alone, focusing a
                                card (tap or Tab) made the browser scroll this box, lifting every card up and
                                leaving a gap above the skills strip. The column wrapper above does the same. */}
                            <m.div 
                                variants={iconItem}
                                className=" flex flex-col min-w-0 min-h-0 group overflow-hidden overflow-clip"
                            >

                                {/* Hover to Read More */}
                                <div className={`
                                    w-full py-4
                                    justify-center items-center
                                    group-hover:opacity-0 group-focus-within:opacity-0
                                    transition-opacity duration-300 ease-in-out
                                    hidden
                                    md:flex
                                    ${openCard !== null ? "opacity-0" : ""}
                                    `}
                                >

                                    <div className="
                                        relative inline-flex items-center
                                        px-4 py-2 rounded-full
                                        bg-hover/40 shadow-highlightGlow
                                        "
                                    >
                                        <span className="text-center font-semibold text-sm font-heading1 text-primaryText">
                                            Hover or select a card to read more
                                        </span>
                                    </div>
                                </div>

                                {/* Cards Container
                                    Each card is a button: it rises on hover, on keyboard focus,
                                    and toggles open on tap/click (one card open at a time). */}
                                <div className="
                                    flex justify-center overflow-visible
                                    pt-4 pl-2 pr-2
                                    md:max-h-[180px] md:pt-0
                                    lg:min-h-[200px] lg:pt-0
                                    "
                                >
                                    {heroCards.map((card, index) => {
                                        const isOpen = openCard === index;
                                        const titleId = `${cardIdPrefix}-title-${index}`;
                                        const descriptionId = `${cardIdPrefix}-description-${index}`;

                                        {/* The card stays a plain div so it sizes exactly like the original design
                                            in every browser (Safari doesn't stretch <button> flex items the same way).
                                            A transparent button covers the whole card for tap/click and keyboard focus. */}
                                        return (
                                            <div
                                                key={card.title}
                                                className={`
                                                    card-container relative cursor-pointer
                                                    transform
                                                    md:transition-transform md:duration-500 md:ease-in-out
                                                    has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-highlight
                                                    has-[:focus-visible]:z-30 ${raisedCardStyle.focus}
                                                    ${card.layout}
                                                    ${isOpen
                                                        ? `z-30 ${card.openOffset} ${raisedCardStyle.open}`
                                                        : `${card.zIndex} ${card.closedOffset}`
                                                    }
                                                `}
                                            >

                                                {/* Title */}
                                                <p
                                                    id={titleId}
                                                    className={`
                                                        text-sm font-heading2 font-semibold text-primaryText
                                                        md:text-base
                                                        xl:text-lg
                                                        ${card.textAlign}
                                                    `}
                                                >
                                                    {card.title}
                                                </p>

                                                {/* Description */}
                                                <p
                                                    id={descriptionId}
                                                    className={`
                                                        pt-2 pb-[5px]
                                                        text-xs/3 font-body text-textMuted
                                                        md:text-xs
                                                        lg:text-sm
                                                        ${card.textAlign}
                                                    `}
                                                >
                                                    {card.description.map((line, lineIndex) => (
                                                        <span key={lineIndex}>
                                                            {lineIndex > 0 && <br/>}
                                                            {line}
                                                        </span>
                                                    ))}
                                                </p>

                                                {/* Toggle - covers the whole card */}
                                                <button
                                                    type="button"
                                                    onClick={() => setOpenCard(isOpen ? null : index)}
                                                    aria-expanded={isOpen}
                                                    aria-labelledby={titleId}
                                                    aria-describedby={descriptionId}
                                                    className="absolute inset-0 rounded-t-xl cursor-pointer focus:outline-none"
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            </m.div>

                            {/* Column 2 - Row 2 - Skills Container */}
                            <m.div
                                variants={iconItem} 
                                className="relative w-full py-2 bg-surface border-y border-border/30 overflow-hidden" 
                                aria-hidden="true"
                            >

                                {/* Fade Edges */}
                                <div className="absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-(--card) to-transparent z-10"/>
                                <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-(--card) to-transparent z-10"/>
                                <div className="absolute right-0 top-0 bottom-0 w-3/4 bg-gradient-to-l from-accent/30 to-transparent z-10"/>

                                {/* Loop through skills */}
                                <div className="marquee flex whitespace-nowrap items-center">
                                    <div className="flex gap-6 items-center pr-6">
                                        {loopSkills.map((skill, i) => (
                                            <div
                                            key={`${skill.name}-${i}`}
                                            className="flex items-center gap-2 opacity-80 hover:opacity-100 transition-opacity"
                                            >
                                                <img
                                                    src={skill.img}
                                                    alt={skill.name}
                                                    className="object-contain h-[14px] w-[14px]"
                                                />
                                                <span className="text-[9px] font-body font-medium text-primaryText uppercase tracking-wide">
                                                    {skill.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </m.div>

                            {/* Column 2 - Row 3 - Description Container
                                CSS animation (not Framer) because this text is the page's
                                Largest Contentful Paint element. */}
                            <div
                                className="
                                    animate-fade-up motion-reduce:animate-none [animation-delay:150ms]
                                    relative w-full p-3 pt-6 bg-surface
                                "
                            >

                                {/* Header */}
                                <p className="
                                    text-base font-heading2 font-bold text-primaryText
                                    md:text-lg
                                    lg:text-xl
                                    "
                                >
                                    I build beyond the brief — transforming ideas into accessible, impactful solutions.
                                </p>

                                <div className="h-0.5 w-1/4 bg-accent/50 rounded-full mt-2"/>

                                {/* Body Text */}
                                <p className="
                                    pt-3
                                    text-sm font-body font-light text-textMuted
                                    md:text-base
                                    xl:text-lg
                                    "
                                >
                                    I create software that combines thoughtful design, reliable functionality, and real-world impact.
                                    My process starts with understanding the problem, then building solutions that are intuitive, accessible, and adaptable across devices.
                                    I prioritize user experience by creating applications that are easy to navigate, inclusive, and thoughtfully designed for anyone — whether
                                    viewed on a phone, tablet, or desktop. From business management tools to interactive web experiences, I focus on building technology
                                    that genuinely helps people succeed.
                                </p>
                            </div>
                        </m.div>
                    </div>

                    {/* Row 3 - Mouse Scroll Hint */}
                    <m.div 
                        variants={icon}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col items-center justify-center w-full pt-10"
                        aria-hidden="true"
                    >
                        <Image
                            src="/icons/ui/mouse-icon.png"
                            alt="" 
                            width="16"
                            height="16"
                            priority
                        />

                        <div className="h-100 w-[20px] flex flex-col justify-center items-center mt-1 gap-1 p-1">
                            <div className="h-[7px] w-[7px] rounded-full bg-accent/90 opacity-flow "/>
                            <div className="h-[7px] w-[7px] rounded-full bg-accent/70 opacity-flow" style={{ animationDelay: "0.15s" }}/>
                            <div className="h-[7px] w-[7px] rounded-full bg-accent/50 opacity-flow delay-200" style={{ animationDelay: "0.3s" }}/>
                            <div className="h-[7px] w-[7px] rounded-full bg-accent/30 opacity-flow delay-300" style={{ animationDelay: "0.45s" }}/>
                        </div>
                    </m.div>
                </div>
            </div>
        </m.section>
    );
}