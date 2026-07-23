"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";

export default function Expertise() {

    {/* Front End Skills */}
    const frontEnd = useMemo(() => [
        { name: "React" },
        { name: "Next.js" },
        { name: "JavaScript" },
        { name: "TypeScript" },
        { name: "HTML5" },
        { name: "CSS3" },
        { name: "Tailwind CSS" },
        { name: "Bootstrap" },
        { name: "Vite" },
        
    ], []);

    {/* Back End Skills */}
    const backEnd = useMemo(() => [
        { name: "Node.js" },
        { name: "Express" },
        { name: "RESTful APIs" },
    ], []);

    {/* Mobile Development Skills */}
    const mobileDev = useMemo(() => [
        { name: "Kotlin" },
        { name: "Java" },
        { name: "Jetpack Compose" },
        { name: "Android SDK" },
        { name: "Kotlin Coroutines" },
        { name: "Room (SQLite ORM)" },
    ], []);

    {/* Database Skills*/}
    const database = useMemo(() => [
        { name: "MongoDB" },
        { name: "MySQL" },
        { name: "SQLite" },
    ], []);

    {/* Architecture Skills */}
    const architecture = useMemo(() => [
        { name: "MVVM" },
        { name: "Clean Architecture" },
        { name: "OOP Principles" },
        { name: "MVC" },
        { name: "Agile Development" },
    ], []);

    {/* Tools */}
    const tools = useMemo(() => [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Android Studio" },
        { name: "IntelliJ IDEA"},
        { name: "VS Code" },
    ], []);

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

    const atAGlanceContainer = {
        hidden: {
            opacity: 0,
        },
        show: {
            opacity: 1,
            transition: {
                delayChildren: 0.5,
                staggerChildren: 0.4,
            },
        },
    };

    const contItem = {
        hidden: {
            opacity: 0,
            y: 15,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1] as const,
            },
        },
    };

    return (

        // Expertise Section
        <motion.section 
            aria-labelledby="expertise-heading"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount:0.25 }}
            id="expertise" 
            className="
                flex flex-col items-center
                pt-[150px] cursor-default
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

                    {/* Row 1 - Header */}
                    <motion.div 
                        variants={headerContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="flex flex-col items-start w-full"
                    >

                        {/* Header Divider */}
                        <motion.div
                            variants={item} 
                            className="flex flex-row items-center"
                        >
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <p className="
                                section-subheader
                                "
                            >
                                Capabilities
                            </p>
                        </motion.div>

                        {/* Header */}
                        <motion.h2 
                            id="experetise-heading"
                            variants={item}
                            className="section-header"
                        >
                            Expertise
                        </motion.h2>
                    </motion.div>

                    {/* Row 2 - At a Glance */}
                    <motion.div 
                        variants={atAGlanceContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.2 }}
                        className="
                            w-full px-6 py-6 
                            bg-surface rounded-2xl 
                            shadow-lg shadow-accent/10 
                            border border-border/20
                        "
                    >
                        <motion.h3 
                            variants={item}
                            className="
                                card-header
                            "
                        >
                            At a Glance
                        </motion.h3>

                        <motion.div 
                            variants={atAGlanceContainer}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                grid grid-cols-1 gap-2 pt-3 
                                md:grid-cols-3
                            "
                        >

                            {/* Item 1 */}
                            <motion.div
                                variants={item} 
                                className="
                                    at-a-glance-card 
                                "
                            >
                                <span className="
                                    font-heading2 text-primaryText font-bold text-2xl 
                                    md:text-3xl
                                    "
                                >
                                    3+
                                </span>

                                <span className="
                                    font-body text-textMuted uppercase text-sm 
                                    md:text-base
                                    "
                                >
                                    Years building web and mobile applications
                                </span>
                            </motion.div>

                            {/* Item 2 */}
                            <motion.div 
                                variants={item}
                                className="
                                    at-a-glance-card
                                "
                            >
                                <span className="
                                    font-heading2 text-primaryText font-bold text-2xl 
                                    md:text-3xl
                                    "
                                >
                                    1+
                                </span>

                                <span className="
                                    font-body text-textMuted uppercase text-sm 
                                    md:text-base
                                    "
                                >
                                    Real world systems developed
                                </span>
                            </motion.div>

                            {/* Item 3 */}
                            <motion.div 
                                variants={item}
                                className="
                                    at-a-glance-card
                                "
                            >
                                <span className="
                                    font-heading2 text-primaryText font-bold text-2xl 
                                    md:text-3xl
                                    "
                                >
                                    10+
                                </span>

                                <span className="
                                    font-body text-textMuted uppercase text-sm 
                                    md:text-base
                                    "
                                >
                                    Key features shipped
                                </span>
                            </motion.div>
                        </motion.div>
                    </motion.div>

                    {/* Row 3 - Core Stack */}
                    <motion.div 
                        variants={item}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true, amount: 0.1 }}
                        className="
                            w-full px-6 py-6
                            bg-surface rounded-2xl 
                            shadow-lg shadow-accent/10 
                            border border-border/20
                        "
                    >

                        <motion.h3 
                            variants={item}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true, amount: 0.2 }}
                            className="
                                card-header
                            "
                        >
                            Core stack
                        </motion.h3>

                        <div className="
                            grid grid-cols-1 gap-4 pt-3
                            md:grid-cols-2 
                            lg:grid-cols-3
                            "
                        >

                            {/* Item 1 - Frontend*/}
                            <motion.div 
                                variants={contItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                className="
                                    core-stack-card group
                                "
                            >
                                <h4 className="card-section-header mb-3">Frontend</h4>

                                {/* Front End Tech Pill */}
                                <ul className="core-stack-content">
                                    {frontEnd.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                pill-noClick 
                                                group-hover:bg-surface 
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Item 2 - Backend*/}
                            <motion.div
                                variants={contItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }} 
                                className="
                                    core-stack-card group
                                "
                            >
                                <h4 className="card-section-header mb-3">Backend</h4>

                                {/* Back End Tech Pill */}
                                <ul className="core-stack-content">
                                    {backEnd.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                pill-noClick
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Item 3 - Mobile Dev */}
                            <motion.div 
                                variants={contItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                className="
                                    core-stack-card group
                                "
                            >
                                <h4 className="card-section-header mb-3">Mobile</h4>

                                {/* Mobile Development Tech Pill */}
                                <ul className="core-stack-content">
                                    {mobileDev.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                pill-noClick
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Item 4 - Database */}
                            <motion.div 
                                variants={contItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                className="
                                    core-stack-card group
                                "
                            >
                                <h4 className="card-section-header mb-3">Database</h4>

                                {/* Database Tech Pill */}
                                <ul className="core-stack-content">
                                    {database.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                pill-noClick
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Item 5 - Architecture */}
                            <motion.div 
                                variants={contItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                className="
                                    core-stack-card group
                                "
                            >
                                <h4 className="card-section-header mb-3">Architecture</h4>

                                {/* Architecture Tech Pill */}
                                <ul className="core-stack-content">
                                    {architecture.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                pill-noClick 
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>

                            {/* Item 6 - Tools */}
                            <motion.div 
                                variants={contItem}
                                initial="hidden"
                                whileInView="show"
                                viewport={{ once: true, amount: 0.5 }}
                                className="
                                    core-stack-card group
                                "
                            >
                                <h4 className="card-section-header mb-3">Tools</h4>

                                {/* Tools Tech Pill */}
                                <ul className="core-stack-content">
                                    {tools.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                pill-noClick
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}