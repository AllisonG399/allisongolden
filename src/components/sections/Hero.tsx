"use client";
import { TypeAnimation } from "react-type-animation";
import Image from "next/image";
import TapHint from "../ui/TapHint";
import { useMemo } from "react";
import { motion } from "framer-motion";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faSquareLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faFileArrowDown } from "@fortawesome/free-solid-svg-icons";

export default function Hero() {

    {/* Skills list for loop*/}
    const skills = useMemo(() => [
        { name: "Next.js", img: "/icons/tech/next-js.svg"},
        { name: "Kotlin", img: "/icons/tech/kotlin.svg"},
        { name: "Java", img: "/icons/tech/java.svg"},
        { name: "Git", img: "/icons/tech/git.svg"},
        { name: "JavaScript", img: "/icons/tech/javascript.svg"},
        { name: "mySQL", img: "/icons/tech/mysql.svg"},
        { name: "Tailwind", img: "/icons/tech/tailwindcss.svg"},
        { name: "React", img: "/icons/tech/react-native.svg"},
        { name: "HTML", img: "/icons/tech/html5.svg"},
        { name: "Android Studio", img: "/icons/tech/android-studio.svg"},
        { name: "TypeScript", img: "/icons/tech/typescript.svg"},
        { name: "Node", img: "nodejs-icon.svg"}
    ], []);

    {/* Loops through skills list */}
    const loopSkills = useMemo(() => [...skills, ...skills], [skills]);

    {/* Motion for framer-motion */}
    const textContainer = {
        hidden: {},
        show: {
            transition: {
            staggerChildren: 0.1,
            delayChildren: 0.2,
            },
        },
    };
    const mediaContainer = {
        hidden: {},
        show: {
            transition: {
            delayChildren: 0.4,
            staggerChildren: 0.08,
            },
        },
    };
    const bottomContainer = {
        hidden: {
            opacity: 0,
        },
        show: {
            opacity: 1,
            transition: {
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1] as const,
            delayChildren: 0.2,
            staggerChildren: 0.3,
            },
        },
    };
    const item = {
        hidden: {
            opacity: 0,
            y: 16,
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
        <motion.section 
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
                    <motion.div
                        variants={textContainer}
                        className="
                            flex flex-col items-start w-full
                        "
                    >
                        <motion.h1 variants={item}
                            className="
                                text-xl uppercase tracking-wide text-accent font-heading2 font-semibold
                                sm:text-2xl
                                lg:text-3xl
                                xl:text-4xl
                            "
                        >
                            Hi, I'm Allison
                        </motion.h1>

                        <motion.div variants={item}
                            className="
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
                                I'm
                            </span>

                            <span className="sr-only">
                                a Web Developer, Android Developer, and Software Engineer
                            </span>

                            <h1 className="
                                text-2xl font-bold text-primaryText font-heading1
                                sm:text-3xl
                                lg:text-4xl
                                xl:text-5xl
                                "
                                aria-hidden="true"
                            >
                                <TypeAnimation
                                    sequence={[
                                    "a Web Developer.", 2000,
                                    "an Android Developer.", 2000,
                                    "a Software Engineer.", 2000,
                                    ]}
                                    speed={50}
                                    repeat={Infinity}
                                />
                            </h1>
                        </motion.div>
                    </motion.div>

                    {/* Row 2 Container - 2 Columns */}
                    <div className="
                        flex flex-col items-center 
                        gap-4 pr-0 pl-0 w-full
                        sm:pr-6 sm:pl-3
                        md:pr-0 md:pl-0 md:items-start md:flex-row
                        "
                    >


                        {/* Column 1 - Image Card */}
                        <motion.div
                            variants={mediaContainer} 
                            className="
                                relative flex flex-row items-center gap-4 
                                group cursor-pointer
                                md:flex-col md:items-start
                            "
                        >

                            {/* Perspective Wrapper */}
                            <motion.div 
                                variants={item}
                                className="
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
                                            src="/images/profile/headshot.png"
                                            alt="Professional headshot of Allison Golden" 
                                            fill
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
                            </motion.div>

                            {/* Links */}
                            <div className="
                                w-full flex flex-col items-center gap-4 cursor-pointer
                                md:justify-between md:flex-row md:mt-2
                                lg:mt-4
                                "
                            >

                                {/* Github */}
                                <motion.a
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
                                            [@media(hover:hover)]:hover:text-hover
                                            [@media(hover:hover)]:hover:scale-125
                                            transition-all duration-300
                                            xl:text-4xl
                                        "
                                    />
                                </motion.a>

                                {/* LinkedIn */}
                                <motion.a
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
                                            [@media(hover:hover)]:hover:text-hover
                                            [@media(hover:hover)]:hover:scale-125
                                            transition-all duration-300
                                            xl:text-4xl
                                        "
                                    />
                                </motion.a>

                                {/* Resume */}
                                <motion.a
                                    variants={iconItem}
                                    href="/documents/Golden_Allison_Resume.pdf"
                                    download="Golden_Allison_Resume.pdf"
                                    aria-label="Download my Resume"
                                >
                                    <FontAwesomeIcon 
                                        icon={faFileArrowDown} 
                                        className="
                                            px-4 py-2 
                                            text-3xl text-highlight 
                                            [@media(hover:hover)]:hover:text-hover
                                            [@media(hover:hover)]:hover:scale-125
                                            transition-all duration-300
                                            xl:text-4xl
                                        "
                                    />
                                </motion.a>
                            </div>
                        </motion.div>

                        {/* Column 2 - About Me Information */}
                        <motion.div 
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.15 }}
                            variants={bottomContainer}
                            className="
                                relative flex flex-col w-full mt-10 overflow-hidden 
                                rounded-2xl bg-surface 
                                border border-border/30
                                md:mt-0
                                lg:w-3/4 lg:ml-10
                            "
                        >

                            {/* Column 2 - Row 1 - Main 3 Card Container */}
                            <motion.div 
                                variants={iconItem}
                                className=" flex flex-col group overflow-hidden"
                            >

                                {/* Hover to Read More */}
                                <div className="
                                    w-full py-4 
                                    justify-center items-center
                                    group-hover:opacity-0 
                                    transition-opacity duration-300 ease-in-out
                                    hidden
                                    md:flex
                                    "
                                >

                                    <div className="
                                        relative inline-flex items-center 
                                        px-4 py-2 rounded-full 
                                        bg-hover/40 shadow-highlightGlow
                                        "
                                    >
                                        <span className="text-center font-semibold text-sm font-heading1 text-primaryText">
                                            Hover to read more
                                        </span>
                                    </div>
                                </div>

                                {/* Cards Container */}
                                <div className="
                                    flex justify-center overflow-visible 
                                    pt-4 pl-2 pr-2
                                    md:max-h-[180px] md:pt-0
                                    lg:min-h-[200px] lg:pt-0
                                    "
                                >

                                    {/* Card 1 */}
                                    <div className="
                                        card-container cursor-pointer
                                        items-start z-10 pl-2 pr-4 
                                        transform -rotate-3 translate-y-2 
                                        md:translate-y-1/2 md:hover:translate-y-2 md:transition-transform md:duration-500 md:ease-in-out
                                        "
                                    >

                                        {/* Title */}
                                        <p className="
                                            text-left text-sm font-heading2 font-semibold text-primaryText
                                            md:text-base
                                            xl:text-lg
                                            "
                                        >
                                            Development Focus 
                                        </p>

                                        {/* Description */}
                                        <p className="
                                            pt-2 pb-[5px]
                                            text-left text-xs/3 font-body text-textMuted
                                            md:text-xs
                                            lg:text-sm
                                            "
                                        >
                                            Full-stack application development with React, Next.js, Kotlin, Java, and database-driven systems.
                                        </p>
                                    </div>

                                    {/* Card 2 */}
                                    <div className="
                                        cursor-pointer card-container 
                                        items-center z-20 -mx-2 pl-1 pr-1 
                                        transform translate-y-1
                                        md:-mx-6
                                        md:translate-y-1/4 md:hover:translate-y-1 md:transition-transform md:duration-500 md:ease-in-out
                                        "
                                    >

                                        {/* Title */}
                                        <p className="
                                            text-center text-sm font-heading2 font-semibold text-primaryText
                                            md:text-base
                                            xl:text-lg
                                            "
                                        >
                                            Education
                                        </p>

                                        {/* Description */}
                                        <p className="
                                            pb-[5px] pt-2
                                            text-center text-xs/3 font-body text-textMuted
                                            md:text-xs
                                            lg:text-sm
                                            "
                                        >
                                            Pennsylvania State University <br/> 
                                            Information Sciences and Technology (Application Developement) <br/>
                                            GPA: 3.84
                                        </p>
                                    </div>

                                    {/* Card 3 */}
                                    <div className="
                                        cursor-pointer card-container 
                                        items-end z-10 pl-4 pr-2 
                                        transform rotate-3 translate-y-2 
                                        md:translate-y-1/2 md:hover:translate-y-2 md:transition-transform md:duration-500 md:ease-in-out
                                        "
                                    >

                                        {/* Title */}
                                        <p className="
                                            text-right text-sm font-heading2 font-semibold text-primaryText
                                            md:text-base
                                            xl:text-lg
                                            "
                                        >
                                            Projects
                                        </p>

                                        {/* Description */}
                                        <p className="
                                            pb-[5px] pt-2
                                            text-right text-xs/3 font-body text-textMuted
                                            md:text-xs
                                            lg:text-sm
                                            "
                                        >
                                            Built 3+ applications, including BoothBuddy — a business management system for inventory, sales, and financial tracking.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Column 2 - Row 2 - Skills Container */}
                            <motion.div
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
                            </motion.div>

                            {/* Column 2 - Row 3 - Description Container */}
                            <motion.div 
                                variants={iconItem}
                                className="relative w-full p-3 pt-6 bg-surface"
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
                            </motion.div>
                        </motion.div>
                    </div>

                    {/* Row 3 - Mouse Scroll Hint */}
                    <motion.div 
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
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}