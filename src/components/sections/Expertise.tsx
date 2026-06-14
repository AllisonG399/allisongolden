"use client";

import { useMemo } from "react";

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

    return (

        // Expertise Section
        <section 
            id="expertise" 
            className="
                flex flex-col items-center
                mt-24 cursor-default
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
                    <div className="flex flex-col items-start w-full">

                        {/* Header Divider */}
                        <div className="flex flex-row items-center">
                            <div className="h-0.5 w-10 bg-accent/50 rounded-full" aria-hidden="true"/>
                            <h3 className="
                                pl-4
                                text-textMuted font-heading1 text-base uppercase
                                md:text-lg 
                                lg:text-xl
                                "
                            >
                                Capabilities
                            </h3>
                        </div>

                        {/* Header */}
                        <h2 className="
                            mt-2
                            text-primaryText font-heading2 text-4xl font-bold
                            md:text-5xl 
                            lg:text-6xl
                            "
                        >
                            Expertise
                        </h2>
                    </div>

                    {/* Row 2 - At a Glance */}
                    <div className="
                        w-full px-6 py-6 
                        bg-surface rounded-2xl 
                        shadow-lg shadow-accent/10 
                        border border-border/20
                        "
                    >
                        <h4 className="
                            font-heading1 text-primaryText font-bold text-base uppercase
                            md:text-xl 
                            lg:text-2xl
                            "
                        >
                            At a Glance
                        </h4>

                        <div className="
                            grid grid-cols-1 gap-2 pt-3 
                            md:grid-cols-3
                            "
                        >

                            {/* Item 1 */}
                            <div className="at-a-glance-card ">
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
                            </div>

                            {/* Item 2 */}
                            <div className="at-a-glance-card">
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
                            </div>

                            {/* Item 3 */}
                            <div className="at-a-glance-card">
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
                            </div>
                        </div>
                    </div>

                    {/* Row 3 - Core Stack */}
                    <div className="
                        w-full px-6 py-6
                        bg-surface rounded-2xl 
                        shadow-lg shadow-accent/10 
                        border border-border/20
                        "
                    >

                        <h4 className="
                            font-heading1 text-primaryText font-bold text-base uppercase
                            md:text-xl 
                            lg:text-2xl
                            "
                        >
                            Core stack
                        </h4>

                        <div className="
                            grid grid-cols-1 gap-4 pt-3
                            md:grid-cols-2 
                            lg:grid-cols-3
                            "
                        >

                            {/* Item 1 - Frontend*/}
                            <div className="core-stack-card group">
                                <h5 className="core-stack-title">Frontend</h5>

                                {/* Front End Tech Pill */}
                                <ul className="core-stack-content">
                                    {frontEnd.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                core-stack-pill 
                                                group-hover:bg-surface 
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Item 2 - Backend*/}
                            <div className="core-stack-card group">
                                <h5 className="core-stack-title">Backend</h5>

                                {/* Back End Tech Pill */}
                                <ul className="core-stack-content">
                                    {backEnd.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                core-stack-pill 
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Item 3 - Mobile Dev */}
                            <div className="core-stack-card group">
                                <h5 className="core-stack-title">Mobile</h5>

                                {/* Mobile Development Tech Pill */}
                                <ul className="core-stack-content">
                                    {mobileDev.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                core-stack-pill 
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Item 4 - Database */}
                            <div className="core-stack-card group">
                                <h5 className="core-stack-title">Database</h5>

                                {/* Database Tech Pill */}
                                <ul className="core-stack-content">
                                    {database.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                core-stack-pill 
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Item 5 - Architecture */}
                            <div className="core-stack-card group">
                                <h5 className="core-stack-title">Architecture</h5>

                                {/* Architecture Tech Pill */}
                                <ul className="core-stack-content">
                                    {architecture.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                core-stack-pill 
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Item 6 - Tools */}
                            <div className="core-stack-card group">
                                <h5 className="core-stack-title">Tools</h5>

                                {/* Tools Tech Pill */}
                                <ul className="core-stack-content">
                                    {tools.map((tech) => (
                                        <li
                                            key={tech.name}
                                            className="
                                                core-stack-pill 
                                                group-hover:bg-surface  
                                                transition-colors duration-300 ease-in-out
                                            "
                                        >
                                            {tech.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}