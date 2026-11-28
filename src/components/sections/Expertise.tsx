"use client";

import { motion } from "framer-motion";
import { atAGlance, coreStack } from "@/data/expertise";

export default function Expertise() {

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

                            {atAGlance.map((stat) => (
                                <motion.div
                                    key={stat.label}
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
                                        {stat.value}
                                    </span>

                                    <span className="
                                        font-body text-textMuted uppercase text-sm 
                                        md:text-base
                                        "
                                    >
                                        {stat.label}
                                    </span>
                                </motion.div>
                            ))}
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

                            {coreStack.map((group) => (
                                <motion.div 
                                    key={group.title}
                                    variants={contItem}
                                    initial="hidden"
                                    whileInView="show"
                                    viewport={{ once: true, amount: 0.5 }}
                                    className="
                                        core-stack-card group
                                    "
                                >
                                    <h4 className="card-section-header mb-3">{group.title}</h4>

                                    {/* Tech Pills */}
                                    <ul className="core-stack-content">
                                        {group.skills.map((tech) => (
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
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </motion.section>
    );
}